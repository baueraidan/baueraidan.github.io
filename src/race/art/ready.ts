import * as THREE from 'three';
import { things } from './kit';

/** A speck of everything the land's made of, laid out just as the land is: see pack.ts. The graphics take a while over
 * anything they've not drawn before, long enough on a phone to hold up the drive, so it's all shown to them first. */
export function specks() {
  const group = new THREE.Group();
  const list = (name: string, size: number, bytes: boolean) => bytes ? new THREE.BufferAttribute(name === 'normal' ? new Int8Array(12) : new Uint8Array(12), 4, true) : new THREE.BufferAttribute(new Float32Array(3 * size), size);
  for (const own of things) {
    if (!(own instanceof THREE.Material)) continue;
    const { far, thin, many, single, only } = own.userData as { far?: THREE.Material; thin?: number; many?: boolean; single?: boolean; only?: boolean };
    const { map, vertexColors } = own as THREE.MeshToonMaterial;
    // These are always mixed into the rest: see pack.ts
    if (own.userData.paint && !vertexColors && !many) continue;
    const add = (scattered: boolean, bytes = !scattered) => {
      const g = new THREE.BufferGeometry();
      const put = (name: string, size: number) => g.setAttribute(name, list(name, size, bytes && (name === 'normal' || name === 'color')));
      put('position', 3);
      if (own instanceof THREE.ShaderMaterial) for (const [, size, names] of own.vertexShader.matchAll(/attribute (float|vec\d) ([^;]+);/g)) for (const name of names!.split(',')) put(name.trim(), size === 'float' ? 1 : Number(size!.slice(3)));
      if (!(own instanceof THREE.ShaderMaterial) || /= ?normal/.test(own.vertexShader)) put('normal', 3);
      if (map || /\buv\b/.test((own as THREE.ShaderMaterial).vertexShader ?? '')) put('uv', 2);
      if (vertexColors) put('color', 3);
      g.setIndex([0, 1, 2]);
      for (const material of far ? [own, far] : [own]) {
        let mesh = new THREE.Mesh(g, material);
        if (scattered) {
          const some = new THREE.InstancedMesh(g, material, 1);
          if (only) some.setColorAt(0, new THREE.Color());
          if (thin) {
            g.setAttribute('rank', new THREE.InstancedBufferAttribute(new Float32Array(1), 1));
            some.setColorAt(0, new THREE.Color());
          }
          mesh = some;
        }
        group.add(mesh);
      }
    };
    if (!thin && !only) add(false);
    if (single) add(false, false);
    if (thin || many) add(true, !!only);
  }
  return group;
}
