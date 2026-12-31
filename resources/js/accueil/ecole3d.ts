import {
    AmbientLight, BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, MathUtils, PointLight, Sprite, SpriteMaterial,
    Mesh, MeshLambertMaterial, Object3D, PCFShadowMap, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry, SRGBColorSpace, Vector3, WebGLRenderer,
    type BufferGeometry,
} from 'three';
import { creerPersonnages } from './personnages';

/** Lieux de la visite : place de la caméra, point regardé, couleur du ciel, force du soleil, place du repère. */
const lieux = [
    { oeil: [27, 20.5, 34.5], vise: [0, 0, 0], ciel: '#ffcb47', soleil: 1.9 },
    { oeil: [6.4, 5.2, 19.5], vise: [0, 1.2, 6], ciel: '#ffd873', soleil: 2, repere: [0, 3.5, 7.6] },
    { oeil: [-1.2, 5, 3.4], vise: [-8.6, 1, -1], ciel: '#d9ecff', soleil: 2.1, repere: [-9, 2.7, -3.3] },
    { oeil: [2, 4.1, 4.2], vise: [0.1, 3.3, -5], ciel: '#d3ebfb', soleil: 2.1, repere: [0, 5, -3.7] },
    { oeil: [4.2, 4.6, 8], vise: [9.3, 0.95, -0.6], ciel: '#e3f1ff', soleil: 2, repere: [9.6, 2.7, -3.3] },
    { oeil: [-1.4, 3.7, 11], vise: [-7.4, 1.2, 5], ciel: '#e3f1ff', soleil: 2.1, repere: [-8.8, 2.9, 5.2] },
    { oeil: [42.6, 3.4, 8.2], vise: [40, 0.95, -0.4], ciel: '#262b5c', soleil: 0.35 },
] as const;

type Piece = { t: [number, number, number]; p: [number, number, number]; r?: [number, number, number]; c: string };

const aide = new Object3D();

function lot(geometrie: BufferGeometry, pieces: Piece[], materiau = new MeshLambertMaterial()) {
    const maille = new InstancedMesh(geometrie, materiau, pieces.length);
    const couleur = new Color();
    pieces.forEach(({ t, p, r, c }, i) => {
        aide.position.set(...p);
        aide.rotation.set(...(r ?? [0, 0, 0]));
        aide.scale.set(...t);
        aide.updateMatrix();
        maille.setMatrixAt(i, aide.matrix);
        maille.setColorAt(i, couleur.set(c));
    });
    maille.castShadow = maille.receiveShadow = true;
    return maille;
}

