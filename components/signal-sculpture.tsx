"use client";

import { useEffect, useRef, useState } from "react";
import { Cross } from "./ui";

const vertexSource = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat3 uRotation;
uniform mat4 uProjection;
varying vec3 vPosition;
varying vec3 vNormal;
void main() {
  vec3 position = uRotation * aPosition;
  vPosition = position;
  vNormal = uRotation * aNormal;
  gl_Position = uProjection * vec4(position + vec3(0.0, 0.0, -6.7), 1.0);
}`;

const fragmentSource = `
precision mediump float;
varying vec3 vPosition;
varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vec3(0.0, 0.0, 6.7) - vPosition);
  vec3 r = reflect(-v, n);
  vec3 light = normalize(vec3(-0.7, 1.0, 1.3));
  float diffuse = max(dot(n, light), 0.0);
  float specular = pow(max(dot(reflect(-light, n), v), 0.0), 42.0);
  float band = pow(max(0.0, 1.0 - abs(r.y * 0.82 + r.x * 0.27 - 0.25)), 13.0);
  float band2 = pow(max(0.0, 1.0 - abs(r.y - 0.76)), 26.0);
  float strip = pow(max(0.0, 1.0 - abs(r.x + r.y * 0.33 + 0.52)), 28.0);
  float fresnel = pow(1.0 - max(dot(n, v), 0.0), 3.0);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  vec3 base = mix(vec3(0.12, 0.025, 0.012), vec3(0.92, 0.19, 0.045), 0.25 + 0.75 * diffuse);
  vec3 color = base * (0.29 + diffuse * 0.65);
  color += vec3(1.0, 0.32, 0.075) * band * 0.87;
  color += vec3(1.0, 0.85, 0.65) * band2 * 0.95;
  color += vec3(1.0, 0.52, 0.23) * strip * 0.75;
  color += vec3(1.0, 0.78, 0.57) * specular * 0.9;
  color += vec3(1.0, 0.19, 0.045) * fresnel * 0.6;
  color += (grain - 0.5) * 0.025;
  gl_FragColor = vec4(pow(max(color, 0.0), vec3(0.83)), 1.0);
}`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function point(t: number) {
  const radius = 1.22 + 0.48 * Math.cos(3 * t);
  return [
    radius * Math.cos(2 * t),
    radius * Math.sin(2 * t),
    0.72 * Math.sin(3 * t),
  ];
}

function normalize(v: number[]) {
  const length = Math.hypot(...v) || 1;
  return v.map((n) => n / length);
}
function cross(a: number[], b: number[]) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function createGeometry() {
  const segments = 300,
    sides = 24,
    tube = 0.29;
  const vertices: number[] = [],
    indices: number[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const p = point(t),
      next = point(t + 0.001),
      previous = point(t - 0.001);
    const tangent = normalize(next.map((n, j) => n - previous[j]));
    const normal = normalize(cross(tangent, [0, 0, 1]));
    const binormal = normalize(cross(tangent, normal));
    for (let j = 0; j <= sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const n = normal.map(
        (v, k) => v * Math.cos(a) + binormal[k] * Math.sin(a),
      );
      vertices.push(...p.map((v, k) => v + n[k] * tube), ...n);
      if (i < segments && j < sides) {
        const current = i * (sides + 1) + j,
          nextRow = current + sides + 1;
        indices.push(
          current,
          nextRow,
          current + 1,
          current + 1,
          nextRow,
          nextRow + 1,
        );
      }
    }
  }
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint16Array(indices),
  };
}

function rotation(x: number, y: number, z: number) {
  const cx = Math.cos(x),
    sx = Math.sin(x),
    cy = Math.cos(y),
    sy = Math.sin(y),
    cz = Math.cos(z),
    sz = Math.sin(z);
  return new Float32Array([
    cy * cz,
    cx * sz + sx * sy * cz,
    sx * sz - cx * sy * cz,
    -cy * sz,
    cx * cz - sx * sy * sz,
    sx * cz + cx * sy * sz,
    sy,
    -sx * cy,
    cx * cy,
  ]);
}

function perspective(aspect: number) {
  const f = 1 / Math.tan(0.36),
    near = 0.1,
    far = 30;
  return new Float32Array([
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) / (near - far),
    -1,
    0,
    0,
    (2 * far * near) / (near - far),
    0,
  ]);
}

export function SignalSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current,
      container = containerRef.current;
    if (!canvas || !container) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    pausedRef.current = media.matches;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
      premultipliedAlpha: false,
    });
    if (!gl) return;
    const vertex = createShader(gl, gl.VERTEX_SHADER, vertexSource),
      fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const geometry = createGeometry();
    const buffer = gl.createBuffer(),
      index = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, geometry.vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, index);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geometry.indices, gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPosition"),
      normal = gl.getAttribLocation(program, "aNormal");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(normal);
    gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, 24, 12);
    const rotationUniform = gl.getUniformLocation(program, "uRotation"),
      projectionUniform = gl.getUniformLocation(program, "uProjection");
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    let frame = 0,
      inView = true,
      width = 0,
      height = 0,
      time = 0,
      last = 0,
      lastRender = 0;
    let pointerX = 0,
      pointerY = 0,
      currentX = 0,
      currentY = 0;
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = Math.round(rect.width * dpr);
      height = Math.round(rect.height * dpr);
      if (!width || !height) return;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      gl.uniformMatrix4fv(
        projectionUniform,
        false,
        perspective(width / height),
      );
      draw(0);
    };
    const draw = (now: number) => {
      if (!width || !height) return;
      if (last && !pausedRef.current)
        time += Math.min((now - last) / 1000, 0.05);
      last = now;
      currentX += (pointerX - currentX) * 0.045;
      currentY += (pointerY - currentY) * 0.045;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(
        rotationUniform,
        false,
        rotation(
          0.58 + currentY * 0.16 + Math.sin(time * 0.22) * 0.08,
          -0.28 + currentX * 0.25 + time * 0.085,
          -0.38 + Math.sin(time * 0.18) * 0.08,
        ),
      );
      gl.drawElements(
        gl.TRIANGLES,
        geometry.indices.length,
        gl.UNSIGNED_SHORT,
        0,
      );
    };
    const loop = (now: number) => {
      frame = 0;
      if (!inView || document.hidden) return;
      if (coarsePointer && now - lastRender < 32) {
        frame = requestAnimationFrame(loop);
        return;
      }
      lastRender = now;
      draw(now);
      if (!pausedRef.current) frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!frame && inView && !document.hidden && !pausedRef.current)
        frame = requestAnimationFrame(loop);
    };
    const pointer = (event: PointerEvent) => {
      if (media.matches || event.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      if (pausedRef.current) {
        draw(performance.now());
      }
    };
    const reset = () => {
      pointerX = 0;
      pointerY = 0;
    };
    const visibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else start();
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      setReady(false);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.01 },
    );
    const resizeObserver = new ResizeObserver(resize);
    const motionChange = () => {
      setReduced(media.matches);
      if (media.matches) {
        pausedRef.current = true;
        setPaused(true);
        cancelAnimationFrame(frame);
        frame = 0;
        draw(performance.now());
      } else {
        pausedRef.current = false;
        setPaused(false);
        start();
      }
    };
    resizeObserver.observe(container);
    observer.observe(container);
    resize();
    setReady(true);
    start();
    container.addEventListener("pointermove", pointer, { passive: true });
    container.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", visibility);
    media.addEventListener("change", motionChange);
    window.addEventListener("signal-resume", start);
    canvas.addEventListener("webglcontextlost", contextLost);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      observer.disconnect();
      container.removeEventListener("pointermove", pointer);
      container.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", visibility);
      media.removeEventListener("change", motionChange);
      window.removeEventListener("signal-resume", start);
      canvas.removeEventListener("webglcontextlost", contextLost);
      gl.deleteBuffer(buffer);
      gl.deleteBuffer(index);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`signal-sculpture${ready ? " is-ready" : ""}`}
    >
      <div className="signal-halo" aria-hidden="true" />
      <svg
        className="signal-orbits"
        viewBox="0 0 700 700"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="350"
          cy="350"
          r="266"
          stroke="currentColor"
          strokeDasharray="2 9"
          opacity=".34"
        />
        <ellipse
          cx="350"
          cy="350"
          rx="310"
          ry="139"
          transform="rotate(-32 350 350)"
          stroke="currentColor"
          opacity=".58"
        />
        <ellipse
          cx="350"
          cy="350"
          rx="292"
          ry="205"
          transform="rotate(48 350 350)"
          stroke="currentColor"
          opacity=".22"
        />
        <path
          d="M350 28v28m0 588v28M28 350h28m588 0h28"
          stroke="currentColor"
          opacity=".55"
        />
        <circle cx="601" cy="196" r="4" fill="#ff713e" />
        <circle cx="119" cy="518" r="3" fill="#ff713e" />
      </svg>
      <svg
        className="signal-fallback"
        viewBox="0 0 700 700"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="metal"
            x1="160"
            y1="120"
            x2="510"
            y2="590"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#ffb07a" />
            <stop offset=".18" stopColor="#ff6633" />
            <stop offset=".37" stopColor="#50170b" />
            <stop offset=".52" stopColor="#ff8246" />
            <stop offset=".68" stopColor="#a82b0b" />
            <stop offset=".84" stopColor="#ff9a56" />
            <stop offset="1" stopColor="#3d130b" />
          </linearGradient>
        </defs>
        <g transform="translate(350 350) rotate(-28)">
          <ellipse
            rx="160"
            ry="215"
            transform="rotate(-32)"
            stroke="url(#metal)"
            strokeWidth="65"
          />
          <ellipse
            rx="160"
            ry="215"
            transform="rotate(32)"
            stroke="url(#metal)"
            strokeWidth="65"
          />
          <ellipse
            rx="160"
            ry="215"
            transform="rotate(90)"
            stroke="url(#metal)"
            strokeWidth="65"
          />
        </g>
      </svg>
      <canvas ref={canvasRef} className="signal-canvas" aria-hidden="true" />
      <div className="signal-coordinate signal-coordinate--top">
        <Cross />
        <span>FIG. 01 / SIGNAL FIELD</span>
      </div>
      <div className="signal-coordinate signal-coordinate--bottom">
        <span>22.3039° N / 70.8022° E</span>
        <span className="signal-live">
          <i /> LIVE SYSTEM
        </span>
      </div>
      <button
        type="button"
        className="signal-toggle"
        aria-label={
          !ready
            ? "Signal motion unavailable"
            : reduced
              ? "Signal motion paused for reduced motion"
              : paused
                ? "Resume signal motion"
                : "Pause signal motion"
        }
        aria-pressed={paused || reduced}
        disabled={reduced || !ready}
        onClick={() => {
          const next = !paused;
          pausedRef.current = next;
          setPaused(next);
          if (!next) window.dispatchEvent(new Event("signal-resume"));
        }}
      >
        <span>{!ready ? "•" : paused || reduced ? "▶" : "Ⅱ"}</span>
        <span>
          {!ready
            ? "STATIC SIGNAL"
            : reduced
              ? "REDUCED MOTION"
              : paused
                ? "RESUME MOTION"
                : "PAUSE MOTION"}
        </span>
      </button>
    </div>
  );
}
