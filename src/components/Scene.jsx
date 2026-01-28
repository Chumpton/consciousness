import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, PerspectiveCamera, Float, Line, Trail, Html, useGLTF, Text } from '@react-three/drei';
import * as THREE from 'three';

// Preload the model
useGLTF.preload('/human__base_mesh.glb');

// --- Shared Components ---

const WireframeAvatar = ({ color = "white", opacity = 1, scale = 1, position = [0, 0, 0], wireframe = true, showLabel = false }) => {
    const groupRef = useRef();

    // Load the GLB model - useGLTF must be called unconditionally
    const { nodes } = useGLTF('/human__base_mesh.glb');

    // Find the first node that has actual geometry
    const meshGeometry = useMemo(() => {
        if (!nodes) return null;
        for (const key of Object.keys(nodes)) {
            if (nodes[key] && nodes[key].geometry) {
                return nodes[key].geometry;
            }
        }
        return null;
    }, [nodes]);

    // Adjusted Chakra positions for scaled model (0.125x) - along the spine
    const chakras = [
        { color: "white", y: 0.98, size: 0.025 }, // Crown - top of head
        { color: "#e0e0e0", y: 0.9, size: 0.022 }, // Brow - forehead
        { color: "cyan", y: 0.78, size: 0.02 }, // Throat
        { color: "#39ff14", y: 0.6, size: 0.028 }, // Heart - chest center
        { color: "yellow", y: 0.48, size: 0.025 }, // Solar plexus
        { color: "orange", y: 0.35, size: 0.025 }, // Sacral - lower abdomen
        { color: "red", y: 0.22, size: 0.025 }, // Root - pelvis
    ];

    return (
        <group ref={groupRef} position={position} scale={scale}>
            {/* Label Pointer */}
            {showLabel && (
                <Html position={[-0.4, 1.15, 0]} zIndexRange={[100, 0]}>
                    <div style={{
                        pointerEvents: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        width: '120px',
                        transform: 'translateX(-100%)'
                    }}>
                        <span style={{
                            color: 'white',
                            fontSize: '12px',
                            fontFamily: "'Roboto Mono', monospace",
                            marginBottom: '-5px',
                            marginRight: '10px'
                        }}>
                            your soul
                        </span>
                        <svg width="60" height="40" viewBox="0 0 60 40" style={{ overflow: 'visible' }}>
                            <line x1="10" y1="5" x2="60" y2="35" stroke="white" strokeWidth="1.5" />
                        </svg>
                    </div>
                </Html>
            )}

            {/* Model Mesh - use GLB if available, otherwise use primitives */}
            {meshGeometry ? (
                <mesh
                    geometry={meshGeometry}
                    position={[0, -0.25, 0]}
                    scale={[0.125, 0.125, 0.125]}
                >
                    <meshBasicMaterial
                        color={color}
                        wireframe={wireframe}
                        transparent
                        opacity={0.4 * opacity}
                    />
                </mesh>
            ) : (
                /* Fallback: Primitive-based humanoid */
                <group>
                    {/* Head */}
                    <mesh position={[0, 1.6, 0]}>
                        <icosahedronGeometry args={[0.22, 1]} />
                        <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={0.6 * opacity} />
                    </mesh>
                    {/* Torso */}
                    <mesh position={[0, 0.9, 0]} scale={[1, 1.2, 0.6]}>
                        <cylinderGeometry args={[0.2, 0.15, 1.3, 8]} />
                        <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={0.4 * opacity} />
                    </mesh>
                    {/* Arms */}
                    <mesh position={[0.4, 0.9, 0]} rotation={[0, 0, -0.2]}>
                        <cylinderGeometry args={[0.05, 0.04, 1.0]} />
                        <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={0.4 * opacity} />
                    </mesh>
                    <mesh position={[-0.4, 0.9, 0]} rotation={[0, 0, 0.2]}>
                        <cylinderGeometry args={[0.05, 0.04, 1.0]} />
                        <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={0.4 * opacity} />
                    </mesh>
                    {/* Legs */}
                    <mesh position={[0.12, -0.2, 0]} rotation={[0, 0, -0.03]}>
                        <cylinderGeometry args={[0.06, 0.04, 1.2]} />
                        <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={0.4 * opacity} />
                    </mesh>
                    <mesh position={[-0.12, -0.2, 0]} rotation={[0, 0, 0.03]}>
                        <cylinderGeometry args={[0.06, 0.04, 1.2]} />
                        <meshBasicMaterial color={color} wireframe={wireframe} transparent opacity={0.4 * opacity} />
                    </mesh>
                </group>
            )}

            {/* Chakras */}
            {chakras.map((c, i) => (
                <mesh key={i} position={[0, c.y, 0.1]}>
                    <sphereGeometry args={[c.size, 16, 16]} />
                    <meshBasicMaterial color={c.color} transparent opacity={0.9} />
                </mesh>
            ))}
        </group>
    );
};

