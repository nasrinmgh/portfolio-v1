import {
  Box3,
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/**
 * EM-01 — a small floating studio companion, built from primitives.
 *
 * The whole character lives under one `root` group whose origin is the visual
 * centre of the robot (bounding-box centre), so the choreography can place and
 * scale it directly in screen space.
 *
 * Coordinate conventions:
 *   +X = viewer's right, +Y = up, +Z = toward the camera
 *   The robot's right arm (viewer's left) is the one that points and waves.
 */
export function createRobot() {
  const materials = {
    shell: new MeshPhysicalMaterial({
      color: 0xe9ecf2,
      roughness: 0.34,
      metalness: 0.08,
      clearcoat: 0.55,
      clearcoatRoughness: 0.32,
    }),
    dark: new MeshStandardMaterial({
      color: 0x1a222e,
      roughness: 0.4,
      metalness: 0.55,
    }),
    accent: new MeshPhysicalMaterial({
      color: 0x2f5cf0,
      roughness: 0.26,
      metalness: 0.35,
      clearcoat: 0.6,
      clearcoatRoughness: 0.22,
    }),
    visor: new MeshPhysicalMaterial({
      color: 0x05070c,
      roughness: 0.08,
      metalness: 0.65,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    }),
    eye: new MeshStandardMaterial({
      color: 0xd9e7ff,
      emissive: 0x5b8cff,
      emissiveIntensity: 2.5,
      roughness: 0.25,
      metalness: 0,
      toneMapped: false,
    }),
    glow: new MeshStandardMaterial({
      color: 0x86a8ff,
      emissive: 0x2f5cf0,
      emissiveIntensity: 1.6,
      roughness: 0.3,
      metalness: 0.1,
    }),
  };

  const root = new Group();
  root.name = 'robot-root';

  const model = new Group();
  model.name = 'robot-model';
  root.add(model);

  const body = new Group();
  body.name = 'robot-body';
  body.rotation.order = 'YXZ';
  model.add(body);

  const add = (parent, geometry, material, position = [0, 0, 0], rotation) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...position);
    if (rotation) mesh.rotation.set(...rotation);
    parent.add(mesh);
    return mesh;
  };

  /* ---------- Torso ---------- */
  add(body, new RoundedBoxGeometry(1.04, 0.92, 0.68, 6, 0.3), materials.shell);

  // Chest plate + status light
  add(body, new RoundedBoxGeometry(0.5, 0.32, 0.08, 4, 0.12), materials.dark, [0, 0.07, 0.33]);
  add(body, new RoundedBoxGeometry(0.2, 0.055, 0.03, 3, 0.025), materials.glow, [-0.07, 0.07, 0.375]);
  add(body, new SphereGeometry(0.034, 14, 14), materials.eye, [0.145, 0.07, 0.377]);

  // Collar + neck
  add(body, new TorusGeometry(0.235, 0.028, 10, 36), materials.accent, [0, 0.455, 0], [Math.PI / 2, 0, 0]);
  add(body, new CylinderGeometry(0.2, 0.2, 0.18, 24), materials.dark, [0, 0.54, 0]);

  // Hover thruster + glowing ring
  add(body, new CylinderGeometry(0.22, 0.13, 0.2, 28), materials.dark, [0, -0.53, 0]);
  const hoverRing = add(body, new TorusGeometry(0.3, 0.03, 10, 44), materials.glow, [0, -0.56, 0], [
    Math.PI / 2,
    0,
    0,
  ]);

  /* ---------- Head ---------- */
  const head = new Group();
  head.name = 'robot-head';
  head.position.set(0, 0.56, 0);
  head.rotation.order = 'YXZ';
  body.add(head);

  add(head, new RoundedBoxGeometry(1.36, 1.02, 0.94, 6, 0.36), materials.shell, [0, 0.44, 0]);

  // Glossy visor
  add(head, new RoundedBoxGeometry(1.12, 0.68, 0.2, 5, 0.3), materials.visor, [0, 0.44, 0.43]);

  // Expressive eyes on a pivot that can look around
  const eyes = new Group();
  eyes.name = 'robot-eyes';
  eyes.position.set(0, 0.44, 0.52);
  head.add(eyes);

  const eyeGeometry = new CapsuleGeometry(0.07, 0.085, 8, 20);
  const eyeL = add(eyes, eyeGeometry, materials.eye, [-0.225, 0, 0]);
  const eyeR = add(eyes, eyeGeometry, materials.eye, [0.225, 0, 0]);

  // Headphone-like ear modules
  const earGeometry = new CylinderGeometry(0.21, 0.21, 0.14, 36);
  const earRingGeometry = new TorusGeometry(0.13, 0.03, 12, 36);
  [-1, 1].forEach((side) => {
    add(head, earGeometry, materials.dark, [side * 0.69, 0.44, 0], [0, 0, Math.PI / 2]);
    add(head, earRingGeometry, materials.accent, [side * 0.775, 0.44, 0], [0, Math.PI / 2, 0]);
  });

  // Antenna with a glowing tip
  const antenna = new Group();
  antenna.name = 'robot-antenna';
  antenna.position.set(0.24, 0.95, 0);
  head.add(antenna);
  add(antenna, new CylinderGeometry(0.075, 0.085, 0.08, 20), materials.dark, [0, 0.03, 0]);
  add(antenna, new CylinderGeometry(0.02, 0.025, 0.3, 12), materials.dark, [0, 0.2, 0]);
  add(antenna, new SphereGeometry(0.075, 20, 16), materials.eye, [0, 0.39, 0]);

  /* ---------- Arms ---------- */
  const buildArm = (sign) => {
    // Visible shoulder housing stays on the body
    add(body, new SphereGeometry(0.2, 26, 20), materials.dark, [sign * 0.6, 0.22, 0]);

    const shoulder = new Group();
    shoulder.position.set(sign * 0.66, 0.22, 0.02);
    body.add(shoulder);

    add(shoulder, new CapsuleGeometry(0.125, 0.22, 6, 18), materials.dark, [0, -0.22, 0]);
    add(shoulder, new TorusGeometry(0.128, 0.024, 8, 26), materials.accent, [0, -0.1, 0], [
      Math.PI / 2,
      0,
      0,
    ]);

    const elbow = new Group();
    elbow.position.set(0, -0.43, 0);
    shoulder.add(elbow);

    add(elbow, new RoundedBoxGeometry(0.25, 0.4, 0.25, 4, 0.11), materials.shell, [0, -0.2, 0]);
    add(elbow, new CylinderGeometry(0.135, 0.135, 0.06, 26), materials.dark, [0, -0.395, 0]);

    const hand = new Group();
    hand.position.set(0, -0.42, 0);
    elbow.add(hand);

    add(hand, new RoundedBoxGeometry(0.25, 0.23, 0.22, 4, 0.1), materials.shell, [0, -0.11, 0]);
    add(hand, new SphereGeometry(0.04, 14, 14), materials.eye, [0, -0.11, 0.115]);

    // Index finger: scaled up only while pointing
    const fingerGeometry = new CapsuleGeometry(0.052, 0.15, 4, 12);
    fingerGeometry.translate(0, -0.127, 0);
    const finger = add(hand, fingerGeometry, materials.shell, [0, -0.2, 0]);
    finger.scale.y = 0.2;

    return { shoulder, elbow, hand, finger };
  };

  const armR = buildArm(-1); // viewer's left — points + waves
  const armL = buildArm(1);

  /* ---------- Centre the model on the root origin ---------- */
  root.updateMatrixWorld(true);
  const bounds = new Box3().setFromObject(model);
  const centre = bounds.getCenter(new Vector3());
  const size = bounds.getSize(new Vector3());
  model.position.set(-centre.x, -centre.y, -centre.z);

  const robot = {
    root,
    model,
    body,
    head,
    eyes,
    eyeL,
    eyeR,
    antenna,
    hoverRing,
    armR,
    armL,
    materials,
    height: size.y,
  };

  robot.dispose = () => {
    const geometries = new Set();
    const mats = new Set();
    root.traverse((object) => {
      if (object.isMesh) {
        geometries.add(object.geometry);
        const list = Array.isArray(object.material) ? object.material : [object.material];
        list.forEach((material) => mats.add(material));
      }
    });
    geometries.forEach((geometry) => geometry.dispose());
    mats.forEach((material) => material.dispose());
  };

  return robot;
}