function decor() {
    const blocs: Piece[] = [];
    const fenetres: Piece[] = [];
    const tubes: Piece[] = [];
    const boules: Piece[] = [];
    const bloc = (t: Piece['t'], p: Piece['p'], c: string, r?: Piece['r']) => blocs.push({ t, p, c, r });

    // Terrain, cour et route
    bloc([28, 0.7, 23], [0, -0.38, 0.5], '#b7d99a');
    bloc([28, 1.1, 23], [0, -1.25, 0.5], '#c79a6b');
    bloc([10.4, 0.06, 9], [0, 0, 1.2], '#f1dfbd');
    bloc([2.6, 0.07, 5], [0, 0.01, 6.6], '#f1dfbd');
    bloc([28, 0.08, 3.2], [0, 0, 10.2], '#6d7180');
    for (let x = -12; x <= 12; x += 3) bloc([1.3, 0.02, 0.12], [x, 0.06, 10.2], '#ffffff');

    // Grand bâtiment à deux niveaux
    bloc([16, 4.4, 4], [0, 2.2, -7.2], '#fffaf0');
    bloc([16.8, 0.18, 5.6], [0, 2.25, -6.6], '#e9dcc3');
    bloc([17.2, 0.34, 6], [0, 4.6, -6.6], '#f6b91a');
    for (let x = -7.6; x <= 7.6; x += 3.04) bloc([0.22, 4.4, 0.22], [x, 2.2, -4.1], '#ffffff');
    for (let e = 0; e < 2; e++) {
        for (let i = 0; i < 5; i++) {
            const x = -6.1 + i * 3.05;
            bloc([0.75, 1.5, 0.08], [x - 0.75, 0.8 + e * 2.3, -5.17], '#2f69c7');
            fenetres.push({ t: [1.15, 0.85, 0.08], p: [x + 0.45, 1.15 + e * 2.3, -5.17], c: '#bfe0f5' });
        }
        if (e) for (const h of [2.75, 3.05]) bloc([16.4, 0.07, 0.07], [0, h, -3.95], '#2f69c7');
    }

    // Mur et portail
    for (const s of [-1, 1]) {
        bloc([11.4, 1, 0.3], [s * 7.9, 0.5, 7.6], '#fffaf0');
        bloc([11.4, 0.14, 0.46], [s * 7.9, 1.05, 7.6], '#f6b91a');
        bloc([0.6, 2.7, 0.6], [s * 2, 1.35, 7.6], '#2f69c7');
        bloc([1.5, 1.2, 0.08], [s * 1.9, 0.65, 6.75], '#22509c', [0, s * 1.25, 0]);
    }
    bloc([4.9, 0.8, 0.4], [0, 2.9, 7.6], '#ffd600');

    // Classe ouverte, à gauche
    bloc([7.4, 0.16, 6.6], [-9, 0.08, -0.2], '#f7e8cc');
    bloc([7.4, 2.5, 0.2], [-9, 1.3, -3.4], '#fffaf0');
    bloc([0.2, 2.5, 6.6], [-12.6, 1.3, -0.2], '#e6f0fb');
    bloc([4, 1.35, 0.1], [-9, 1.5, -3.25], '#1f5a45');
    bloc([4.2, 0.08, 0.2], [-9, 0.8, -3.2], '#b57a45');
    for (const [y, l] of [[1.85, 1.7], [1.55, 2.4], [1.25, 1.2]]) bloc([l, 0.05, 0.02], [-10.4 + l / 2, y, -3.18], '#ffffff');
    bloc([1.3, 0.7, 0.6], [-11.2, 0.5, -2.2], '#b57a45');
    for (const z of [-1, 0.6, 2.2]) for (const x of [-11, -9, -7]) {
        bloc([1.2, 0.08, 0.6], [x, 0.72, z], '#d9974f');
        bloc([0.9, 0.55, 0.08], [x, 0.42, z - 0.2], '#8f5f34');
        bloc([0.34, 0.03, 0.26], [x + 0.2, 0.78, z], '#ffffff', [0, 0.2, 0]);
    }

    // Bureau du secrétariat, à droite
    bloc([7.4, 0.16, 6.6], [9, 0.08, -0.2], '#f1e6f7');
    bloc([7.4, 2.5, 0.2], [9, 1.3, -3.4], '#fffaf0');
    bloc([0.2, 2.5, 6.6], [12.6, 1.3, -0.2], '#fde9d9');
    for (const y of [0.35, 1.05, 1.75]) {
        bloc([4.6, 0.08, 0.6], [9.6, y, -3], '#b57a45');
        for (let i = 0; i < 13; i++) bloc([0.24, 0.5, 0.42], [7.65 + i * 0.32, y + 0.3, -3], ['#ffd600', '#f6b91a', '#2f69c7', '#e9695c', '#ffd600'][(i * 3 + Math.round(y * 4)) % 5]);
    }
    bloc([3, 0.12, 1.1], [8.6, 0.95, 0], '#d9974f');
    for (const s of [-1, 1]) bloc([0.12, 0.8, 1], [8.6 + s * 1.35, 0.5, 0], '#8f5f34');
    bloc([0.9, 0.6, 0.06], [8.2, 1.42, 0], '#2b2f3f');
    bloc([0.1, 0.2, 0.1], [8.2, 1.08, 0], '#2b2f3f');
    for (let i = 0; i < 4; i++) bloc([0.6, 0.06, 0.45], [9.5, 1.05 + i * 0.07, 0.05], i % 2 ? '#ffffff' : '#ffd600', [0, i * 0.12, 0]);

    // La caisse, dans la cour
    bloc([3.2, 0.14, 3], [-8.8, 0.07, 5.2], '#e9dcc3');
    bloc([0.18, 2.4, 3], [-10.3, 1.2, 5.2], '#fffaf0');
    bloc([3.2, 2.4, 0.18], [-8.8, 1.2, 3.8], '#fffaf0');
    bloc([3.2, 1, 0.18], [-8.8, 0.5, 6.6], '#2f69c7');
    bloc([0.5, 1, 2.8], [-7.3, 0.5, 5.2], '#2f69c7');
    bloc([0.8, 0.08, 3], [-7.3, 1.04, 5.2], '#d9974f');
    bloc([0.12, 2.4, 0.12], [-7.2, 1.2, 6.6], '#ffffff');
    bloc([3.7, 0.18, 3.5], [-8.7, 2.5, 5.2], '#f6b91a');
    bloc([0.06, 0.45, 0.6], [-7.45, 1.4, 4.5], '#2b2f3f');
    bloc([0.3, 0.12, 0.4], [-7.2, 1.14, 5.9], '#3c9d6d');

    // Mât, bancs et arbres
    tubes.push({ t: [0.07, 5.4, 0.07], p: [3.4, 2.7, 1.2], c: '#ffffff' });
    for (const x of [-4, 4]) bloc([1.7, 0.12, 0.45], [x, 0.4, 4.6], '#b57a45'), bloc([1.4, 0.35, 0.2], [x, 0.18, 4.6], '#8f5f34');
    for (const [x, z, h] of [[-12.4, 6, 1.1], [12.4, 5.9, 1.2], [7.6, 6.3, 0.75], [11.4, -7.6, 1.3], [-11.6, -7.4, 1.4]]) {
        tubes.push({ t: [0.16, h * 1.6, 0.16], p: [x, h * 0.8, z], c: '#8f5f34' });
        boules.push({ t: [h, h * 0.9, h], p: [x, h * 2, z], c: '#5fae5a' }, { t: [h * 0.7, h * 0.65, h * 0.7], p: [x + h * 0.55, h * 1.75, z + 0.35], c: '#74c069' });
    }
    for (const [x, z, h] of [[-4.7, -2.6, 3.3], [-13, 1.8, 3.1], [13.2, 2.4, 3.4]]) {
        tubes.push({ t: [0.13, h, 0.13], p: [x, h / 2, z], c: '#a97b4d', r: [0, 0, 0.05] });
        for (let i = 0; i < 7; i++) {
            const a = (i / 7) * Math.PI * 2;
            bloc([1.5, 0.06, 0.34], [x + Math.cos(a) * 0.68, h - 0.1, z + Math.sin(a) * 0.68], i % 2 ? '#4f9e52' : '#66b45c', [0, -a, -0.38]);
        }
    }

    // La maison, sur un autre terrain
    bloc([7, 0.7, 6], [40, -0.3, 0], '#8f5f34');
    bloc([6.6, 0.16, 5.6], [40, 0.08, 0], '#e7b984');
    bloc([6.6, 3, 0.2], [40, 1.6, -2.7], '#ffe3c2');
    bloc([0.2, 3, 5.6], [36.8, 1.6, 0], '#f7cfa3');
    bloc([3.6, 0.03, 2.4], [40, 0.18, 0.6], '#2f69c7');
    bloc([2.9, 0.34, 1], [40.1, 0.4, -0.75], '#3c9d6d');
    bloc([2.9, 0.75, 0.26], [40.1, 0.85, -1.25], '#33875d');
    for (const s of [-1, 1]) bloc([0.28, 0.66, 1], [40.1 + s * 1.5, 0.55, -0.75], '#33875d');
    bloc([1.3, 0.08, 0.65], [40.1, 0.5, 1.15], '#b57a45');
    bloc([1, 0.3, 0.4], [40.1, 0.32, 1.15], '#8f5f34');
    bloc([0.4, 0.05, 0.3], [39.8, 0.57, 1.15], '#ffd600', [0, 0.3, 0]);
    bloc([1.5, 1.1, 0.06], [38.4, 2.05, -2.58], '#ffffff');
    bloc([1.3, 0.9, 0.08], [38.4, 2.05, -2.57], '#2b3470');
    bloc([0.9, 0.7, 0.06], [40.8, 2.25, -2.57], '#ffd600');
    bloc([0.7, 0.5, 0.08], [40.8, 2.25, -2.56], '#3c9d6d');
    tubes.push({ t: [0.04, 1.6, 0.04], p: [42.2, 0.95, -1.4], c: '#2b2f3f' });
    fenetres.push({ t: [0.5, 0.42, 0.5], p: [42.2, 1.85, -1.4], c: '#ffe08a' });

    const vitres = new MeshLambertMaterial({ emissive: '#ffcf5a', emissiveIntensity: 0 });
    return {
        vitres,
        mailles: [lot(new BoxGeometry(), blocs), lot(new BoxGeometry(), fenetres, vitres), lot(new CylinderGeometry(1, 1, 1, 10), tubes), lot(new SphereGeometry(1, 14, 10), boules)],
    };
}