// Hypercube component for 4D
const HypercubeWireframe = ({ size = 2, opacity = 1 }) => {
    // A simple representation of a Tesseract: A cube inside a cube, connected vertices
    const groupRef = useRef();

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.x += 0.005;
            groupRef.current.rotation.y += 0.005;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Outer Cube */}
            <mesh>
                <boxGeometry args={[size, size, size]} />
                <meshBasicMaterial color="white" wireframe transparent opacity={0.6 * opacity} />
            </mesh>
            {/* Inner Cube */}
            <mesh>
                <boxGeometry args={[size * 0.5, size * 0.5, size * 0.5]} />
                <meshBasicMaterial color="white" wireframe transparent opacity={0.6 * opacity} />
            </mesh>
            {/* Connector Lines (simplified as a few diagonal lines or just the visual implication) */}
            <mesh rotation={[0.5, 0.5, 0]}>
                {/* Visual filler to suggest connection */}
                <boxGeometry args={[size * 0.7, size * 0.7, size * 0.7]} />
                <meshBasicMaterial color="white" wireframe transparent opacity={0.1 * opacity} />
            </mesh>
        </group>
    );
};



// --- STAGES ---

// Dimension 0: The Singularity
const Stage0_Singularity = ({ visible, progress }) => {
    const ref = useRef();
    useFrame((state) => {
        if (!ref.current || !visible) return;
        ref.current.scale.setScalar(1 + Math.random() * 0.2);
    });

    // Hide label before we fully transition to 1D
    const showLabel = progress < 0.8;

    return (
        <group visible={visible}>
            <mesh ref={ref}>
                <planeGeometry args={[0.05, 0.05]} /> {/* 1px pixel feel */}
                <meshBasicMaterial color="white" toneMapped={false} />
            </mesh>
            {visible && showLabel && (
                <Html position={[0, 0, 0]} center zIndexRange={[100, 0]}>
                    <div style={{
                        position: 'absolute',
                        bottom: '8px',
                        right: '8px',
                        pointerEvents: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        width: '150px'
                    }}>
                        <span style={{
                            color: 'white',
                            fontSize: '14px',
                            fontFamily: "'Roboto Mono', monospace",
                            marginBottom: '-15px',
                            marginRight: '60px'
                        }}>
                            your soul
                        </span>
                        <svg width="100" height="100" viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
                            <defs>
                                <filter id="glow">
                                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                                    <feMerge>
                                        <feMergeNode in="coloredBlur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                            {/* Line from text to center */}
                            <line x1="20" y1="20" x2="90" y2="90" stroke="white" strokeWidth="2" filter="url(#glow)" strokeLinecap="round" />
                            {/* Arrowhead */}
                            <path d="M90 90 L 75 90 M 90 90 L 90 75" stroke="white" strokeWidth="2" fill="none" filter="url(#glow)" strokeLinecap="round" />
                        </svg>
                    </div>
                </Html>
            )}
        </group>
    );
};

// Dimension 1: The Vector
const Stage1_Vector = ({ visible, progress }) => {
    const width = Math.max(0.05, progress * 15);
    return (
        <group visible={visible}>
            <mesh scale={[width, 1, 1]}>
                <planeGeometry args={[1, 0.02]} />
                <meshBasicMaterial color="white" />
            </mesh>
        </group>
    );
};

