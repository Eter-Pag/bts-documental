import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

/**
 * Acento 3D ligero con @remotion/three: un anillo morado que gira
 * con una esfera dorada en órbita. Geometría simple para no disparar
 * el tiempo de render; se usa unos segundos en el gancho y en splashes.
 */
export const ThreeAccent: React.FC<{ size?: number }> = ({ size = 520 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <ThreeCanvas
      width={size}
      height={size}
      style={{ width: size, height: size }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} />
      <pointLight position={[-5, -3, 4]} intensity={2} color="#c084fc" />
      <mesh rotation={[t * 0.7, t * 1.1, 0]}>
        <torusGeometry args={[1.55, 0.42, 24, 64]} />
        <meshStandardMaterial color="#7c3aed" metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh
        position={[Math.cos(t * 1.6) * 2.3, Math.sin(t * 1.6) * 1.1, 0.4]}
      >
        <sphereGeometry args={[0.34, 24, 24]} />
        <meshStandardMaterial color="#facc15" metalness={0.7} roughness={0.2} />
      </mesh>
    </ThreeCanvas>
  );
};
