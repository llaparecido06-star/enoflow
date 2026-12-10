import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import QRCode from "qrcode";

/** Rotação da garrafa em cada parada da página (elementos com data-bottle-step). */
const TURNS = [-0.22, Math.PI, 2 * Math.PI - 0.45, 2 * Math.PI + 0.35, 3 * Math.PI, 4 * Math.PI];

const PAPER = "#f4efe6";
const WINE = "#4a0713";
const GOLD = "#b8863b";

function labelTexture(draw: (c: CanvasRenderingContext2D, width: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1100;
  const c = canvas.getContext("2d")!;
  c.fillStyle = PAPER;
  c.fillRect(0, 0, canvas.width, canvas.height);
  c.strokeStyle = GOLD;
  c.lineWidth = 8;
  c.strokeRect(36, 36, canvas.width - 72, canvas.height - 72);
  c.textAlign = "center";
  draw(c, canvas.width);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const frontLabel = () =>
  labelTexture((c, w) => {
    c.fillStyle = WINE;
    c.font = "600 156px 'Bodoni Moda', Georgia, serif";
    c.fillText("EnoFlow", w / 2, 500);
    c.fillStyle = GOLD;
    c.fillRect(w / 2 - 130, 580, 260, 6);
    c.fillStyle = WINE;
    c.font = "italic 400 58px 'Bodoni Moda', Georgia, serif";
    c.fillText("safra de visitantes", w / 2, 710);
    c.font = "400 46px Inter, sans-serif";
    c.fillText(String(new Date().getFullYear()), w / 2, 930);
  });

async function backLabel() {
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, "https://enoflow.com.br", { width: 640, margin: 0, color: { dark: WINE, light: PAPER } });
  return labelTexture((c, w) => {
    c.drawImage(qr, (w - 640) / 2, 170, 640, 640);
    c.fillStyle = WINE;
    c.font = "600 76px 'Bodoni Moda', Georgia, serif";
    c.fillText("Aponte a câmera", w / 2, 950);
  });
}

function bottleMesh() {
  const profile = [
    [0, 0.12], [0.55, 0], [0.96, 0], [1, 0.12], [1, 4.55], [0.97, 4.85], [0.86, 5.15],
    [0.62, 5.45], [0.42, 5.75], [0.36, 6.05], [0.35, 7.3], [0.4, 7.36], [0.4, 7.52], [0, 7.52],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#14070a", roughness: 0.07, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.5,
  });
  return new THREE.Mesh(new THREE.LatheGeometry(profile, 96), glass);
}

function band(radius: number, height: number, y: number, material: THREE.Material) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 64), material);
  mesh.position.y = y;
  return mesh;
}

function label(map: THREE.Texture, center: number, arc: number) {
  const geometry = new THREE.CylinderGeometry(1.008, 1.008, 2.5, 64, 1, true, center - arc / 2, arc);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map, roughness: 0.85 }));
  mesh.position.y = 2.35;
  return mesh;
}

export default function Bottle3D() {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = environment;

    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    camera.position.set(0, 0, 19);

    const key = new THREE.DirectionalLight("#ffe2b8", 1.8);
    key.position.set(-6, 5, 6);
    const rim = new THREE.DirectionalLight("#d99a4e", 3);
    rim.position.set(7, 3, -4);
    scene.add(key, rim);

    const bottle = new THREE.Group();
    const body = new THREE.Group();
    const capsule = new THREE.MeshStandardMaterial({ color: "#6a0c1f", roughness: 0.35, metalness: 0.6 });
    const gold = new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.3, metalness: 0.9 });
    body.add(bottleMesh(), band(0.415, 1.35, 6.88, capsule), band(0.425, 0.07, 6.2, gold));
    body.position.y = -3.75;
    bottle.add(body);
    bottle.rotation.y = TURNS[0];
    scene.add(bottle);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => renderer.render(scene, camera);

    let disposed = false;
    // As fontes precisam estar carregadas antes de desenhar o texto dos rótulos.
    document.fonts
      .load("600 100px 'Bodoni Moda'")
      .catch(() => [])
      .then(backLabel)
      .then((back) => {
        if (disposed) return;
        body.add(label(frontLabel(), 0, 2.3), label(back, Math.PI, 2.1));
        draw();
      });

    const targetTurn = () => {
      const steps = document.querySelectorAll<HTMLElement>("[data-bottle-step]");
      if (!steps.length) return TURNS[0];
      const eye = window.innerHeight * (window.innerWidth >= 768 ? 0.5 : 0.72);
      const centers = Array.from(steps, (s) => {
        const r = s.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      let i = 0;
      while (i < centers.length - 1 && centers[i + 1] <= eye) i++;
      const next = Math.min(i + 1, centers.length - 1);
      const t = next === i ? 0 : THREE.MathUtils.clamp((eye - centers[i]) / (centers[next] - centers[i]), 0, 1);
      return THREE.MathUtils.lerp(TURNS[Math.min(i, TURNS.length - 1)], TURNS[Math.min(next, TURNS.length - 1)], t);
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);

    const clock = new THREE.Clock();
    const frame = () => {
      const time = clock.getElapsedTime();
      bottle.rotation.y += (targetTurn() - bottle.rotation.y) * 0.08;
      bottle.rotation.z = Math.sin(time * 0.5) * 0.015;
      bottle.position.y = Math.sin(time * 0.8) * 0.08;
      draw();
    };

    // Só anima enquanto a garrafa está na tela e se o usuário não pediu menos movimento.
    const visibility = new IntersectionObserver(([entry]) => {
      renderer.setAnimationLoop(!still && entry.isIntersecting ? frame : null);
    });
    visibility.observe(el);

    return () => {
      disposed = true;
      visibility.disconnect();
      observer.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          const material = o.material as THREE.MeshStandardMaterial;
          material.map?.dispose();
          material.dispose();
        }
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={host}
      role="img"
      aria-label="Garrafa de vinho em 3D com um QR code no contrarrótulo"
      className="h-full w-full"
    >
      {failed && <p className="grid h-full place-items-center font-display text-3xl">EnoFlow</p>}
    </div>
  );
}