// Dimension 2: The Field
const Stage2_Field = ({ visible, progress }) => {
    // A Field of Consciousness (Points)
    // Instead of a grid, we show thousands of points (other souls)
    // The field tilts up as progress increases

    const points = useMemo(() => {
        const p = [];
        for (let i = 0; i < 600; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = 0;
            p.push(x, y, z);
        }
        return new Float32Array(p);
    }, []);

    const tilt = Math.max(0, (progress - 0.5) * 2) * (Math.PI / 3);

    return (
        <group visible={visible} rotation={[tilt, 0, 0]}>
            <points>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        count={points.length / 3}
                        array={points}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial size={0.08} color="white" sizeAttenuation transparent opacity={0.6} />
            </points>
        </group>
    );
};

// Dimension 3: The Avatar
const Stage3_Avatar = ({ visible, progress }) => {
    const s = Math.min(progress * 2, 1);
    const earthRef = useRef();
    const galaxyRef = useRef();

    useFrame(({ clock }) => {
        if (!visible) return;
        // Slowly rotate Earth
        if (earthRef.current) {
            earthRef.current.rotation.y = clock.getElapsedTime() * 0.1;
        }
        // Slowly rotate galaxy
        if (galaxyRef.current) {
            galaxyRef.current.rotation.z = clock.getElapsedTime() * 0.02;
        }
    });

    return (
        <group visible={visible}>
            {/* Cosmic Background */}
            <Stars radius={30} depth={30} count={2000} factor={3} saturation={0} fade speed={0.5} />

            {/* Distant Galaxy Spiral (top-left) */}
            <group ref={galaxyRef} position={[-3, 2, -8]} rotation={[0.3, 0, 0.2]}>
                <mesh>
                    <torusGeometry args={[1.5, 0.3, 8, 32]} />
                    <meshBasicMaterial color="#8866ff" wireframe transparent opacity={0.15} />
                </mesh>
                <mesh>
                    <torusGeometry args={[1.0, 0.2, 8, 24]} />
                    <meshBasicMaterial color="#aa88ff" wireframe transparent opacity={0.2} />
                </mesh>
                {/* Galaxy center glow */}
                <mesh>
                    <sphereGeometry args={[0.3, 16, 16]} />
                    <meshBasicMaterial color="#ffddff" transparent opacity={0.4} />
                </mesh>
            </group>

            {/* Earth (right side) */}
            <group ref={earthRef} position={[3.5, 0.5, -5]}>
                <mesh>
                    <sphereGeometry args={[0.8, 24, 24]} />
                    <meshBasicMaterial color="#1155aa" wireframe transparent opacity={0.5} />
                </mesh>
                {/* Atmosphere glow */}
                <mesh scale={[1.15, 1.15, 1.15]}>
                    <sphereGeometry args={[0.8, 16, 16]} />
                    <meshBasicMaterial color="#44aaff" transparent opacity={0.1} />
                </mesh>
            </group>

            {/* Small distant stars/planets */}
            <mesh position={[-2, -1, -6]}>
                <sphereGeometry args={[0.15, 8, 8]} />
                <meshBasicMaterial color="#ffaa44" />
            </mesh>
            <mesh position={[2, 1.5, -7]}>
                <sphereGeometry args={[0.1, 8, 8]} />
                <meshBasicMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-1.5, 2, -9]}>
                <sphereGeometry args={[0.2, 8, 8]} />
                <meshBasicMaterial color="#ff6644" />
            </mesh>

            {/* Avatar in foreground */}
            <group position={[0, -1, 0]} scale={[s, s, s]}>
                <WireframeAvatar />
                {/* Faint Grid at feet to suggest connection */}
                <gridHelper args={[5, 10, 0x444444, 0x111111]} position={[0, -0.05, 0]} />
            </group>
        </group>
    );
};

// Dimension 4: The Interval (Time/Hypercube)
const Stage4_Time = ({ visible }) => {
    // Reference image shows Tesseract/Hypercube surrounding the human
    const groupRef = useRef();

    useFrame(({ clock }) => {
        if (!visible || !groupRef.current) return;
    });

    return (
        <group visible={visible} position={[0, -1, 0]}>
            {/* Main Figure Centered */}
            <group ref={groupRef}>
                <WireframeAvatar />
            </group>

            {/* Hypercube Surrounding Avatar */}
            <group position={[0, 0.8, 0]}> {/* Centered on torso */}
                <HypercubeWireframe size={2.5} />
            </group>
        </group>
    );
};

