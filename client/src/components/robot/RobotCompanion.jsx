import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ACESFilmicToneMapping,
  DirectionalLight,
  HemisphereLight,
  MathUtils,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createRobot } from './createRobot.js';

gsap.registerPlugin(ScrollTrigger);

/* Camera + world ---------------------------------------------------------- */
const FOV = 27;
const CAMERA_Z = 8.4;
const VISIBLE_HEIGHT = 2 * CAMERA_Z * Math.tan(MathUtils.degToRad(FOV / 2));

/* Scroll windows (percent of viewport for the trigger's top edge) ---------- */
const RANGES = {
  work: [82, 34],
  about: [84, 42],
  contact: [84, 44],
  footer: [92, 48],
};

/* Poses ------------------------------------------------------------------- */
const REST = {
  rSx: -0.08,
  rSy: 0.06,
  rSz: -0.26,
  rEx: -0.42,
  rEy: 0,
  rEz: -0.02,
  lSx: -0.08,
  lSy: -0.06,
  lSz: 0.26,
  lEx: -0.42,
  lEy: 0,
  lEz: 0.02,
};

const makePose = (overrides) => ({
  bodyYaw: 0,
  bodyPitch: 0,
  bodyRoll: 0,
  headYaw: 0,
  headPitch: 0,
  headRoll: 0,
  ...REST,
  wave: 0,
  point: 0,
  ...overrides,
});

const POSES = {
  hero: makePose({
    bodyYaw: -0.22,
    headYaw: -0.1,
    headPitch: 0.02,
    headRoll: 0.03,
  }),
  work: makePose({
    bodyYaw: -0.1,
    bodyRoll: 0.02,
    headYaw: -0.3,
    headPitch: 0.12,
    headRoll: -0.03,
    rSx: -0.28,
    rSy: 0.08,
    rSz: -1.42,
    rEx: 0,
    rEz: 0.04,
    point: 1,
  }),
  about: makePose({
    bodyYaw: -0.14,
    bodyRoll: -0.02,
    headYaw: -0.12,
    headPitch: 0.05,
    headRoll: 0.04,
    rSx: -0.12,
    rSy: 0.04,
    rSz: -2.02,
    rEx: -0.22,
    rEz: -0.55,
    wave: 0.85,
  }),
  contact: makePose({
    bodyYaw: -0.1,
    bodyRoll: -0.03,
    headYaw: -0.04,
    headPitch: 0.03,
    headRoll: -0.03,
    rSx: -0.1,
    rSy: 0.04,
    rSz: -2.1,
    rEx: -0.18,
    rEz: -0.42,
    wave: 1,
  }),
  exit: makePose({ bodyYaw: -0.08, headYaw: -0.06 }),
};

const POSE_KEYS = Object.keys(POSES.hero);

const WEIGHT_BY_STATION = {
  hero: 'wHero',
  work: 'wWork',
  about: 'wAbout',
  contact: 'wContact',
  exit: 'wExit',
};

const clamp = MathUtils.clamp;

/* ------------------------------------------------------------------------- */

