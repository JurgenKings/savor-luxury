import { useRef, useState, useEffect } from "react";

let webGLSupported: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (webGLSupported !== null) return webGLSupported;
  try {
    const canvas = document.createElement("canvas");
    const ctx =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    webGLSupported = !!ctx;
  } catch {
    webGLSupported = false;
  }
  return webGLSupported;
}

function GoldGradientFallback() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 75% 50%, rgba(212,175,55,0.18) 0%, rgba(212,175,55,0.06) 50%, transparent 80%)",
        }}
      />
      <svg
        viewBox="0 0 400 400"
        className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[300px] md:w-[400px] opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#f0d060" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#b8911a" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <g transform="translate(200,200)" className="animate-spin" style={{ animationDuration: "20s" }}>
          <circle r="120" fill="none" stroke="url(#goldGrad)" strokeWidth="1.5" strokeDasharray="8 4" opacity="0.6" />
          <circle r="90" fill="none" stroke="url(#goldGrad)" strokeWidth="1" strokeDasharray="4 8" opacity="0.4" />
          <circle r="60" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.3" />
          <path
            d="M0,-80 L18,-25 L76,-25 L30,10 L48,65 L0,30 L-48,65 L-30,10 L-76,-25 L-18,-25 Z"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </g>
        <g transform="translate(200,200) rotate(22)" style={{ animation: "spin 30s linear infinite reverse" }}>
          <circle r="150" fill="none" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="2 12" opacity="0.25" />
        </g>
      </svg>
    </div>
  );
}

function ThreeScene() {
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    async function init() {
      try {
        const THREE = await import("three");
        const { Canvas } = await import("@react-three/fiber");
        const ReactDOM = await import("react-dom/client");
        const { Float, Environment, MeshDistortMaterial } = await import("@react-three/drei");
        const { useFrame } = await import("@react-three/fiber");
        const React = await import("react");

        function FloatingObject() {
          const meshRef = React.useRef<InstanceType<typeof THREE.Mesh>>(null);
          useFrame((state) => {
            if (meshRef.current) {
              meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
              meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
            }
          });
          return React.createElement(
            Float,
            { speed: 2, rotationIntensity: 1, floatIntensity: 2 },
            React.createElement(
              "mesh",
              { ref: meshRef, scale: 1.5 },
              React.createElement("torusKnotGeometry", { args: [1, 0.3, 128, 64] }),
              React.createElement(MeshDistortMaterial, {
                color: "#D4AF37",
                metalness: 0.9,
                roughness: 0.1,
                distort: 0.2,
                speed: 1.5,
                clearcoat: 1,
                clearcoatRoughness: 0.1,
              })
            )
          );
        }

        if (!containerRef.current) return;

        const div = document.createElement("div");
        div.style.cssText = "position:absolute;inset:0;";
        containerRef.current.appendChild(div);

        const root = ReactDOM.createRoot(div);
        root.render(
          React.createElement(
            Canvas,
            { camera: { position: [0, 0, 6], fov: 45 } },
            React.createElement(Environment, { preset: "city" }),
            React.createElement("ambientLight", { intensity: 0.2 }),
            React.createElement("directionalLight", { position: [10, 10, 5], intensity: 1.5, color: "#ffffff" }),
            React.createElement("pointLight", { position: [-10, -10, -5], intensity: 0.5, color: "#D4AF37" }),
            React.createElement(FloatingObject)
          )
        );

        setLoaded(true);
        cleanup = () => {
          root.unmount();
          div.remove();
        };
      } catch {
        // silently fail
      }
    }

    init();
    return () => cleanup?.();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ opacity: loaded ? 0.5 : 0, transition: "opacity 1s ease" }}
    />
  );
}

export function Scene3D() {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    setHasWebGL(checkWebGLSupport());
  }, []);

  if (hasWebGL === null) return null;
  if (!hasWebGL) return <GoldGradientFallback />;
  return <ThreeScene />;
}
