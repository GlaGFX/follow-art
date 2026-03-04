"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { NexusCard3D } from "./NexusCard3D";
import * as THREE from "three";

const MEMBERS = [
  { name: "Alberto Balocca", role: "Artist" },
  { name: "Thomas Oosterhof", role: "Curator" },
  { name: "Isabela Galeano", role: "Curator" },
  { name: "Teona Toderel", role: "Artist" },
  { name: "Erin J Coholan", role: "Artist" },
  { name: "Farouk Alao", role: "Artist" },
];

export function CardCarousel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={groupRef}>
      {MEMBERS.map((member, i) => {
        const angle = (i / MEMBERS.length) * Math.PI * 2;
        const radius = 4;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const rotY = -angle + Math.PI / 2;

        return (
          <NexusCard3D
            key={member.name}
            position={[x, 0, z]}
            rotation={[0.1, rotY, 0]}
            name={member.name}
            role={member.role}
          />
        );
      })}
    </group>
  );
}