// Dimension 5-6: Probability (Split/Branching)
const Stage5_Probability = ({ visible }) => {
    // Reference image shows branching: Single path splitting into two groups of humans.
    // We can simulate this with 2 offset groups.

    return (
        <group visible={visible} position={[0, -1, 0]}>
            {/* Original Fading */}
            <WireframeAvatar position={[0, 0, 0]} opacity={0.3} />

            {/* Branch Up-Right */}
            <group position={[2, 1, -1]}>
                <WireframeAvatar position={[0, 0, 0]} opacity={0.6} />
                <WireframeAvatar position={[0.5, 0, -0.5]} opacity={0.4} />
            </group>

            {/* Branch Down-Right */}
            <group position={[2, -1, -1]}>
                <WireframeAvatar position={[0, 0, 0]} opacity={0.6} />
                <WireframeAvatar position={[0.5, 0, -0.5]} opacity={0.4} />
            </group>

            {/* Connecting Lines (Visual Branching) */}
            <Line points={[[0, 1, 0], [2, 2.5, -1]]} color="white" opacity={0.2} transparent lineWidth={1} />
            <Line points={[[0, 1, 0], [2, 0.5, -1]]} color="white" opacity={0.2} transparent lineWidth={1} />
        </group>
    );
};

// Dimension 6: The Matrix (Lattice) - Keeping broadly same but maybe enhancing
const Stage6_Matrix = ({ visible }) => {
    const ref = useRef();
    useFrame(() => {
        if (ref.current && visible) ref.current.rotation.y += 0.002;
    });

    return (
        <group visible={visible} ref={ref}>
            <mesh>
                <icosahedronGeometry args={[2, 2]} />
                <meshBasicMaterial color="white" wireframe transparent opacity={0.3} />
            </mesh>
            <mesh scale={[1.5, 1.5, 1.5]}>
                <dodecahedronGeometry args={[2, 0]} />
                <meshBasicMaterial color="cyan" wireframe transparent opacity={0.1} />
            </mesh>
        </group>
    );
};

// Dimension 7: Planetary (Sphere of Light)
const Stage7_Planetary = ({ visible }) => {
    return (
        <group visible={visible}>
            <points>
                <sphereGeometry args={[2.5, 64, 64]} />
                <pointsMaterial color="white" size={0.05} />
            </points>
            {/* Surface grid */}
            <mesh>
                <sphereGeometry args={[2.48, 16, 16]} />
                <meshBasicMaterial color="white" wireframe transparent opacity={0.1} />
            </mesh>
        </group>
    );
};

// Dimension 8: Galactic (Network)
const Stage8_Galactic = ({ visible }) => {
    return (
        <group visible={visible}>
            <Stars radius={50} depth={20} count={3000} factor={6} saturation={0} fade />
            <mesh>
                <sphereGeometry args={[0.5, 16, 16]} />
                <meshBasicMaterial color="white" />
            </mesh>
        </group>
    );
};

// Dimension 9: Source (Galactic Spiral)
const Stage9_Source = ({ visible, progress }) => {
    // Spiral collapse to Singularity
    // Use particles relative to Golden Ratio

    const spiralPoints = useMemo(() => {
        const points = [];
        const count = 500;
        const phi = (1 + Math.sqrt(5)) / 2; // Golden Ratio

        for (let i = 0; i < count; i++) {
            const theta = i * 0.5; // Angle
            const r = 0.1 * Math.exp(0.005 * theta) * i * 0.02; // Growing radius

            // x, y on plane, maybe some z volume
            const x = r * Math.cos(theta);
            const y = r * Math.sin(theta);
            const z = (Math.random() - 0.5) * 0.5; // Slight depth

            points.push(new THREE.Vector3(x, y, z));
        }
        return points;
    }, []);

    const scale = Math.max(0, 1 - progress);

    return (
        <group visible={visible} scale={[scale, scale, scale]} rotation={[0, 0, Date.now() * 0.0001]}>
            {/* Simple Line for Spiral */}
            <Line points={spiralPoints} color="gold" lineWidth={2} transparent opacity={0.6} />

            {/* Particles along the line (limit valid particles) */}
            {spiralPoints.filter((_, i) => i % 5 === 0).map((pt, i) => (
                <mesh key={i} position={pt}>
                    <sphereGeometry args={[0.05, 8, 8]} />
                    <meshBasicMaterial color="white" />
                </mesh>
            ))}

            {/* Center Brilliance */}
            <mesh>
                <sphereGeometry args={[0.2]} />
                <meshBasicMaterial color="white" />
            </mesh>
        </group>
    );
};