function setupRobot(host, { onReady, onFail }) {
  const canvas = document.createElement('canvas');
  canvas.className = 'robot-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    canvas.remove();
    onFail?.();
    return () => {};
  }

  /* Web fonts can change the hero copy height after mount, which moves the
     anchor. Re-measure once they are in, then play the entrance from the
     corrected spot. */
  let fontsSettled = document.fonts?.status === 'loaded';
  let disposed = false;
  let resizeTimer = 0;
  let refreshTimer = 0;
  let intro = null;

  /* animation state */
  let elapsed = 0;
  let pulse = 0.7;
  let antennaKick = 1;
  let blinkAt = 1.6;
  let blinkT = -1;
  let eyeScale = 1;
  let bank = 0;
  let lastX = 0;
  let lastY = 0;
  let ready = false;

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60);
  camera.position.set(0, 0, CAMERA_Z);

  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const envTarget = pmrem.fromScene(room, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.62;

  const hemi = new HemisphereLight(0xeaf2ff, 0x1a1e28, 1.3);
  scene.add(hemi);

  const keyLight = new DirectionalLight(0xffffff, 2.5);
  keyLight.position.set(3.4, 4.2, 5.5);
  scene.add(keyLight);

  const fillLight = new DirectionalLight(0xa8c6ff, 1.35);
  fillLight.position.set(-4.2, 1.2, 3.4);
  scene.add(fillLight);

  const rimLight = new PointLight(0x4d7dff, 28, 14, 1.8);
  rimLight.position.set(-1.8, 2.4, -2.6);
  scene.add(rimLight);

  const robot = createRobot();
  scene.add(robot.root);

  /* ----------------------------------------------------------------------- */
  /* Stations, triggers & state                                              */
  /* ----------------------------------------------------------------------- */
  let vw = 1;
  let vh = 1;
  let unitsPerPx = VISIBLE_HEIGHT;
  let compact = false;
  let stations = {};
  let triggers = [];

  const state = {
    x: 0,
    y: 0,
    scale: 1,
    rotZ: 0,
    wHero: 1,
    wWork: 0,
    wAbout: 0,
    wContact: 0,
    wExit: 0,
  };

  const docTop = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return Number.POSITIVE_INFINITY;
    return el.getBoundingClientRect().top + window.scrollY;
  };

  const scaleFor = (heightPx) => (heightPx * unitsPerPx) / robot.height;

  function computeStations() {
    const anchor = document.querySelector('[data-robot-anchor="hero"]');
    let heroX = vw * 0.72;
    let heroY = vh * 0.5;
    let heroPx = Math.min(420, vh * 0.48);

    if (anchor) {
      const rect = anchor.getBoundingClientRect();
      heroX = rect.left + rect.width / 2;
      heroY = rect.top + window.scrollY + rect.height / 2;
      heroPx = rect.height * 0.94;
    }

    compact = vw < 1180 || vh < 560;

    const workSize = clamp(vh * 0.29, 200, 262);
    const softSize = clamp(vh * 0.25, 185, 228);

    /* Compact screens (narrow or short) only ever use the hero station: the
       robot is baked into the hero there and scrolls out with it naturally
       (see the compact scroll offset in tick()). */
    stations = {
      hero: { x: heroX, y: heroY, scale: scaleFor(heroPx), rotZ: 0 },
      work: {
        x: vw - 20,
        y: clamp(vh * 0.55, 300, 580),
        scale: scaleFor(workSize),
        rotZ: 0.04,
      },
      about: {
        x: vw - 18,
        y: clamp(vh * 0.36, 230, 390),
        scale: scaleFor(softSize),
        rotZ: -0.028,
      },
      contact: {
        x: vw - 18,
        y: clamp(vh * 0.41, 260, 430),
        scale: scaleFor(softSize),
        rotZ: -0.035,
      },
      exit: { x: vw + 220, y: vh + 90, scale: scaleFor(190), rotZ: 0.14 },
    };
  }

  function snapshot(key) {
    const station = stations[key];
    const snap = {
      x: station.x,
      y: station.y,
      scale: station.scale,
      rotZ: station.rotZ,
      wHero: 0,
      wWork: 0,
      wAbout: 0,
      wContact: 0,
      wExit: 0,
    };
    snap[WEIGHT_BY_STATION[key]] = 1;
    return snap;
  }

  function detectStation() {
    const scrollY = window.scrollY;
    const workTop = docTop('#work');

    if (compact) return 'hero';

    const aboutTop = docTop('#about');
    const contactTop = docTop('#contact');
    const footerTop = docTop('.footer');

    if (scrollY >= footerTop - (RANGES.footer[1] / 100) * vh) return 'exit';
    if (scrollY >= contactTop - (RANGES.contact[1] / 100) * vh) return 'contact';
    if (scrollY >= aboutTop - (RANGES.about[1] / 100) * vh) return 'about';
    if (scrollY >= workTop - (RANGES.work[1] / 100) * vh) return 'work';
    return 'hero';
  }

  const pulseOnEnter = () => {
    pulse = 1;
    antennaKick = 1;
  };

  function addTransition(triggerSelector, [start, end], fromKey, toKey, finishAtMax = false) {
    const trigger = document.querySelector(triggerSelector);
    if (!trigger) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger,
        start: `top ${start}%`,
        // "max" keeps the last leg tied to the real bottom of the page, so the
        // companion is always fully parked by the time the visitor hits it.
        end: finishAtMax ? 'max' : `top ${end}%`,
        scrub: 0.65,
        invalidateOnRefresh: false,
        onEnter: pulseOnEnter,
        onEnterBack: pulseOnEnter,
      },
    });

    tl.fromTo(
      state,
      snapshot(fromKey),
      { ...snapshot(toKey), duration: 1, ease: 'power2.inOut', immediateRender: false },
      0
    );

    if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);
  }

  function killTriggers() {
    triggers.forEach((trigger) => trigger.kill());
    triggers = [];
  }

  function buildTriggers() {
    if (compact) return;

    addTransition('#work', RANGES.work, 'hero', 'work');
    addTransition('#about', RANGES.about, 'work', 'about');
    addTransition('#contact', RANGES.contact, 'about', 'contact');
    addTransition('.footer', RANGES.footer, 'contact', 'exit', true);
  }

  function startIntro() {
    if (intro) intro.kill();
    const hero = stations.hero;
    intro = gsap.fromTo(
      state,
      { x: hero.x + 190, y: hero.y + 10, scale: hero.scale * 0.74, rotZ: 0.1 },
      {
        x: hero.x,
        y: hero.y,
        scale: hero.scale,
        rotZ: 0,
        duration: 1.35,
        delay: 0.15,
        ease: 'expo.out',
        onComplete: () => {
          pulse = 1;
        },
      }
    );
  }

  /* ----------------------------------------------------------------------- */
  /* Pointer, animation state & render loop                                  */
  /* ----------------------------------------------------------------------- */
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const pose = Object.fromEntries(POSE_KEYS.map((key) => [key, 0]));

  function readBlendedPose() {
    const weights = [
      ['hero', state.wHero],
      ['work', state.wWork],
      ['about', state.wAbout],
      ['contact', state.wContact],
      ['exit', state.wExit],
    ];
    const total = weights.reduce((sum, [, weight]) => sum + weight, 0) || 1;

    for (const key of POSE_KEYS) pose[key] = 0;
    for (const [name, weight] of weights) {
      if (!weight) continue;
      const source = POSES[name];
      const share = weight / total;
      for (const key of POSE_KEYS) pose[key] += source[key] * share;
    }
  }

  function tick(time, deltaMs) {
    /* On compact screens the hero station is page-anchored, so subtract the
       scroll offset to make the robot travel out with the rest of the hero. */
    const viewY = compact ? state.y - window.scrollY : state.y;

    /* Skip animation + GPU work while the companion is parked off screen.
       The padding is deliberately generous (a full body height, which covers
       an outstretched pointing arm) so the last rendered frame never has a
       hand peeking in at the edge once the loop pauses. */
    const heightPx = (state.scale / unitsPerPx) * robot.height;
    const pad = heightPx;
    const visible =
      state.x + pad > 0 && state.x - pad < vw && viewY + pad > 0 && viewY - pad < vh;
    if (!visible) {
      /* Hide the fixed canvas so an instant scroll jump (anchor link, End key,
         scrollbar drag) can never leave the last frame frozen over the page. */
      if (canvas.style.visibility !== 'hidden') canvas.style.visibility = 'hidden';
      return;
    }
    if (canvas.style.visibility === 'hidden') canvas.style.visibility = 'visible';

    const dt = Math.min(deltaMs / 1000, 0.05);
    elapsed += dt;

    /* smoothed pointer look */
    pointer.x = MathUtils.damp(pointer.x, pointer.tx, 3.1, dt);
    pointer.y = MathUtils.damp(pointer.y, pointer.ty, 3.1, dt);

    /* decay pulses */
    pulse = Math.max(0, pulse - dt * 1.35);
    antennaKick = Math.max(0, antennaKick - dt * 1.8);

    readBlendedPose();

    /* root placement — state.x/y are viewport CSS pixels */
    const dx = state.x - lastX;
    const dy = state.y - lastY;
    lastX = state.x;
    lastY = state.y;
    if (Math.abs(dx) + Math.abs(dy) > 0.5) {
      bank = MathUtils.damp(bank, clamp(-dx * 0.0022, -0.1, 0.1), 7, dt);
    } else {
      bank = MathUtils.damp(bank, 0, 6, dt);
    }

    robot.root.position.set(
      (state.x - vw * 0.5) * unitsPerPx,
      -(viewY - vh * 0.5) * unitsPerPx,
      0
    );
    robot.root.scale.setScalar(state.scale);
    robot.root.rotation.z = state.rotZ;

    /* body hover + lean */
    const hover = Math.sin(elapsed * 1.5) * 0.042 + Math.sin(elapsed * 0.7 + 1.2) * 0.014;
    robot.body.position.y = hover;
    robot.body.rotation.set(
      pose.bodyPitch + Math.sin(elapsed * 0.52) * 0.012,
      pose.bodyYaw + pointer.x * 0.035 + Math.sin(elapsed * 0.27) * 0.02,
      pose.bodyRoll + bank + Math.sin(elapsed * 0.39) * 0.012
    );

    /* head look: blended pose + pointer + slow idle drift */
    robot.head.rotation.set(
      pose.headPitch + pointer.y * 0.07 + Math.sin(elapsed * 0.61) * 0.014,
      pose.headYaw + pointer.x * 0.12 + Math.sin(elapsed * 0.43) * 0.035,
      pose.headRoll + Math.sin(elapsed * 0.34) * 0.018
    );

    /* eyes: look around, blink, brighten on station changes */
    const lookX = clamp(pointer.x * 0.05 + pose.headYaw * 0.025, -0.062, 0.062);
    const lookY = clamp(-pointer.y * 0.026 + pose.headPitch * 0.05, -0.036, 0.036);
    robot.eyes.position.set(lookX, 0.44 + lookY, 0.52);

    if (blinkT >= 0) {
      blinkT += dt;
      const progress = blinkT / 0.17;
      if (progress >= 1) {
        blinkT = -1;
        eyeScale = 1;
        blinkAt = elapsed + 2.2 + Math.random() * 3.2;
      } else {
        eyeScale = 1 - 0.92 * Math.sin(Math.PI * progress);
      }
    } else if (elapsed >= blinkAt) {
      blinkT = 0;
    }
    robot.eyeL.scale.y = eyeScale;
    robot.eyeR.scale.y = eyeScale;

    const intensity = 2.5 + Math.sin(elapsed * 2.2) * 0.12 + pulse * 1.1;
    robot.materials.eye.emissiveIntensity = intensity;
    robot.materials.glow.emissiveIntensity = 1.55 + pulse * 0.95;

    /* arms */
    const wave = pose.wave;
    const point = pose.point;
    const resting = Math.max(0, 1 - wave - point);
    const waveSwing = Math.sin(elapsed * 5.1);
    const waveSwingB = Math.sin(elapsed * 5.1 - 0.55);

    robot.armR.shoulder.rotation.set(
      pose.rSx + Math.sin(elapsed * 0.9) * 0.025 * resting + waveSwing * 0.03 * wave,
      pose.rSy,
      pose.rSz + waveSwing * 0.15 * wave + Math.sin(elapsed * 0.8) * 0.018 * resting
    );
    robot.armR.elbow.rotation.set(pose.rEx + Math.sin(elapsed * 0.7 + 1.4) * 0.02 * resting, pose.rEy, pose.rEz + waveSwingB * 0.13 * wave);
    robot.armR.hand.rotation.z = waveSwing * 0.12 * wave;
    robot.armR.finger.scale.y = 0.2 + 0.8 * point;

    robot.armL.shoulder.rotation.set(
      pose.lSx + Math.sin(elapsed * 0.85 + 0.8) * 0.025,
      pose.lSy,
      pose.lSz + Math.sin(elapsed * 0.76 + 0.4) * 0.018
    );
    robot.armL.elbow.rotation.set(pose.lEx + Math.sin(elapsed * 0.68 + 2.1) * 0.02, pose.lEy, pose.lEz);

    /* hover ring + antenna */
    robot.hoverRing.rotation.z = elapsed * 0.7;
    robot.hoverRing.scale.setScalar(1 + Math.sin(elapsed * 2.6) * 0.045);
    robot.antenna.rotation.z = Math.sin(elapsed * 2.3) * 0.05 + antennaKick * Math.sin(elapsed * 15) * 0.16;
    robot.antenna.rotation.x = Math.sin(elapsed * 1.7) * 0.035;

    renderer.render(scene, camera);

    if (!ready) {
      ready = true;
      onReady?.();
    }
  }

  /* ----------------------------------------------------------------------- */
  /* Layout & lifecycle                                                      */
  /* ----------------------------------------------------------------------- */
  function layout(first = false) {
    if (!first) {
      gsap.killTweensOf(state);
      if (intro) {
        intro.kill();
        intro = null;
      }
    }

    killTriggers();

    vw = window.innerWidth;
    vh = window.innerHeight;
    unitsPerPx = VISIBLE_HEIGHT / vh;

    camera.aspect = vw / vh;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, vw < 900 ? 1.5 : 1.75));
    renderer.setSize(vw, vh, false);

    computeStations();

    const activeKey = detectStation();
    gsap.killTweensOf(state);
    if (intro) {
      intro.kill();
      intro = null;
    }
    Object.assign(state, snapshot(activeKey));
    lastX = state.x;
    lastY = state.y;

    buildTriggers();

    // Let layout settle (web fonts, address bar changes) before recalculating
    // trigger positions.
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => {
      if (!disposed) ScrollTrigger.refresh();
    }, 120);

    if (first && activeKey === 'hero' && fontsSettled) startIntro();
  }

  function onResize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (!disposed) layout(false);
    }, 150);
  }

  function onPointerMove(event) {
    if (event.pointerType === 'touch') return;
    const anchorY = compact ? state.y - window.scrollY : state.y;
    pointer.tx = clamp((event.clientX - state.x) / (vw * 0.42), -1.15, 1.15);
    pointer.ty = clamp((event.clientY - anchorY) / (vh * 0.42), -1.1, 1.1);
  }

  function onPointerLeave() {
    pointer.tx = 0;
    pointer.ty = 0;
  }

  layout(true);

  if (!fontsSettled && document.fonts) {
    document.fonts.ready.then(() => {
      if (disposed) return;
      fontsSettled = true;
      layout(false);
      if (detectStation() === 'hero') startIntro();
    });
  }

  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onPointerLeave);

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(500, 33);

  /* cleanup */
  return () => {
    disposed = true;
    window.clearTimeout(resizeTimer);
    window.clearTimeout(refreshTimer);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('pointermove', onPointerMove);
    document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    gsap.ticker.remove(tick);
    gsap.killTweensOf(state);
    if (intro) intro.kill();
    killTriggers();
    robot.dispose();
    envTarget.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}

/**
 * WebGL companion. Lazy-loaded from App so the rest of the page never waits
 * on Three.js, and skipped entirely for visitors who prefer reduced motion.
 */
export default function RobotCompanion({ onReady, onFail }) {
  const hostRef = useRef(null);
  const readyRef = useRef(onReady);
  const failRef = useRef(onFail);
  readyRef.current = onReady;
  failRef.current = onFail;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let cleanup = () => {};
    try {
      cleanup = setupRobot(host, {
        onReady: () => readyRef.current?.(),
        onFail: () => failRef.current?.(),
      });
    } catch {
      failRef.current?.();
    }

    return () => cleanup();
  }, []);

  return <div ref={hostRef} className="robot-host" aria-hidden="true" />;
}