function enseigne(texte: string, largeur: number, place: Piece['p'], tourne = 0) {
    const toile = document.createElement('canvas');
    toile.width = 768;
    toile.height = 128;
    const c = toile.getContext('2d')!;
    c.fillStyle = '#ffd600';
    c.fillRect(0, 0, 768, 128);
    c.fillStyle = '#202127';
    c.font = '800 84px Manrope, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(texte, 384, 68, 720);
    const texture = new CanvasTexture(toile);
    texture.colorSpace = SRGBColorSpace;
    const panneau = new Mesh(new PlaneGeometry(largeur, largeur / 6), new MeshLambertMaterial({ map: texture }));
    panneau.position.set(...place);
    panneau.rotation.y = tourne;
    return panneau;
}

/** Petite bulle qui montre la note reçue. */
function bulle(haut: string, bas: string) {
    const toile = document.createElement('canvas');
    toile.width = 512;
    toile.height = 224;
    const c = toile.getContext('2d')!;
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.roundRect(4, 4, 504, 172, 40);
    c.moveTo(216, 174);
    c.lineTo(256, 220);
    c.lineTo(296, 174);
    c.fill();
    c.textAlign = 'center';
    c.fillStyle = '#5d606b';
    c.font = '600 44px Manrope, sans-serif';
    c.fillText(haut, 256, 64, 460);
    c.fillStyle = '#202127';
    c.font = '800 84px Manrope, sans-serif';
    c.fillText(bas, 256, 148, 460);
    const texture = new CanvasTexture(toile);
    texture.colorSpace = SRGBColorSpace;
    const image = new Sprite(new SpriteMaterial({ map: texture, fog: false }));
    image.scale.set(0.98, 0.43, 1);
    return image;
}

