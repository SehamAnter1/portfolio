import React, { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useDarkMode } from "../Context/useDarkMode";

const PARTICLE_COUNT = 40;
const CONNECTION_DISTANCE = 13;

function Particles() {
  const {darkMode}= useDarkMode();
  const pointsRef = useRef();
  const linesRef = useRef();
  const { mouse, size } = useThree();

  // Positions of particles
  const [positions] = useState(() => {
    const pos = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos.push(
        (Math.random() - 0.5) * size.width / 20,
        (Math.random() - 0.5) * size.height / 20,
        0
      );
    }
    return new Float32Array(pos);
  });

  // Velocities for movement
  const velocities = useRef(
    new Array(PARTICLE_COUNT).fill().map(() => ({
      x: (Math.random() - 0.5) * 0.05,
      y: (Math.random() - 0.5) * 0.05,
    }))
  );

  useFrame(() => {
    // Move particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] += velocities.current[i].x;
      positions[i * 3 + 1] += velocities.current[i].y;

      // Bounce off bounds
      if (positions[i * 3] > size.width / 20 || positions[i * 3] < -size.width / 20)
        velocities.current[i].x *= -1;
      if (positions[i * 3 + 1] > size.height / 20 || positions[i * 3 + 1] < -size.height / 20)
        velocities.current[i].y *= -1;
    }

    // Update particle positions buffer
    pointsRef.current.geometry.attributes.position.array = positions;
    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Build lines between close particles + mouse
    const linePositions = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DISTANCE) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
        }
      }

      // Connect to mouse
      if (mouse) {
        const mx = (mouse.x * size.width) / 40;
        const my = (mouse.y * size.height) / 40;
        const dxm = positions[i * 3] - mx;
        const dym = positions[i * 3 + 1] - my;
        const distMouse = Math.sqrt(dxm * dxm + dym * dym);
        if (distMouse < CONNECTION_DISTANCE) {
          linePositions.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            mx, my, 0
          );
        }
      }
    }

    const linePositionsArray = new Float32Array(linePositions);

    // Update lines buffer
    linesRef.current.geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositionsArray, 3)
    );
    linesRef.current.geometry.setDrawRange(0, linePositions.length / 3);
    linesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={positions}
            count={PARTICLE_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="var(--foreground)" size={3} />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color="var(--foreground)" transparent opacity={darkMode?0.15:1} />
      </lineSegments>
    </>
  );
}

export default function InteractiveParticles() {
  return (
    <Canvas
      orthographic
      camera={{ zoom: 15, position: [0, 0, 70] }}
      style={{ position:'fixed' ,height: "100vh", zIndex:999}}
    >
      <Particles />
    </Canvas>
  );
}
