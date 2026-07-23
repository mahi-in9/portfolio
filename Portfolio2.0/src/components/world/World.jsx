import React, { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Sky,
  Stars,
  ContactShadows,
  Environment,
  useGLTF,
  Float,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';
import { WORLD_LENGTH, lerp, clamp } from '../../config/world';

// ─────────────────────────────────────────────────────────────────────────────
//  CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
const ROAD_LEN  = WORLD_LENGTH + 120;
const SUN_START = new THREE.Vector3(1, 0.45, 0.3);   // morning — high-ish, warm
const SUN_MID   = new THREE.Vector3(1, 0.06,  0.3);  // golden hour — near horizon
const SUN_END   = new THREE.Vector3(1, -0.02, 0.3);  // after sunset — just below

// ─────────────────────────────────────────────────────────────────────────────
//  REALISTIC SKY — uses drei's Sky (Preetham atmospheric scattering model)
//  Progress 0 → 0.5 = full day
//  Progress 0.5 → 0.8 = golden hour / sunset
//  Progress 0.8 → 1.0 = after sunset (stars appear)
// ─────────────────────────────────────────────────────────────────────────────
function RealisticSky({ progress }) {
  const t = clamp(progress * 1.5, 0, 1);               // faster sky change

  // Sun position: lerp from day → golden-hour → below horizon
  const sunPos = useMemo(() => new THREE.Vector3(), []);
  sunPos.lerpVectors(SUN_START, SUN_MID,  clamp(t * 2, 0, 1));
  if (t > 0.5) sunPos.lerpVectors(SUN_MID, SUN_END, (t - 0.5) * 2);

  const turbidity     = lerp(3,   18, t);   // haze increases at sunset
  const rayleigh      = lerp(0.3, 3,  t);   // sky blueness → redness
  const mieCoef       = lerp(0.002, 0.01, t);
  const mieDir        = 0.82;

  const showStars = progress > 0.75;

  return (
    <>
      <Sky
        distance={450000}
        sunPosition={sunPos}
        turbidity={turbidity}
        rayleigh={rayleigh}
        mieCoefficient={mieCoef}
        mieDirectionalG={mieDir}
        inclination={0.5}
        azimuth={0.25}
      />
      {showStars && (
        <Stars
          radius={200}
          depth={60}
          count={4000}
          factor={4}
          fade
          speed={0.5}
        />
      )}
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  DYNAMIC LIGHTING — tracks the sun's position and warms/cools over time
// ─────────────────────────────────────────────────────────────────────────────
function DynamicLighting({ progress }) {
  const dirRef = useRef();
  const ambRef = useRef();

  // Pre-create color objects once (avoid allocations per frame)
  const dayDir   = useMemo(() => new THREE.Color('#fff7e6'), []);
  const goldDir  = useMemo(() => new THREE.Color('#ff8c3a'), []);
  const nightDir = useMemo(() => new THREE.Color('#3355aa'), []);
  const dayAmb   = useMemo(() => new THREE.Color('#c8d8f8'), []);
  const nightAmb = useMemo(() => new THREE.Color('#0a0e1a'), []);
  const tmpColor = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    if (!dirRef.current || !ambRef.current) return;

    const t = clamp(progress * 1.5, 0, 1);

    // Directional light: white → orange-gold → dim blue
    if (t < 0.5) {
      tmpColor.lerpColors(dayDir, goldDir, t * 2);
    } else {
      tmpColor.lerpColors(goldDir, nightDir, (t - 0.5) * 2);
    }
    dirRef.current.color.copy(tmpColor);
    dirRef.current.intensity = lerp(3.2, 0.15, t);

    // Sun elevation for directional light position
    const sunY = lerp(80, 4, clamp(t * 2, 0, 1));
    if (t > 0.5) {
      dirRef.current.position.y = lerp(4, -6, (t - 0.5) * 2);
    } else {
      dirRef.current.position.y = sunY;
    }

    // Ambient: bright cool-blue → near-black night
    ambRef.current.color.lerpColors(dayAmb, nightAmb, t);
    ambRef.current.intensity = lerp(1.4, 0.08, t);
  });

  return (
    <>
      <ambientLight ref={ambRef} intensity={1.4} color="#c8d8f8" />
      <directionalLight
        ref={dirRef}
        position={[80, 80, 60]}
        intensity={3.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={400}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={80}
        shadow-camera-bottom={-80}
      />
      {/* Subtle fill light from opposite side */}
      <directionalLight position={[-60, 20, -40]} intensity={0.3} color="#b0c8ff" />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  GROUND — realistic countryside with asphalt road
// ─────────────────────────────────────────────────────────────────────────────
function Ground() {
  // Ground material: dark green grass
  const grassMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#2d5016',
    roughness: 1.0,
    metalness: 0.0,
  }), []);

  // Shoulder material: dry earth
  const shoulderMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#7a6040',
    roughness: 1.0,
    metalness: 0.0,
  }), []);

  // Road asphalt
  const roadMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a1a1c',
    roughness: 0.88,
    metalness: 0.06,
  }), []);

  // White lane marking
  const markMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e8e8e0',
    roughness: 0.8,
    emissive: '#ffffff',
    emissiveIntensity: 0.08,
  }), []);

  const halfLen = ROAD_LEN / 2;

  return (
    <group>
      {/* Wide grass field */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.06, -halfLen]}
        receiveShadow
        material={grassMat}
      >
        <planeGeometry args={[300, ROAD_LEN]} />
      </mesh>

      {/* Dirt shoulders */}
      {[-4.5, 4.5].map((x, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x * 1.4, -1.055, -halfLen]}
          receiveShadow
          material={shoulderMat}
        >
          <planeGeometry args={[3.5, ROAD_LEN]} />
        </mesh>
      ))}

      {/* Road surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.05, -halfLen]}
        receiveShadow
        material={roadMat}
      >
        <planeGeometry args={[7, ROAD_LEN]} />
      </mesh>

      {/* White road edges */}
      {[-3.2, 3.2].map((x, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x, -1.04, -halfLen]}
          material={markMat}
        >
          <planeGeometry args={[0.12, ROAD_LEN]} />
        </mesh>
      ))}

      {/* Dashed center line */}
      {Array.from({ length: 80 }).map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.035, -(i * 8 + 3)]}
          material={markMat}
        >
          <planeGeometry args={[0.14, 4.5]} />
        </mesh>
      ))}
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  TREES — natural-looking trees along the roadside
//  Uses instanced rendering (efficient even with many trees)
// ─────────────────────────────────────────────────────────────────────────────
function RoadsideTrees() {
  const trunkMat  = useMemo(() => new THREE.MeshStandardMaterial({ color: '#3d2010', roughness: 1 }), []);

  // Green shades for variety
  const leafMats = useMemo(() => [
    new THREE.MeshStandardMaterial({ color: '#1e4b12', roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ color: '#255416', roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ color: '#2a6018', roughness: 0.95 }),
    new THREE.MeshStandardMaterial({ color: '#173d0d', roughness: 0.95 }),
  ], []);

  const trees = useMemo(() => {
    const result = [];
    const rng = mulberry32(42); // deterministic RNG so no hydration mismatch
    for (let z = 0; z > -ROAD_LEN; z -= 6) {
      for (const side of [-1, 1]) {
        if (rng() > 0.45) {
          const xBase = side * (5.5 + rng() * 6);
          result.push({
            x: xBase + (rng() - 0.5) * 2,
            z: z + (rng() - 0.5) * 3,
            h: 2.5 + rng() * 3.5,
            r: 0.9 + rng() * 1.4,
            matIdx: Math.floor(rng() * 4),
          });
        }
      }
    }
    return result;
  }, []);

  return (
    <group>
      {trees.map((t, i) => (
        <group key={i} position={[t.x, -1.06, t.z]}>
          {/* Trunk */}
          <mesh position={[0, t.h * 0.28, 0]} castShadow receiveShadow material={trunkMat}>
            <cylinderGeometry args={[0.10, 0.17, t.h * 0.56, 6]} />
          </mesh>
          {/* Lower canopy */}
          <mesh position={[0, t.h * 0.78, 0]} castShadow receiveShadow material={leafMats[t.matIdx]}>
            <sphereGeometry args={[t.r * 0.95, 8, 6]} />
          </mesh>
          {/* Upper canopy */}
          <mesh position={[0, t.h * 1.05, 0]} castShadow receiveShadow material={leafMats[(t.matIdx + 1) % 4]}>
            <sphereGeometry args={[t.r * 0.65, 7, 5]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  BACKGROUND MOUNTAINS — distant silhouettes for depth
// ─────────────────────────────────────────────────────────────────────────────
function Mountains() {
  const mat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#1a2a1a',
    roughness: 1.0,
    fog: true,
  }), []);

  const mountains = useMemo(() => {
    const rng = mulberry32(99);
    return Array.from({ length: 24 }, (_, i) => ({
      x: (rng() - 0.5) * 400,
      z: -(rng() * ROAD_LEN * 0.9 + 60),
      h: 20 + rng() * 35,
      r: 15 + rng() * 20,
      side: i % 2 === 0 ? 1 : -1,
    })).map(m => ({ ...m, x: m.side * (60 + Math.abs(m.x) * 0.3) }));
  }, []);

  return (
    <group>
      {mountains.map((m, i) => (
        <mesh key={i} position={[m.x, -1.06 + m.h * 0.5, m.z]} receiveShadow material={mat}>
          <coneGeometry args={[m.r, m.h, 7]} />
        </mesh>
      ))}
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  FLOATING DUST PARTICLES — subtle, realistic, not neon
// ─────────────────────────────────────────────────────────────────────────────
function DustParticles() {
  const ref = useRef();
  const count = 600;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rng = mulberry32(7);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (rng() - 0.5) * 60;
      pos[i * 3 + 1] = rng() * 8 + 0.3;
      pos[i * 3 + 2] = -(rng() * ROAD_LEN);
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.004;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#c8b89a"
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  THE BICYCLE — uses the real BSA cycle GLTF model
// ─────────────────────────────────────────────────────────────────────────────
function BikeModel() {
  const gltf = useGLTF('/models/bsa_cycle/scene.gltf');

  // Deep-clone the scene so React StrictMode doesn't cause issues
  const clonedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    // Enable shadows on every mesh in the model
    clone.traverse(child => {
      if (child.isMesh) {
        child.castShadow    = true;
        child.receiveShadow = true;
      }
    });
    return clone;
  }, [gltf.scene]);

  // Find wheel meshes for spin animation
  const wheels = useRef([]);
  useMemo(() => {
    const found = [];
    clonedScene.traverse(child => {
      if (child.isMesh) {
        const n = child.name.toLowerCase();
        if (n.includes('wheel') || n.includes('tire') || n.includes('tyre') || n.includes('rim')) {
          found.push(child);
        }
      }
    });
    // If no named wheels found, find the most circular meshes as a fallback
    if (found.length === 0) {
      clonedScene.traverse(child => {
        if (child.isMesh && child.geometry) {
          const box = new THREE.Box3().setFromObject(child);
          const size = new THREE.Vector3();
          box.getSize(size);
          // Wheels are roughly circular — width ≈ depth
          const ratio = Math.min(size.x, size.z) / Math.max(size.x, size.z);
          if (ratio > 0.7 && size.y < 0.4) found.push(child);
        }
      });
    }
    wheels.current = found;
  }, [clonedScene]);

  const groupRef  = useRef();
  const prevZ     = useRef(0);
  const progress  = useStore(s => s.progress);
  const isMoving  = useStore(s => s.isMoving);

  useFrame(() => {
    if (!groupRef.current) return;

    const bikeZ    = -progress * WORLD_LENGTH;
    const deltaZ   = bikeZ - prevZ.current;
    prevZ.current  = bikeZ;

    // Smooth position follow
    groupRef.current.position.z += (bikeZ - groupRef.current.position.z) * 0.07;

    // Idle sway / riding lean
    const t = Date.now() * 0.001;
    if (!isMoving) {
      groupRef.current.rotation.z  = Math.sin(t * 0.7) * 0.012;
    } else {
      groupRef.current.rotation.z += (-0.02 - groupRef.current.rotation.z) * 0.08;
    }

    // Spin the wheels
    wheels.current.forEach(w => { w.rotation.x -= Math.abs(deltaZ) * 10; });
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <primitive
        object={clonedScene}
        // Scale to fill the frame nicely — adjust if bike looks too big/small
        scale={[2.2, 2.2, 2.2]}
        // Y: lower so it sits on the road; rotate to face sideways
        position={[0, -1.05, 0]}
        rotation={[0, Math.PI / 2, 0]}
      />
    </group>
  );
}

// Preload the model so it's ready when needed
useGLTF.preload('/models/bsa_cycle/scene.gltf');

// ─────────────────────────────────────────────────────────────────────────────
//  CAMERA RIG — smooth cinematic follow cam
//  Always stays behind and slightly above the bike
// ─────────────────────────────────────────────────────────────────────────────
function CameraRig() {
  const { camera } = useThree();
  const progress   = useStore(s => s.progress);

  const camPos  = useRef(new THREE.Vector3(0, 3.2, 10));
  const lookAtP = useRef(new THREE.Vector3(0, 0.8, 0));

  useFrame(() => {
    const bikeZ = -progress * WORLD_LENGTH;

    // Target: slightly to the side, behind, above
    const targetCam  = new THREE.Vector3(0.5, 3.0, bikeZ + 9);
    const targetLook = new THREE.Vector3(0, 0.6, bikeZ - 4);

    camPos.current.lerp(targetCam,  0.035);
    lookAtP.current.lerp(targetLook, 0.035);

    camera.position.copy(camPos.current);
    camera.lookAt(lookAtP.current);
  });

  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
//  FOG CONTROLLER — fog color matches sky during day/evening
// ─────────────────────────────────────────────────────────────────────────────
function FogController() {
  const { scene } = useThree();
  const progress  = useStore(s => s.progress);

  const dayFog     = useMemo(() => new THREE.Color('#c8ddf0'), []);
  const goldenFog  = useMemo(() => new THREE.Color('#f5a060'), []);
  const nightFog   = useMemo(() => new THREE.Color('#050a14'), []);
  const tmpColor   = useMemo(() => new THREE.Color(), []);

  // Set initial fog
  useMemo(() => {
    scene.fog = new THREE.FogExp2('#c8ddf0', 0.006);
  }, [scene]);

  useFrame(() => {
    if (!scene.fog) return;
    const t = clamp(progress * 1.5, 0, 1);
    if (t < 0.5) {
      tmpColor.lerpColors(dayFog, goldenFog, t * 2);
    } else {
      tmpColor.lerpColors(goldenFog, nightFog, (t - 0.5) * 2);
    }
    scene.fog.color.copy(tmpColor);
    scene.fog.density = lerp(0.005, 0.012, t);
  });

  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
//  HELPER — deterministic mulberry32 PRNG (seeded) so scenes are stable
// ─────────────────────────────────────────────────────────────────────────────
function mulberry32(seed) {
  let s = seed;
  return function () {
    s |= 0; s = s + 0x6d2b79f5 | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
//  MAIN WORLD EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export default function World() {
  const progress = useStore(s => s.progress);

  return (
    <Canvas
      shadows
      camera={{ position: [0, 3.2, 10], fov: 52, near: 0.1, far: 1200 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ position: 'fixed', inset: 0, zIndex: 1 }}
    >
      {/* Fog changes with sky — must be inside Canvas */}
      <FogController />

      {/* Photorealistic sky (Preetham model) */}
      <RealisticSky progress={progress} />

      {/* Sun-position-aware lighting */}
      <DynamicLighting progress={progress} />

      {/* Environment for reflections on bike */}
      <Environment preset="park" background={false} />

      {/* Ground — road + grass + shoulders */}
      <Ground />

      {/* Background mountains for depth */}
      <Mountains />

      {/* Roadside trees */}
      <RoadsideTrees />

      {/* Subtle dust in the air */}
      <DustParticles />

      {/* THE BICYCLE — loaded from /public/models/bsa_cycle/scene.gltf */}
      <Suspense fallback={null}>
        <BikeModel />
      </Suspense>

      {/* Ground shadow under bike */}
      <ContactShadows
        position={[0, -1.04, 0]}
        opacity={0.55}
        scale={14}
        blur={2.5}
        far={3}
        frames={1}
      />

      {/* Smooth camera following */}
      <CameraRig />

      {/* Post-processing — gentle bloom only */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.8}
          luminanceSmoothing={0.9}
          intensity={0.6}
          mipmapBlur
        />
      </EffectComposer>
    </Canvas>
  );
}