function car() {
    const groupe = new Group();
    const roues: Piece[] = [-1.05, 1.05].flatMap((x) => [-0.62, 0.62].map((z) => ({ t: [0.32, 0.2, 0.32] as Piece['t'], p: [x, 0.36, z] as Piece['p'], r: [Math.PI / 2, 0, 0] as Piece['t'], c: '#2b2f3f' })));
    groupe.add(
        lot(new BoxGeometry(), [
            { t: [3.6, 1.15, 1.35], p: [0, 1.05, 0], c: '#ffc91f' },
            { t: [3.4, 0.12, 1.25], p: [0, 1.68, 0], c: '#ffffff' },
            { t: [3.64, 0.1, 1.39], p: [0, 0.8, 0], c: '#2b2f3f' },
            ...[-1.2, -0.4, 0.4].map((x) => ({ t: [0.62, 0.45, 1.38] as Piece['t'], p: [x, 1.25, 0] as Piece['p'], c: '#cfe9f7' })),
            { t: [0.06, 0.5, 1.15], p: [1.79, 1.25, 0], c: '#cfe9f7' },
        ]),
        lot(new CylinderGeometry(1, 1, 1, 14), roues),
    );
    return groupe;
}

export type Repere = { x: number; y: number };
export type Ecole3D = { aller: (lieu: number) => void; animer: (oui: boolean) => void; detruire: () => void };

