import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, Environment, MeshReflectorMaterial } from '@react-three/drei';
import './GlobalFish.css';

gsap.registerPlugin(ScrollTrigger);

// The actual 3D model component
function KoiFishModel() {
  const fishRef = useRef();
  const groupRef = useRef();
  
  // Load the GLTF including animations
  const { scene, animations } = useGLTF('/koi_fish.glb');
  const { actions, names } = useAnimations(animations, groupRef);

  useEffect(() => {
    // Play the first animation (swim cycle)
    if (names.length > 0 && actions[names[0]]) {
      const action = actions[names[0]];
      action.play();
      action.setEffectiveTimeScale(1.5); // speed up tail swish a bit for realism
    }
  }, [actions, names]);

  useEffect(() => {
    if (!groupRef.current) return;

    // We assume the native model faces forward (towards Z)
    // To see the profile (side) facing right, we rotate Y by Math.PI / 2
    // To see the profile facing left, we rotate Y by -Math.PI / 2

    // INITIAL HERO POSITION: Coming out of the water
    gsap.set(groupRef.current.position, { x: -3, y: -2, z: 2 }); // start low
    gsap.set(groupRef.current.rotation, { x: -0.5, y: Math.PI / 2, z: 0.2 }); // pointing up and right

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".app-container",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      }
    });

    // 1. Arc up out of the water, then dive back down towards right
    tl.to(groupRef.current.position, {
      x: 0,
      y: 2, // jump up
      z: 0,
      ease: "power1.out",
      duration: 0.3
    }, 0)
    .to(groupRef.current.rotation, {
      x: 0, // level out
      z: -0.2,
      ease: "power1.inOut",
      duration: 0.3
    }, 0)
    // dive down to right
    .to(groupRef.current.position, {
      x: 4,
      y: -1, // deep dive
      ease: "power2.inOut",
      duration: 0.4
    }, 0.3)
    .to(groupRef.current.rotation, {
      x: 0.5, // pointing down
      z: -0.5, // banking
      ease: "power1.inOut",
      duration: 0.4
    }, 0.3)

    // 2. Turn around underwater to head left
    .to(groupRef.current.position, {
      x: 5,
      y: -1.5,
      z: 3, 
      ease: "sine.inOut",
      duration: 0.3
    }, 0.7)
    .to(groupRef.current.rotation, {
      y: -Math.PI / 2, // pure left profile
      x: 0, // level
      z: 0.2, // bank left
      ease: "power2.inOut",
      duration: 0.3
    }, 0.7)

    // 3. Swim across to the left, cresting slightly
    .to(groupRef.current.position, {
      x: -3,
      y: 0, 
      z: 1,
      ease: "sine.inOut",
      duration: 0.5
    }, 1.0)
    .to(groupRef.current.rotation, {
      x: -0.2, // cresting up
      ease: "sine.inOut",
      duration: 0.5
    }, 1.0)

    // 4. Final deep dive into the abyss
    .to(groupRef.current.position, {
      x: 0,
      y: -6,
      z: -2,
      ease: "power3.in",
      duration: 0.5
    }, 1.5)
    .to(groupRef.current.rotation, {
      y: -Math.PI / 4, // angle slightly towards camera while diving
      x: 1.2, // pointing almost straight down
      z: 0,
      ease: "power2.in",
      duration: 0.5
    }, 1.5);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Continuous organic buoyancy
  useFrame((state) => {
    if (fishRef.current) {
      fishRef.current.position.y = Math.sin(state.clock.elapsedTime * 2.5) * 0.15;
      fishRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <group ref={fishRef}>
        <primitive object={scene} scale={0.55} />
      </group>
    </group>
  );
}

useGLTF.preload('/koi_fish.glb');

const GlobalFish = () => {
  return (
    <div className="fish-container">
      <Canvas 
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />
        {/* Adds realistic water-like environmental reflections */}
        <Environment preset="city" /> 

        {/* Invisible plane that only catches reflections representing the water surface */}
        <mesh position={[0, -1.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[50, 50]} />
          <MeshReflectorMaterial
            blur={[300, 100]}
            resolution={1024}
            mixBlur={1}
            mixStrength={40} 
            roughness={1}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#ffdbea" 
            transparent={true}
            opacity={0.4} 
            metalness={0.5}
          />
        </mesh>
        
        <KoiFishModel />
      </Canvas>
    </div>
  );
};

export default GlobalFish;
