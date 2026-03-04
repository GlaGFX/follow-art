"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Text } from "@react-three/drei";
import * as THREE from "three";

interface NexusCard3DProps {
  position: [number, number, number];
  rotation: [number, number, number];
  name: string;
  role: string;
  color?: string;
}

export function NexusCard3D({ position, rotation, name, role, color = "#1a1a1a" }: NexusCard3DProps) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.001;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation}>
      <RoundedBox args={[2, 3.2, 0.05]} radius={0.1} smoothness={4}>
        <meshStandardMaterial color={color} />
      </RoundedBox>
      <Text
        position={[0, -0.8, 0.03]}
        fontSize={0.18}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
      <Text
        position={[0, -1.1, 0.03]}
        fontSize={0.12}
        color="#999999"
        anchorX="center"
        anchorY="middle"
      >
        {role}
      </Text>
    </group>
  );
}
