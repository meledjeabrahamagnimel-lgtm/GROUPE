# -*- coding: utf-8 -*-
import sys, re, pathlib
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.formatting.rule import CellIsRule, DataBarRule, FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation
from donnees import *

INK, GRIS, BLEU, PALE, LIGNE = "FF0C0C0C", "FF62625E", "FF0C0C0C", "FFF7F8FA", "FFE6E8EC"
F = "Calibri"
fine = Border(bottom=Side(style="thin", color=LIGNE))
fill = lambda c: PatternFill("solid", start_color=c, end_color=c)
wb = Workbook()

def feuille(titre, t1, t2, larg, premiere=False):
    ws = wb.active if premiere else wb.create_sheet()
    ws.title = titre
    ws.sheet_view.showGridLines = False
    for i, l in enumerate(larg): ws.column_dimensions[chr(65 + i)].width = l
    ws["A1"] = t1; ws["A1"].font = Font(name=F, size=18, bold=True, color=INK); ws.row_dimensions[1].height = 30
    ws["A2"] = t2; ws["A2"].font = Font(name=F, size=11, color=GRIS)
    ws.page_setup.orientation = "landscape"; ws.page_setup.paperSize = 9
    ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0; ws.sheet_properties.pageSetUpPr.fitToPage = True
    return ws

def tete(ws, r, cols):
    for i, c in enumerate(cols, 1):
        x = ws.cell(r, i, c); x.font = Font(name=F, size=11, bold=True, color="FFFFFFFF"); x.fill = fill(INK)
        x.alignment = Alignment(vertical="center", wrap_text=True)
    ws.row_dimensions[r].height = 26

