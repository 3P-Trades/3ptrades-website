import * as THREE from "three";

// One instanced sphere mesh and a single line buffer for the entire knowledge
// graph. The small, unlabelled nodes give the camera depth without adding UI.
export function knowledgeGraph(scene: THREE.Scene, count: number, selectedColor: THREE.Color) {
  const satellites = 5;
  const total = count * (satellites + 1);
  const geometry = new THREE.SphereGeometry(1, 40, 28);
  const spheres = new THREE.InstancedMesh(geometry, new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec3 surface, tint, view;
      void main() {
        tint = instanceColor;
        surface = normalMatrix * mat3(instanceMatrix) * normal;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.);
        view = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 surface, tint, view;
      void main() {
        vec3 n = normalize(surface);
        vec3 eye = normalize(view);
        float rim = pow(1. - max(dot(n, eye),0.), 2.);
        float sun = smoothstep(-.45,1.15,dot(n, normalize(vec3(-.48,.76,.52))));
        float gloss = pow(max(0.,dot(n,normalize(eye+vec3(-.53,.78,.23)))),62.);
        float reflection = pow(max(dot(n, normalize(vec3(.48,-.75,.26))),0.), 5.);
        vec3 base = tint * (.17 + .68*sun + .24*reflection + 1.1*rim);
        vec3 specular = vec3(1.,.97,.9) * (.83*gloss + .32*rim + .16*sun*sun);
        gl_FragColor = vec4(base + specular, 1.);
      }
    `,
  }),total);
  spheres.frustumCulled = false;
  spheres.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(spheres);

  const vertices = Array.from({length: total}, () => new THREE.Vector3());
  const edges: number[] = [];
  const offsets: THREE.Vector3[] = [];
  let seed = 42;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    const first = count + i*satellites;
    for (let k = 0; k < satellites; k++) {
      const j = first+k;
      const a = (k + rand()*.56) * Math.PI*2/satellites + i;
      const r = (i ? .82 : 1.23) + rand()*.80;
      offsets.push(new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r*.92,rand()*3.35-2.03));
      spheres.setColorAt(j, new THREE.Color(.88+rand()*.12,.34+rand()*.31,.08+rand()*.17).multiplyScalar(.42+rand()*.57));
      edges.push(i,j,j,first+(k+1)%satellites);
    }
  }
  // Join each outlying group to the central cluster as a single graph.
  for (let i = 1; i < count; i++) {
    edges.push(count + (i-1) % satellites, count + i*satellites + 2);
  }
  const links = new THREE.BufferGeometry();
  const coords = new THREE.BufferAttribute(new Float32Array(total*3),3);
  coords.setUsage(THREE.DynamicDrawUsage);
  links.setAttribute("position",coords);
  links.setIndex(edges);
  const lines = new THREE.LineSegments(links,new THREE.LineBasicMaterial({
    color: 0xff914a, opacity: .4, transparent: true, depthWrite: false,
  }));
  lines.frustumCulled = false;
  scene.add(lines);

  const matrix = new THREE.Matrix4();
  const spin = new THREE.Euler();
  const color = new THREE.Color();
  function place(i: number, radius: number) {
    const p = vertices[i];
    matrix.makeScale(radius,radius,radius).setPosition(p);
    spheres.setMatrixAt(i,matrix);
    coords.setXYZ(i,p.x,p.y,p.z);
  }
  return {
    setNode(i: number, center: THREE.Vector3, radius: number, t: number, selection: number) {
      const tint = i === 0 ? color.setRGB(1.32,.47,.08)
        : i % 2 ? color.setRGB(1.22,.55,.14) : color.setRGB(1.22,.39,.08);
      spheres.setColorAt(i, tint.lerp(selectedColor, selection).multiplyScalar(1 + selection * .4));
      vertices[i].copy(center);
      place(i,radius);
      spin.set(.31*Math.sin(.57*t+i),.39*Math.cos(.46*t+i),.15*Math.sin(.58*t+i));
      for (let k=0; k<satellites; k++) {
        const j = count + i*satellites + k;
        vertices[j].copy(offsets[j-count]).applyEuler(spin).add(center);
        place(j,.051 + ((j*3)%7)*.017);
      }
    },
    update() {
      coords.needsUpdate = true;
      spheres.instanceMatrix.needsUpdate = true;
      spheres.instanceColor!.needsUpdate = true;
    },
  };
}
