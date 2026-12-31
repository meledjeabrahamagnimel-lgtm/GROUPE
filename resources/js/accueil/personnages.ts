import { BoxGeometry, Color, CylinderGeometry, InstancedMesh, Matrix4, MeshLambertMaterial, Object3D, SphereGeometry, type BufferGeometry } from 'three';

type Pose = 'marche' | 'joue' | 'assis' | 'debout' | 'telephone' | 'assis-telephone' | 'tableau';
export type Personne = { x: number; z: number; y?: number; pose: Pose; regard?: number; decalage?: number; taille?: number; haut: string; bas: string; peau: string; fille?: boolean; sac?: string };

const peaux = ['#7a4a2b', '#5f3820', '#8d5a36', '#6b4025'];
const face = Math.PI;

function troupe(): Personne[] {
    const eleve = (i: number, p: Pick<Personne, 'x' | 'z' | 'pose'> & Partial<Personne>): Personne => ({ haut: '#ffffff', bas: i % 2 ? '#2f69c7' : '#c9a46a', peau: peaux[i % 4], fille: i % 2 === 1, taille: 1, decalage: i * 1.7, ...p });
    const gens: Personne[] = [];

    // Le chemin de l'école, puis la récréation
    for (let i = 0; i < 12; i++) gens.push(eleve(i, { x: ((i % 3) - 1) * 0.75, z: 0, pose: 'marche', decalage: i / 12, regard: face, sac: ['#e9695c', '#ffc91f', '#3c9d6d'][i % 3] }));
    for (let i = 0; i < 7; i++) gens.push(eleve(i, { x: -2.6 + (i % 4) * 1.1, z: 0.6 + Math.floor(i / 4) * 1.5, pose: 'joue', regard: i * 0.9 }));

    // La classe et son professeur
    let place = 0;
    for (const z of [-1, 0.6, 2.2]) for (const x of [-11, -9, -7]) if (++place !== 6) gens.push(eleve(place, { x, z: z + 0.62, y: 0.16, pose: 'assis', regard: face }));
    gens.push({ x: -7.7, z: -2.2, y: 0.16, pose: 'tableau', regard: -0.35, haut: '#f6b91a', bas: '#2b2f3f', peau: peaux[0], taille: 1.3 });

    // Deux amies sur un banc
    gens.push(eleve(1, { x: 3.75, z: 4.72, y: 0.09, pose: 'assis', regard: 0.25 }), eleve(3, { x: 4.45, z: 4.72, y: 0.09, pose: 'assis', regard: -0.35 }));

    // La direction regarde la cour depuis la galerie, tablette en main
    gens.push({ x: 0.1, z: -4.45, y: 2.34, pose: 'telephone', regard: 0.25, haut: '#2b2f3f', bas: '#2b2f3f', peau: peaux[0], taille: 1.35 });

    // La caisse reçoit deux familles
    gens.push({ x: -8.2, z: 5.2, y: 0.14, pose: 'debout', regard: face / 2, haut: '#f6b91a', bas: '#2b2f3f', peau: peaux[3], fille: true, taille: 1.3 });
    gens.push({ x: -6.2, z: 5.3, pose: 'debout', regard: -face / 2, haut: '#3c9d6d', bas: '#2b2f3f', peau: peaux[1], taille: 1.35 });
    gens.push({ x: -4.9, z: 5, pose: 'debout', regard: -face / 2 + 0.2, haut: '#e9695c', bas: '#7b3f8c', peau: peaux[2], fille: true, taille: 1.3 });
    gens.push(eleve(4, { x: -4.7, z: 5.9, pose: 'debout', regard: -face / 2 - 0.3, sac: '#ffc91f' }));

    // Le secrétariat reçoit un parent
    gens.push({ x: 9, z: -1, y: 0.16, pose: 'debout', regard: 0.1, haut: '#e9695c', bas: '#2b2f3f', peau: peaux[2], fille: true, taille: 1.25 });
    gens.push({ x: 9.4, z: 1.5, y: 0.16, pose: 'debout', regard: face, haut: '#3c9d6d', bas: '#7b3f8c', peau: peaux[1], taille: 1.32 });
    gens.push(eleve(2, { x: 10.3, z: 1.6, y: 0.16, pose: 'debout', regard: face + 0.3, sac: '#ffc91f' }));

    // Le soir à la maison
    gens.push({ x: 39.6, z: -0.62, y: 0.16, pose: 'assis-telephone', regard: 0.15, haut: '#e9695c', bas: '#7b3f8c', peau: peaux[1], fille: true, taille: 1.3 });
    gens.push({ x: 40.55, z: -0.62, y: 0.16, pose: 'assis', regard: -0.4, haut: '#ffd600', bas: '#2f69c7', peau: peaux[2], fille: true, taille: 1.05 });
    return gens;
}

type Reglage = { p: [number, number, number]; r?: [number, number, number]; t?: [number, number, number] } | null;
type Morceau = { geometrie: BufferGeometry; couleur: (p: Personne) => string; placer: (p: Personne, temps: number) => Reglage };

const assis = (p: Personne) => p.pose.startsWith('assis');
const tel = (p: Personne) => p.pose.endsWith('telephone');
const pas = (p: Personne, t: number) => (p.pose === 'marche' ? Math.sin(t * 7 + (p.decalage ?? 0) * 40) * 0.6 : p.pose === 'joue' ? Math.sin(t * 5 + (p.decalage ?? 0)) * 0.35 : 0);

const membre = (l: number, h: number) => new BoxGeometry(l, h, l).translate(0, -h / 2, 0);