/** « suivre » reçoit la place des repères à l'écran, à chaque image de la vue d'ensemble. */
export function creerEcole(toile: HTMLCanvasElement, nom: string, fixe: boolean, suivre: (reperes: (Repere | null)[]) => void): Ecole3D {
    const petit = innerWidth < 768;
    const rendu = new WebGLRenderer({ canvas: toile, antialias: true, powerPreference: 'low-power' });
    rendu.setPixelRatio(Math.min(devicePixelRatio, petit ? 1.5 : 1.75));
    rendu.shadowMap.enabled = true;
    rendu.shadowMap.type = PCFShadowMap;

    const scene = new Scene();
    const ciel = new Color(lieux[0].ciel);
    scene.background = ciel;
    const brume = new Fog(ciel, 45, 90);
    scene.fog = brume;
    const camera = new PerspectiveCamera(30, 1, 0.5, 120);

    const hemisphere = new HemisphereLight('#ffffff', '#d8c7a4', 1.3);
    const soleil = new DirectionalLight('#fff3dc', 2.5);
    soleil.castShadow = true;
    soleil.shadow.mapSize.setScalar(petit ? 1024 : 2048);
    Object.assign(soleil.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
    soleil.shadow.normalBias = 0.04;
    scene.add(hemisphere, soleil, new AmbientLight('#ffffff', 0.35));

    const { mailles, vitres } = decor();
    const gens = creerPersonnages();
    const bulles = [
        { image: bulle('Reçu', '75 000 F'), place: [39.6, 2.25, -0.35], lieu: 6 },
    ];
    // Les notes partent du professeur vers chaque élève.
    const cibles = [-1, 0.6, 2.2].flatMap((z) => [-11, -9, -7].map((x) => [x, z + 0.4]));
    const notes = new InstancedMesh(new BoxGeometry(0.3, 0.02, 0.22), new MeshLambertMaterial({ color: '#ffd600', emissive: '#ffb700', emissiveIntensity: 0.35 }), cibles.length);
    notes.frustumCulled = false;
    const lampe = new PointLight('#ffc873', 0, 9, 1.4);
    lampe.position.set(41.9, 2.1, 0.2);
    const bus = car();
    const drapeau = new Group();
    ['#f77f00', '#ffffff', '#009e60'].forEach((c, i) => {
        const bande = new Mesh(new BoxGeometry(0.5, 0.95, 0.03), new MeshLambertMaterial({ color: c }));
        bande.position.set(0.32 + i * 0.5, 0, 0);
        drapeau.add(bande);
    });
    drapeau.position.set(3.4, 4.85, 1.2);
    scene.add(...mailles, ...gens.mailles, bus, drapeau, enseigne(nom, 4.6, [0, 2.9, 7.82]), enseigne('CAISSE', 2.7, [-6.83, 2.62, 5.2], Math.PI / 2), enseigne('DIRECTION', 2.1, [0, 4.1, -5.1]), notes, lampe, ...bulles.map((b) => b.image));

    const pose = (n: number) => {
        const l = lieux[n];
        return { oeil: new Vector3(...l.oeil), vise: new Vector3(...l.vise), ciel: new Color(l.ciel), soleil: l.soleil as number, accueil: n ? 0 : 1 };
    };
    let lieu = 0;
    let depart = pose(0);
    let arrivee = pose(0);
    const ici = pose(0);
    let trajet = 1;
    let temps = 0;
    let avant = 0;
    let boucle = 0;
    let recul = 1;
    let large = 1;
    let bureau = true;
    const point = new Vector3();

    const dessiner = () => {
        const f = MathUtils.smootherstep(trajet, 0, 1);
        ici.oeil.lerpVectors(depart.oeil, arrivee.oeil, f);
        ici.vise.lerpVectors(depart.vise, arrivee.vise, f);
        ici.ciel.lerpColors(depart.ciel, arrivee.ciel, f);
        ici.soleil = MathUtils.lerp(depart.soleil, arrivee.soleil, f);
        ici.accueil = MathUtils.lerp(depart.accueil, arrivee.accueil, f);

        camera.position.copy(ici.oeil);
        camera.position.y += Math.sin(f * Math.PI) * 2.5;
        camera.position.x += Math.sin(temps * 0.25) * 0.5;
        camera.position.sub(ici.vise).multiplyScalar(recul * MathUtils.lerp(1, large, ici.accueil)).add(ici.vise);
        camera.lookAt(ici.vise);

        // La scène laisse la place au texte : à droite sur ordinateur, en bas puis en haut sur téléphone.
        const { clientWidth: l, clientHeight: h } = toile;
        if (bureau) camera.setViewOffset(l, h, -l * MathUtils.lerp(0.17, 0.2, ici.accueil), 0, l, h);
        else camera.setViewOffset(l, h, 0, h * MathUtils.lerp(0.2, -0.16, ici.accueil), l, h);

        ciel.copy(ici.ciel);
        const nuit = MathUtils.clamp((1.8 - ici.soleil) / 1.4, 0, 1);
        soleil.intensity = ici.soleil;
        soleil.position.set(MathUtils.lerp(12, -14, nuit), MathUtils.lerp(20, 13, nuit), 14);
        hemisphere.intensity = 1.35 - nuit * 0.75;
        vitres.emissiveIntensity = nuit * 1.1;

        lampe.intensity = nuit * 16;
        gens.placer(temps);
        bulles.forEach(({ image, place, lieu: numero }, n) => {
            image.visible = lieu === numero && trajet > 0.6;
            image.position.set(place[0], place[1] + Math.sin(temps * 2 + n) * 0.05, place[2]);
        });
        cibles.forEach(([cx, cz], n) => {
            const k = MathUtils.clamp(((temps + n * 0.12) % 4.5) / 1.6, 0, 1);
            const cache = k === 0 || k === 1 ? 0 : 1;
            aide.position.set(MathUtils.lerp(-7.5, cx, k), 1.35 + Math.sin(k * Math.PI) * 1.1 - k * 0.45, MathUtils.lerp(-1.9, cz, k));
            aide.rotation.set(0.5, k * 5, 0);
            aide.scale.setScalar(cache);
            aide.updateMatrix();
            notes.setMatrixAt(n, aide.matrix);
        });
        notes.instanceMatrix.needsUpdate = true;
        bus.position.set(((temps * 1.7 + 9) % 38) - 19, 0.05, 10.3);
        bus.visible = Math.abs(bus.position.x) < 12.4;
        drapeau.rotation.y = Math.sin(temps * 1.6) * 0.22 - 0.2;
        rendu.render(scene, camera);
        if (lieu === 0 || trajet < 1)
            suivre(
                lieux.map((d) => {
                    if (!('repere' in d)) return null;
                    point.fromArray(d.repere).project(camera);
                    return { x: ((point.x + 1) / 2) * l, y: ((1 - point.y) / 2) * h };
                }),
            );
    };

    const tour = (t: number) => {
        boucle = requestAnimationFrame(tour);
        const ecart = Math.min((t - avant) / 1000, 0.05);
        avant = t;
        temps += ecart;
        trajet = Math.min(trajet + ecart / 1.5, 1);
        dessiner();
    };

    const taille = new ResizeObserver(() => {
        const { clientWidth: l, clientHeight: h } = toile;
        if (!l || !h) return;
        rendu.setSize(l, h, false);
        camera.aspect = l / h;
        bureau = l >= 1024;
        recul = camera.aspect < 1.5 ? Math.min(1.5 / camera.aspect, 2.1) * (bureau ? 1 : 0.92) : 1.06;
        // Vue d'ensemble : l'école rétrécit sur les petits ordinateurs pour ne pas passer sous le titre.
        large = bureau ? MathUtils.clamp(1400 / l, 1.07, 1.4) : 1;
        // La brume suit le recul de la caméra, sinon l'école s'efface sur téléphone.
        brume.near = 45 * recul;
        brume.far = 90 * recul;
        camera.updateProjectionMatrix();
        dessiner();
    });
    taille.observe(toile);

    return {
        aller: (n) => {
            lieu = n;
            depart = { ...ici, oeil: ici.oeil.clone(), vise: ici.vise.clone(), ciel: ici.ciel.clone() };
            arrivee = pose(n);
            trajet = fixe ? 1 : 0;
            if (fixe) dessiner();
        },
        animer: (oui) => {
            cancelAnimationFrame(boucle);
            if (oui && !fixe) {
                avant = performance.now();
                boucle = requestAnimationFrame(tour);
            }
        },
        detruire: () => {
            cancelAnimationFrame(boucle);
            taille.disconnect();
            scene.traverse((o) => {
                if (o instanceof Mesh || o instanceof Sprite) {
                    if ('map' in o.material) o.material.map?.dispose();
                    o.geometry.dispose();
                    o.material.dispose();
                }
            });
            rendu.dispose();
        },
    };
}