// --- MAIN SCENE ---

const Scene = ({ scrollProgress }) => {
    // 18 Stages total (0 to 17) - must match chapters.js
    const p = scrollProgress * 18;

    const getP = (stageIndex) => {
        return Math.max(0, Math.min(1, p - stageIndex));
    };

    // Each stage occupies exactly 1 unit of p (0-1, 1-2, 2-3, etc.)
    // Slight overlap (0.2) for smooth transitions
    const show = (stageIndex) => p >= stageIndex - 0.2 && p < stageIndex + 1.2;

    // Infinity Stage: Just stars with infinity symbol
    const Stage_Infinity = ({ visible }) => {
        return (
            <group visible={visible}>
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* Infinity Symbol - Centered */}
                <Text
                    position={[0, 0, 0]}
                    fontSize={5}
                    color="white"
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={0.8}
                >
                    ∞
                </Text>
            </group>
        );
    };

    return (
        <Canvas>
            <PerspectiveCamera makeDefault position={[0, 0, 8]} />
            <color attach="background" args={['black']} />

            {/* Persistent light starry background - always visible */}
            <Stars radius={150} depth={80} count={1500} factor={2} saturation={0} fade speed={0.3} />

            {/* Stage 0: ∞ Infinity - The Absolute (FIRST) */}
            <Stage_Infinity visible={show(0)} />

            {/* Stage 1: 0D Singularity */}
            <Stage0_Singularity visible={show(1)} progress={getP(1)} />

            {/* Stage 2: Bridge - Polarity */}
            <Stage0_Singularity visible={show(2)} progress={getP(2)} />

            {/* Stage 3: 1D Vector */}
            <Stage1_Vector visible={show(3)} progress={getP(3)} />

            {/* Stage 4: 2D Plane */}
            <Stage2_Field visible={show(4)} progress={getP(4)} />

            {/* Stage 5: Bridge - Dreamscape */}
            <Stage2_Field visible={show(5)} progress={getP(5)} />

            {/* Stage 6: 3D Volume/Avatar */}
            <Stage3_Avatar visible={show(6)} progress={getP(6)} />

            {/* Stage 7: Bridge - Kundalini */}
            <Stage3_Avatar visible={show(7)} progress={getP(7)} />

            {/* Stage 8: Bridge - Astral Projection */}
            <Stage3_Avatar visible={show(8)} progress={getP(8)} />

            {/* Stage 9: 4D Duration */}
            <Stage4_Time visible={show(9)} />

            {/* Stage 10: 5D Branch */}
            <Stage5_Probability visible={show(10)} />

            {/* Stage 11: 6D Topology */}
            <Stage6_Matrix visible={show(11)} />

            {/* Stage 12: Bridge - Torus */}
            <Stage6_Matrix visible={show(12)} />

            {/* Stage 13: 7D Network */}
            <Stage7_Planetary visible={show(13)} />

            {/* Stage 14: 8D Field */}
            <Stage8_Galactic visible={show(14)} />

            {/* Stage 15: Bridge - Hologram */}
            <Stage8_Galactic visible={show(15)} />

            {/* Stage 16: Bridge - NDE */}
            <Stage9_Source visible={show(16)} progress={getP(16)} />

            {/* Stage 17: 9D Whole (LAST) */}
            <Stage9_Source visible={show(17)} progress={getP(17)} />

            {/* Final "Upgraded" State: Permanent Glow Point */}
            <mesh visible={p >= 17.5}>
                <sphereGeometry args={[0.3, 32, 32]} />
                <meshBasicMaterial color="#fff" />
                <pointLight distance={2} intensity={2} color="#aaf" />
            </mesh>

            <ambientLight intensity={0.8} />
        </Canvas>
    );
};

export default Scene;