function bras(p: Personne, t: number, cote: number): Reglage {
    const p0: [number, number, number] = [cote * 0.185, 0.735, 0];
    if (tel(p)) return { p: p0, r: [-1.25, 0, cote * -0.42] };
    if (p.pose === 'tableau') return cote > 0 ? { p: p0, r: [-1.2, 0, -0.2] } : { p: p0, r: [-2.3 + Math.sin(t * 2.4) * 0.2, 0, -0.35] };
    if (assis(p)) return { p: p0, r: [-0.85, 0, cote * -0.15] };
    if (p.pose === 'joue') return { p: p0, r: [-pas(p, t) * 2, 0, cote * (0.5 + Math.abs(pas(p, t)))] };
    return { p: p0, r: [-pas(p, t) * cote * 0.8, 0, cote * 0.12] };
}

const morceaux: Morceau[] = [
    ...[-1, 1].map((c): Morceau => ({ geometrie: membre(0.12, 0.37), couleur: (p) => (p.fille ? p.peau : p.bas), placer: (p, t) => ({ p: [c * 0.085, 0.4, 0], r: [assis(p) ? -1.45 : pas(p, t) * c, 0, 0] }) })),
    ...[-1, 1].map((c): Morceau => ({ geometrie: membre(0.085, 0.36), couleur: (p) => p.peau, placer: (p, t) => bras(p, t, c) })),
    { geometrie: new CylinderGeometry(0.14, 0.175, 0.4, 16), couleur: (p) => p.haut, placer: () => ({ p: [0, 0.58, 0] }) },
    { geometrie: new CylinderGeometry(0.165, 0.25, 0.24, 16), couleur: (p) => p.bas, placer: (p) => (p.fille ? { p: [0, 0.36, assis(p) ? 0.07 : 0], t: [1, assis(p) ? 0.6 : 1, assis(p) ? 1.25 : 1] } : null) },
    { geometrie: new SphereGeometry(0.19, 20, 16), couleur: (p) => p.peau, placer: (p) => ({ p: [0, 0.965, tel(p) ? 0.03 : 0] }) },
    { geometrie: new SphereGeometry(0.202, 20, 12, 0, Math.PI * 2, 0, 1.5), couleur: () => '#1d1512', placer: (p) => ({ p: [0, 0.985, -0.012], r: [-0.42 + (tel(p) ? 0.15 : 0), 0, 0] }) },
    ...[-1, 1].map((c): Morceau => ({ geometrie: new SphereGeometry(0.085, 12, 10), couleur: () => '#1d1512', placer: (p) => (p.fille ? { p: [c * 0.17, 1.08, -0.07] } : null) })),
    ...[-1, 1].map((c): Morceau => ({ geometrie: new SphereGeometry(0.024, 8, 8), couleur: () => '#15100e', placer: (p) => ({ p: [c * 0.07, 0.965 - (tel(p) ? 0.015 : 0), 0.176 + (tel(p) ? 0.03 : 0)] }) })),
    { geometrie: new BoxGeometry(0.27, 0.32, 0.14), couleur: (p) => p.sac ?? '#ffffff', placer: (p) => (p.sac ? { p: [0, 0.6, -0.2] } : null) },
    { geometrie: new BoxGeometry(0.16, 0.26, 0.025), couleur: () => '#202127', placer: (p) => (tel(p) ? { p: [0, 0.68, 0.4], r: [-0.75, 0, 0] } : null) },
];

export function creerPersonnages() {
    const gens = troupe();
    const [corps, piece, local, global] = [new Object3D(), new Object3D(), new Matrix4(), new Matrix4()];
    const mailles = morceaux.map(({ geometrie, couleur }) => {
        const maille = new InstancedMesh(geometrie, new MeshLambertMaterial(), gens.length);
        gens.forEach((p, n) => maille.setColorAt(n, new Color(couleur(p))));
        maille.castShadow = maille.receiveShadow = true;
        maille.frustumCulled = false;
        return maille;
    });
    const rien = new Matrix4().makeScale(0, 0, 0);

    const placer = (temps: number) => {
        gens.forEach((p, n) => {
            const d = p.decalage ?? 0;
            corps.position.set(p.x, p.y ?? 0.05, p.z);
            corps.rotation.set(0, p.regard ?? 0, 0);
            if (p.pose === 'marche') {
                corps.position.z = 9 - ((d + temps * 0.045) % 1) * 12.6;
                corps.position.y += Math.abs(Math.sin(temps * 7 + d * 40)) * 0.035;
            } else if (p.pose === 'joue') {
                corps.position.y += Math.max(0, Math.sin(temps * 5 + d)) * 0.2;
                corps.rotation.y += Math.sin(temps * 0.7 + d);
            } else {
                corps.rotation.y += Math.sin(temps * 0.9 + d) * 0.06;
            }
            corps.scale.setScalar(p.taille ?? 1);
            corps.updateMatrix();
            morceaux.forEach((m, k) => {
                const r = m.placer(p, temps);
                if (!r) return mailles[k].setMatrixAt(n, rien);
                piece.position.set(...r.p);
                piece.rotation.set(...(r.r ?? [0, 0, 0]));
                piece.scale.set(...(r.t ?? [1, 1, 1]));
                piece.updateMatrix();
                mailles[k].setMatrixAt(n, global.multiplyMatrices(corps.matrix, local.copy(piece.matrix)));
            });
        });
        for (const maille of mailles) maille.instanceMatrix.needsUpdate = true;
    };
    return { mailles, placer };
}