def lignes_txt(v, l):  # estimation du nombre de lignes affichées
    return sum(max(1, -(-len(p) // max(1, int(l * 1.02)))) for p in str(v).split("\n"))

def rang(ws, r, vals, gras=(), centre=()):
    n = 1
    for i, v in enumerate(vals, 1):
        x = ws.cell(r, i, v); x.border = fine
        x.font = Font(name=F, size=11, bold=i in gras, color=INK)
        x.alignment = Alignment(vertical="top", wrap_text=True, horizontal="center" if i in centre else None)
        if v is not None and not str(v).startswith("="): n = max(n, lignes_txt(v, ws.column_dimensions[chr(64 + i)].width))
    ws.row_dimensions[r].height = 15 * n + 6

def tableau(ws, r, cols, data, gras=(1,), centre=(), filtre=True):
    tete(ws, r, cols)
    for k, d in enumerate(data, 1): rang(ws, r + k, d, gras, centre)
    if filtre:
        ws.auto_filter.ref = f"A{r}:{chr(64 + len(cols))}{r + len(data)}"; ws.freeze_panes = f"A{r + 1}"
        ws.print_title_rows = f"{r}:{r}"
    return r + len(data)

def section(ws, r, t):
    x = ws.cell(r, 1, t); x.font = Font(name=F, size=13, bold=True, color=BLEU); ws.row_dimensions[r].height = 24

STAT = {"Terminé": ("FF0C0C0C", "FFFFFFFF"), "En cours": ("FFFFD600", "FF0C0C0C"), "À faire": ("FFF7F6F2", "FF62625E"), "Bloqué": ("FFFDE8E6", "FFD92D20")}
def colorer(ws, plage, m):
    for k, (b, t) in m.items():
        ws.conditional_formatting.add(plage, CellIsRule(operator="equal", formula=[f'"{k}"'], fill=PatternFill("solid", bgColor=b, fgColor=b), font=Font(color=t, bold=True)))


JAUNE="FFFFD600"
from openpyxl.drawing.image import Image
acc=feuille("Accueil","Plan de l'application : web d'abord, mobile ensuite","Mis à jour le 30/12/2026. Réduite à l'essentiel selon vos réponses. Tout se fait en local.",[7,40,28,17,10,11,11,15],True)
pl=feuille("Plan de travail","Plan de travail du début à la fin","Suivre les lots dans l'ordre. Changer le « Statut » met l'accueil à jour.",[6,7,13,36,62,44,11,12,18])
tete(pl,4,["Lot","N°","Partie","Tâche","Ce qu'il faut faire","Terminé quand…","Qui","Statut","Origine"]); r=5; prem=5; commits=[]
for n,titre,br,part,but,taches in LOTS:
    for c in range(1,10): pl.cell(r,c).fill=fill(JAUNE)
    x=pl.cell(r,1,f"Lot {n} — {titre}"); x.font=Font(name=F,size=12,bold=True,color=INK); x.alignment=Alignment(vertical="center")
    y=pl.cell(r,5,but); y.font=Font(name=F,size=11,color=INK); y.alignment=Alignment(vertical="center"); pl.row_dimensions[r].height=24; r+=1
    for k,(su,t,de_,fi,q_,src,com) in enumerate(taches,1):
        rang(pl,r,[n,f"{n}.{k}",su,t,de_,fi,q_,"Terminé" if f"{n}.{k}" in FAITS else "À faire",src],gras=(4,),centre=(1,2))
        if com!="—": commits.append((n,br,f"{n}.{k}",com))
        r+=1
der=r-1; pl.freeze_panes="E5"; pl.auto_filter.ref=f"A4:I{der}"; pl.print_title_rows="4:4"
dv=DataValidation(type="list",formula1='"À faire,En cours,Terminé,Bloqué"'); pl.add_data_validation(dv); dv.add(f"H5:H{der}")
colorer(pl,f"H5:H{der}",STAT); colorer(pl,f"G5:G{der}",{"Vous":STAT["En cours"],"Les deux":("FFFFF6C4",INK)})
P="'Plan de travail'!"; A_,H_,G_=(f"{P}${c}${prem}:${c}${der}" for c in "AHG")
section(acc,4,"Avancement par lot"); tete(acc,5,["Lot","Titre","Branche GitHub","Partie","Tâches","Terminées","Pour vous","Avancement"]); a=6
for n,titre,br,part,but,_ in LOTS:
    rang(acc,a,[n,titre,br,part,f"=COUNTIF({A_},A{a})",f'=COUNTIFS({A_},A{a},{H_},"Terminé")',f'=COUNTIFS({A_},A{a},{G_},"Vous")+COUNTIFS({A_},A{a},{G_},"Les deux")',f"=IF(E{a}=0,0,F{a}/E{a})"],gras=(2,),centre=(1,5,6,7)); acc.cell(a,8).number_format="0%"; a+=1
rang(acc,a,[None,"Total",None,None]+[f"=SUM({c}6:{c}{a-1})" for c in "EFG"]+[f"=F{a}/E{a}"],gras=(2,5,6,7,8),centre=(5,6,7)); acc.cell(a,8).number_format="0%"
for c in range(1,9): acc.cell(a,c).fill=fill(PALE)
acc.conditional_formatting.add(f"H6:H{a}",DataBarRule(start_type="num",start_value=0,end_type="num",end_value=1,color=JAUNE,minLength=0,maxLength=100))
a+=2; section(acc,a,"Comment on travaille"); a+=1
for g,d in [("Une branche par lot","Elle porte le nom du travail, par exemple lot/07-paiements-relances."),("Un commit par tâche","Le nom dit ce qui a été fait. Chaque tâche est poussée sur GitHub."),("Tests bons, puis fusion","On fusionne sur main, puis on passe au lot suivant."),("Web et API ensemble","Le mobile arrive aux lots 14 et 15, sur une API déjà testée."),("Rien en ligne pour l'instant","Vous voyez chaque lot sur votre PC avant de passer au suivant.")]:
    x=acc.cell(a,2,g); x.font=Font(name=F,size=11,bold=True); y=acc.cell(a,3,d); y.font=Font(name=F,size=11); acc.merge_cells(start_row=a,start_column=3,end_row=a,end_column=8); acc.row_dimensions[a].height=21; a+=1
w=feuille("Quand et pourquoi","Quand on commence chaque partie, et pourquoi","L'ordre suit les dépendances : chaque partie utilise les données de la précédente.",[20,12,66,28,52]); tableau(w,4,["Partie","Lots","Pourquoi à ce moment","Pour qui","Ce que vous obtenez"],PARTIES,filtre=False)
w=feuille("Besoins par métier","Ce que chacun cherche en ouvrant l'application","Proposition à vérifier avec de vrais utilisateurs. Elle guide les écrans.",[18,54,68,42]); tableau(w,4,["Métier","Ses questions","Ce qu'il voit et cherche","Ce qu'il fait"],METIERS,filtre=False)
w=feuille("Atouts pour vendre","Ce qui peut donner envie à une école","Classé du plus fort au moins fort, selon moi. À confirmer auprès de deux ou trois écoles.",[46,28,66,8]); tableau(w,4,["Atout","Qui en profite","Pourquoi ça attire","Lot"],ATOUTS,centre=(4,),filtre=False)
w=feuille("Vos réponses","Vos réponses et ce que j'en ai fait","Toutes les questions qui bloquaient sont réglées.",[16,28,52,68,20]); z=tableau(w,4,["N°","Sujet","Votre réponse","Dans le plan","État"],REPONSES,gras=(1,2),filtre=False); colorer(w,f"E5:E{z}",{"À choisir":STAT["En cours"]})
section(w,z+2,"Noms proposés, gardés pour plus tard"); z2=tableau(w,z+3,["Nom","Pourquoi","Impression","Logiciel du même nom","Adresses sans site déclaré"],NOMS,filtre=False)
x=w.cell(z2+1,1,"Vérification rapide du 30/12/2026 : ce n'est ni une réservation ni une recherche de marque. À revérifier avant achat."); x.font=Font(name=F,size=11,color=GRIS)
w=feuille("Style","Style retenu : blanc, jaune franc, noir","Écrans complets dans docs/maquettes.",[34,34,34,34,34,34]); 
for k,(f_,l_) in enumerate([("N1-eleve","La journée de l'élève"),("N2-dossier-fichiers","Le dossier de fichiers"),("N4-telephones","Sur téléphone")]):
    x=w.cell(4,1+2*k,l_); x.font=Font(name=F,size=12,bold=True); im=Image(str(pathlib.Path(__file__).resolve().parents[2]/"docs/maquettes/images"/f"{f_}.png")); im.width,im.height=int(im.width*340/im.height*1) if im.width/im.height<1.5 else 470,340 if im.width/im.height<1.5 else 232; w.add_image(im,f"{'ACE'[k]}5")
q=23; section(w,q,"Règles communes")
for g,d in [("Fond","Blanc partout. Pas de dégradé."),("Couleur","Une seule couleur vive. Elle montre l'action principale ou ce qui demande attention."),("Chiffres","Un chiffre sert à décider. Sinon, il n'est pas affiché."),("Textes","Mots de l'école, phrases courtes. Pas de slogan dans l'application."),("Police","Plus Jakarta Sans, déjà utilisée dans Donald."),("Mouvement","Discret dans l'application. La grande animation reste sur la page d'accueil.")]:
    q+=1; x=w.cell(q,1,g); x.font=Font(name=F,size=11,bold=True); y=w.cell(q,2,d); y.font=Font(name=F,size=11)
w=feuille("Agents","Plusieurs agents en même temps","Les agents, puis les vagues : quels lots avancent ensemble.",[28,58,54,44]); z=tableau(w,4,["Agent ou vague","Travail","Quand","Fichiers ou nombre d'agents"],AGENTS,filtre=False); section(w,z+2,"Règles")
for k,g in enumerate(REGLES_AG): x=w.cell(z+3+k,1,g); x.font=Font(name=F,size=11)
w=feuille("Branches et commits","Branches et commits","Un nom précis par tâche.",[6,30,9,74,14]); tableau(w,4,["Lot","Branche","Tâche","Nom du commit","Fusionné"],[c+(None,) for c in commits],gras=(4,),centre=(1,3))
w=feuille("Écrans","Les écrans web et leur suite mobile","Les écrans mobiles sont faits aux lots 14 et 15.",[20,36,40,16,10]); tableau(w,4,["Espace","Adresse web","Écran","Sur mobile","Lot web"],ECRANS,gras=(3,),centre=(5,))
w=feuille("Architecture","Architecture","Une seule logique métier pour le web et le mobile.",[24,60,52]); section(w,4,"Outils"); z=tableau(w,5,["Élément","Choix","Pourquoi"],PILE,filtre=False); section(w,z+2,"Modules groupés par parties"); tableau(w,z+3,["Partie","Contenu","Lots"],PMOD,filtre=False)
w=feuille("Base de données","Base de données","Chaque donnée d'école porte son école. Les numéros internes restent cachés.",[34,17,50,54,36]); tableau(w,4,["Tables","Partie","Contenu","Index","Particularité"],[t[:4]+(t[4] or "—",) for t in TABLES])
w=feuille("Rôles et droits","Rôles et droits","G = gérer · V = valider · L = lire · P = seulement ce qui le concerne · - = aucun accès",[32]+[15]*7); z=tableau(w,4,["Domaine"]+ROLES,DROITS,centre=range(2,9),filtre=False); w.freeze_panes="B5"; colorer(w,f"B5:H{z}",{"G":STAT["Terminé"],"V":STAT["En cours"],"P":("FFFFF6C4",INK),"-":("FFFFFFFF","FFB4B4AE")}); section(w,z+2,"Qui peut écrire à qui"); tete(w,z+3,["Émetteur","Peut écrire à"])
for k,(g,d) in enumerate(MSG): x=w.cell(z+4+k,1,g); x.font=Font(name=F,size=11,bold=True); y=w.cell(z+4+k,2,d); y.font=Font(name=F,size=11)
w=feuille("Sécurité et vitesse","Sécurité et vitesse","Des objectifs à vérifier : rien n'est encore mesuré.",[38,58,50,8]); z=tableau(w,4,["Risque","Protection","Contrôle","Lot"],SECU,centre=(4,),filtre=False); section(w,z+2,"Vitesse"); tableau(w,z+3,["Sujet","Seuil","Moyen","Lot"],PERF,centre=(4,),filtre=False)
w=feuille("Plus tard","Mis de côté, pas oublié","À ajouter quand une école le demande.",[42,56,56]); tableau(w,4,["Fonction","Contenu","Pourquoi attendre"],PLUS,filtre=False)
wb.save(sys.argv[1])
nl={l[0] for l in LOTS}
assert all(e[4] in nl for e in ECRANS) and all(x[3] in nl for x in SECU+PERF+ATOUTS) and len({c[3] for c in commits})==len(commits)
assert not [t for t in str(LOTS)+str(SECU)+str(PERF)+str(TABLES) if False] and "Postgre" not in str(LOTS)+str(SECU)+str(TABLES)
print(len(LOTS),"lots",sum(len(l[5]) for l in LOTS),"taches",len(commits),"commits",len(ECRANS),"ecrans",len(wb.sheetnames),"onglets")
