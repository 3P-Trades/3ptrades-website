import * as THREE from "three";
import { knowledgeGraph } from "./atlas-objects";
import * as shader from "./atlas-shaders";

import type { ProductId } from "@/lib/services";

export type Anchor = { id: ProductId; x: number; y: number; depth: number; radius: number };
export type WorkflowStep = { active: ProductId; text: string; links: [ProductId, ProductId][] };
export type SceneControl = {
  go: (index: number) => void;
  play: (playing: boolean) => void;
  highlight: (index: number) => void;
  dispose: () => void;
};

function signalPath() {
  const points = new Float32Array(360*3);
  for (let i=0;i<360;i++) points[i*3] = i/359;
  return new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(points,3));
}

const material = (vertexShader: string, fragmentShader: string, uniforms: THREE.ShaderMaterialParameters["uniforms"]) =>
  new THREE.ShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, depthTest: true, depthWrite: false, forceSinglePass: true,
  });

export function createScene(
  canvas: HTMLCanvasElement, anchors: readonly Anchor[], labels: HTMLAnchorElement[],
  steps: WorkflowStep[], onStep: (i: number) => void,
  unavailable: () => void
): SceneControl | null {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true, powerPreference: "low-power" });
  if (!gl) return null;
  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: false, antialias: true });
  const scene = new THREE.Scene();
  // The central 12 by 10 units are the label plane. The extra 20% around
  // each edge lets the graph merge into the full-bleed hero background.
  const camera = new THREE.PerspectiveCamera(2 * Math.atan(7 / 18) * 180 / Math.PI, 1.2, .1, 60);
  const duration = 4.1;
  let time = duration / 4;
  const density = { value: 85 };
  scene.background = new THREE.Color(0x081819);
  // Both custom shaders write display RGB directly. Share the orange across the sphere and halo.
  const selectedColor = new THREE.Color(1, .30, .05);
  const graph = knowledgeGraph(scene, anchors.length, selectedColor);
  const nodes = anchors.map(({ x, y, depth, radius, id }) => {
    const scale = (18-depth)/18;
    const origin = new THREE.Vector3((x-.5)*12*scale, (.5-y)*10*scale, depth);
    const strength = { value: .25 }, selection = { value: 0 };
    const side = id === "agents" ? 6 : 3.5;
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(side,side),
      material(shader.haloVertex,shader.haloFragment,{strength,selection,selectedColor: { value: selectedColor }}));
    scene.add(halo);
    return { origin, position: new THREE.Vector3(), halo, radius, scale, strength, selection };
  });

  const path = signalPath();
  const routes = steps.flatMap((step, index) => step.links.map(([a,b]) => {
    const from = anchors.findIndex(node => node.id === a);
    const to = anchors.findIndex(node => node.id === b);
    const signalAt = { value: 0 }, strength = { value: 0 };
    const line = new THREE.Points(path,material(shader.pathVertex,shader.pathFragment,{
      density,signalAt,strength,source:{value:nodes[from].position},target:{value:nodes[to].position},
    }));
    line.frustumCulled = false;
    scene.add(line);
    return {from,to,index,strength,signalAt};
  }));
  const root = canvas.parentElement!;
  const position = new THREE.Vector3();
  let lastIndex = -1, focus = -1, playing = false, visible = true, skipped = false;
  let raf = 0, last = 0, dragging = false, startX = 0, startY = 0;
  let yaw = 0, pitch = 0, dx = 0, dy = 0, width = 0;

  function render() {
    const t = time;
    const angle = yaw + .14*Math.sin((t-duration/4)*.36);
    camera.position.set(18*Math.sin(angle)*Math.cos(pitch),18*Math.sin(pitch),18*Math.cos(angle)*Math.cos(pitch));
    camera.lookAt(0,0,0);
    camera.updateMatrixWorld();
    const progress = (t/duration) % steps.length;
    const index = Math.floor(progress);
    if (lastIndex !== index) {
      lastIndex = index;
      onStep(index);
    }
    const fraction = progress-index;
    const pulse = fraction * 2 % 1;
    routes.forEach(route => {
      const active = focus < 0 ? route.index === index : route.from === focus || route.to === focus;
      route.strength.value = active ? 1.25 : .47;
      route.signalAt.value = active ? pulse : -1;
    });
    nodes.forEach((node, i) => {
      const { origin, radius, scale, halo } = node;
      const wave = (t-duration/4)*.85 + i * 1.75;
      // A pulse can reach several destinations. Only the current task gets the orange highlight.
      const selected = focus < 0 ? anchors[i].id === steps[index].active : i === focus;
      node.selection.value += (Number(selected) - node.selection.value) * (playing ? .3 : 1);
      const receiving = routes.some(r => r.to === i && r.signalAt.value >= 0);
      const arrival = receiving ? Math.exp(-Math.abs(pulse-.89)*10) : 0;
      const emphasis = node.selection.value + arrival;
      node.strength.value = (i === 0 ? .53 : .17) + emphasis * .45;
      node.position.copy(origin);
      node.position.y += .095 * Math.sin(wave);
      node.position.x += .085 * Math.cos(wave);
      node.position.z += .18 * Math.sin(wave*.78);
      halo.position.copy(node.position);
      halo.quaternion.copy(camera.quaternion);
      graph.setNode(i,node.position,scale*radius*(1+.095*emphasis),t,node.selection.value);
      position.copy(node.position).project(camera);
      const left = THREE.MathUtils.clamp(.5 + position.x*.7, .18, .843);
      const offset = width < 550 ? .071 : .052;
      const top = THREE.MathUtils.clamp(.5 - position.y*.7 + radius*.1 + offset, .13, .789);
      const label = labels[i];
      label.style.transform = `translate3d(${left*width}px,${top*width/1.2}px,0) translate(-50%,-50%)`;
      label.toggleAttribute("data-active",selected);
    });
    graph.update();
    renderer.render(scene,camera);
  }
  function frame(now: number) {
    raf = 0;
    if (!playing || skipped || !visible || document.hidden) return;
    if (now - last >= 1000/50) {
      const dt = Math.min(.14,(now-last)/1000);
      time += dt;
      last = now;
      yaw += (dx-yaw)*(1-Math.exp(-6*dt));
      pitch += (dy-pitch)*(1-Math.exp(-6*dt));
      render();
    }
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(raf);
    last = performance.now();
    if (playing && visible && !skipped && !document.hidden) raf = requestAnimationFrame(frame);
  }
  function resize() {
    width = root.getBoundingClientRect().width;
    if (!width) return;
    const pixels = Math.min(width*1.4*Math.min(devicePixelRatio,2),1640);
    renderer.setSize(Math.round(pixels),Math.round(pixels/1.2),false);
    density.value = pixels/16.8;
    render();
  }
  function steer(event: PointerEvent) {
    if (!playing || (!dragging && event.pointerType !== "mouse")) return;
    const rect = canvas.getBoundingClientRect();
    const x = dragging ? event.clientX-startX : event.clientX-rect.left-rect.width*.5;
    const y = dragging ? event.clientY-startY : event.clientY-rect.top-rect.height*.5;
    dx = THREE.MathUtils.clamp(x/width*(dragging ? 1.55 : .31),-.35,.35);
    dy = THREE.MathUtils.clamp(y/width*(dragging ? 1 : .21),-.18,.18);
  }
  function begin(event: PointerEvent) {
    if (!playing || !event.isPrimary || event.button !== 0) return;
    dragging = true;
    startX = event.clientX - yaw*width/1.55;
    startY = event.clientY - pitch*width;
    canvas.setPointerCapture(event.pointerId);
  }
  function reset() { dragging = false; dx = dy = 0; }
  function visibility(event: Event) {
    skipped = (event as ContentVisibilityAutoStateChangeEvent).skipped;
    sync();
  }
  const sizes = new ResizeObserver(resize);
  const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  const events = new AbortController();
  const options = { signal: events.signal };
  resize();
  sizes.observe(root);
  view.observe(root);
  canvas.addEventListener("contentvisibilityautostatechange", visibility, options);
  document.addEventListener("visibilitychange",sync,options);
  canvas.addEventListener("pointerdown",begin,options);
  canvas.addEventListener("pointermove",steer,options);
  canvas.addEventListener("lostpointercapture",reset,options);
  canvas.addEventListener("pointerleave",reset,options);
  canvas.addEventListener("webglcontextlost", unavailable,options);
  return {
    go(index) {
      playing = false;
      time = (index + .25) * duration;
      render();
    },
    play(value) { playing = value; sync(); },
    highlight(index) { focus = index; if (!playing) render(); },
    dispose() {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      view.disconnect();
      events.abort();
      const resources = new Set<THREE.BufferGeometry | THREE.Material>();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.LineSegments) {
          if (object instanceof THREE.InstancedMesh) object.dispose();
          resources.add(object.geometry);
          resources.add(object.material);
        }
      });
      resources.forEach(resource => resource.dispose());
      renderer.dispose();
      labels.forEach(label => { label.style.removeProperty("transform"); label.removeAttribute("data-active"); });
    },
  };
}
