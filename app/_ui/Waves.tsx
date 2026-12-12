"use client";
// A waving sea of light, Dexalot-style: thousands of nodes and flowing contour lines rolling toward you.
// Move the cursor and the surface swells under it, click and a ring ripples out across the water.
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type P = React.MutableRefObject<{ x: number; y: number; inside: boolean; clicked: number }>;

const W = 30; // world width
const D = 22; // world depth

const NOISE = /* glsl */ `
  uniform float uTime; uniform vec3 uMouse; uniform float uMouseOn; uniform vec3 uClick; uniform float uClickT; uniform float uScroll;
  varying float vH; varying float vFade; varying float vBoost;
  float height(vec3 p, float t) {
    float h = sin(p.x * 0.42 + t * 0.9) * 0.55;
    h += sin(p.z * 0.55 - t * 1.1 + p.x * 0.18) * 0.6;
    h += sin((p.x + p.z) * 0.9 + t * 1.6) * 0.22;
    h += sin(p.x * 1.3 - p.z * 0.7 + t * 0.7) * 0.12;
    return h;
  }
  vec3 wave(vec3 p) {
    float t = uTime;
    float h = height(p, t);
    float m = smoothstep(3.2, 0.0, distance(p.xz, uMouse.xz)) * uMouseOn;
    float cd = distance(p.xz, uClick.xz);
    float ring = exp(-pow((cd - uClickT * 7.0) * 0.9, 2.0)) * step(uClickT, 3.2) * (1.0 - uClickT / 3.2);
    h += m * 1.5 + ring * 1.9;
    vBoost = m + ring;
    vH = h;
    vFade = smoothstep(${(D / 2).toFixed(1)}, ${(D / 2 - 7).toFixed(1)}, abs(p.z + 3.0 - 0.0)) * smoothstep(${(W / 2).toFixed(1)}, ${(W / 2 - 4).toFixed(1)}, abs(p.x));
    return vec3(p.x, h * 1.3, p.z);
  }
`;

function makeMaterials(isMobile: boolean) {
  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3(99, 0, 99) },
    uMouseOn: { value: 0 },
    uClick: { value: new THREE.Vector3(99, 0, 99) },
    uClickT: { value: 9 },
    uScroll: { value: 0 },
    uPx: { value: 1 },
  };
  const colorGlsl = /* glsl */ `
    vec3 tint(float h, float boost) {
      vec3 lime = vec3(0.64, 0.90, 0.21);
      vec3 cyan = vec3(0.13, 0.83, 0.93);
      vec3 c = mix(cyan, lime, smoothstep(-1.2, 1.4, h));
      return mix(c, vec3(1.0), clamp(boost, 0.0, 1.0) * 0.55);
    }`;
  const points = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `${NOISE}
      uniform float uPx;
      void main() {
        vec3 p = wave(position);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = ${isMobile ? "2.4" : "2.0"} * uPx * (1.0 + vBoost * 1.6) * (14.0 / -mv.z) * 1.6;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `${colorGlsl}
      varying float vH; varying float vFade; varying float vBoost;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        float a = smoothstep(0.5, 0.1, r) * vFade * (0.5 + smoothstep(-0.5, 1.4, vH) * 0.8 + vBoost);
        gl_FragColor = vec4(tint(vH, vBoost), a);
      }`,
  });
  const lines = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `${NOISE}
      void main() {
        vec3 p = wave(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `${colorGlsl}
      varying float vH; varying float vFade; varying float vBoost;
      void main() { gl_FragColor = vec4(tint(vH, vBoost), vFade * (0.1 + smoothstep(-0.6, 1.5, vH) * 0.35 + vBoost * 0.6)); }`,
  });
  return { points, lines, uniforms };
}

function Sea({ pointer, mobile }: { pointer: P; mobile: boolean }) {
  const { camera, gl } = useThree();
  const cols = mobile ? 90 : 180;
  const rows = mobile ? 40 : 70;
  const geo = useMemo(() => {
    const pos: number[] = [];
    const lp: number[] = [];
    for (let r = 0; r < rows; r++) {
      const z = -D / 2 + (r / (rows - 1)) * D - 3;
      for (let c = 0; c < cols; c++) {
        const x = -W / 2 + (c / (cols - 1)) * W;
        pos.push(x, 0, z);
        if (c < cols - 1 && r % 2 === 0) lp.push(x, 0, z, -W / 2 + ((c + 1) / (cols - 1)) * W, 0, z);
      }
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
    return { pg, lg };
  }, [cols, rows]);
  const mats = useMemo(() => makeMaterials(mobile), [mobile]);
  const ray = useMemo(() => new THREE.Raycaster(), []);
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const seen = useRef(0);
  const perf = useRef({ t: 0, n: 0, low: false });

  useFrame((s, dt) => {
    const u = mats.uniforms;
    // adaptive quality: if frames are slow for ~1.5s, drop to 1x pixel ratio and fewer lit points
    const pf = perf.current;
    if (!pf.low) {
      pf.t += dt; pf.n++;
      if (pf.n >= 90) {
        if (pf.t / pf.n > 0.026) { gl.setPixelRatio(1); u.uPx.value = 1; pf.low = true; }
        pf.t = 0; pf.n = 0;
      }
    }
    u.uTime.value = s.clock.elapsedTime;
    u.uPx.value = gl.getPixelRatio();
    let on = 0;
    if (pointer.current.inside) {
      ray.setFromCamera(new THREE.Vector2(pointer.current.x, -pointer.current.y), camera);
      if (ray.ray.intersectPlane(plane, hit)) {
        u.uMouse.value.lerp(hit, 0.25);
        on = 1;
      }
    }
    u.uMouseOn.value = THREE.MathUtils.lerp(u.uMouseOn.value, on, 0.1);
    if (pointer.current.clicked !== seen.current) {
      seen.current = pointer.current.clicked;
      u.uClick.value.copy(u.uMouse.value);
      u.uClickT.value = 0;
    }
    if (u.uClickT.value < 6) u.uClickT.value += dt;
    // gentle camera drift toward the pointer
    
    camera.lookAt(0, 2.5, -4);
  });

  return (
    <group>
      <lineSegments geometry={geo.lg} material={mats.lines} frustumCulled={false} />
      <points geometry={geo.pg} material={mats.points} frustumCulled={false} />
    </group>
  );
}

export default function Waves() {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0, inside: false, clicked: 0 });
  const [visible, setVisible] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    setMobile(window.innerWidth < 760);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    return () => {
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="waves" aria-hidden="true">
      <Canvas dpr={[1, 1.25]} frameloop={visible ? "always" : "never"} camera={{ position: [0, 4.2, 10], fov: 46 }} gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}>
        <Sea pointer={pointer} mobile={mobile} />
      </Canvas>
    </div>
  );
}
