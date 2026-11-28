import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { InlineMath } from "react-katex";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { playPopSound } from "@/hooks/useAudio";

type BacteriaAnimationCopy = {
  title: string;
  description: string;
  generation: string;
  elapsed: string;
  population: string;
  minutes: string;
  divide: (current: number, next: number) => string;
  dividing: string;
  reset: string;
  maximum: string;
  caption: string;
  rendererUnavailable: string;
};

const bacteriaAnimationCopy: Record<Language, BacteriaAnimationCopy> = {
  id: {
    title: "Simulasi Pembelahan Bakteri",
    description: "Satu sel membelah menjadi dua setiap 15 menit. Tekan tombol untuk mengikuti pertumbuhan dari generasi ke generasi.",
    generation: "Generasi",
    elapsed: "Waktu berlalu",
    population: "Jumlah bakteri",
    minutes: "menit",
    divide: (current, next) => `Belah: ${current} → ${next}`,
    dividing: "Sel sedang membelah…",
    reset: "Ulangi dari awal",
    maximum: "Batas simulasi tercapai.",
    caption: "Model ini menyederhanakan pembelahan biner: setiap sel menjadi dua sel anak, sehingga rasionya 2.",
    rendererUnavailable: "Pratinjau 3D tidak tersedia di browser ini.",
  },
  en: {
    title: "Bacterial Cell Division",
    description: "One cell divides into two every 15 minutes. Press the button to follow the population generation by generation.",
    generation: "Generation",
    elapsed: "Elapsed time",
    population: "Bacteria",
    minutes: "minutes",
    divide: (current, next) => `Divide: ${current} → ${next}`,
    dividing: "Cells are dividing…",
    reset: "Start over",
    maximum: "Simulation limit reached.",
    caption: "This simplified binary-fission model turns each cell into two daughter cells, giving a ratio of 2.",
    rendererUnavailable: "The 3D preview is unavailable in this browser.",
  },
  "ms-MY": {
    title: "Simulasi Pembahagian Bakteria",
    description: "Satu sel membahagi menjadi dua setiap 15 minit. Tekan butang untuk melihat pertumbuhan bagi setiap generasi.",
    generation: "Generasi",
    elapsed: "Masa berlalu",
    population: "Bilangan bakteria",
    minutes: "minit",
    divide: (current, next) => `Bahagikan: ${current} → ${next}`,
    dividing: "Sel sedang membahagi…",
    reset: "Mulakan semula",
    maximum: "Had simulasi telah dicapai.",
    caption: "Model pembelahan dedua yang ringkas ini menukarkan setiap sel kepada dua sel anak, dengan nisbah 2.",
    rendererUnavailable: "Pratonton 3D tidak tersedia dalam pelayar ini.",
  },
  ja: {
    title: "細菌の分裂シミュレーション",
    description: "1つの細胞は15分ごとに2つに分裂します。ボタンを押して、世代ごとの増加を見てみましょう。",
    generation: "世代",
    elapsed: "経過時間",
    population: "細菌の数",
    minutes: "分",
    divide: (current, next) => `分裂する: ${current} → ${next}`,
    dividing: "細胞が分裂しています…",
    reset: "最初からやり直す",
    maximum: "シミュレーションの上限に達しました。",
    caption: "単純化した二分裂モデルです。1つの細胞が2つの娘細胞になり、比は2になります。",
    rendererUnavailable: "このブラウザーでは3Dプレビューを利用できません。",
  },
  "zh-CN": {
    title: "细菌分裂模拟",
    description: "一个细胞每15分钟分裂成两个。点击按钮，观察每一代的数量变化。",
    generation: "代数",
    elapsed: "经过时间",
    population: "细菌数量",
    minutes: "分钟",
    divide: (current, next) => `开始分裂：${current} → ${next}`,
    dividing: "细胞正在分裂…",
    reset: "从头开始",
    maximum: "已达到模拟上限。",
    caption: "这是简化的二分裂模型：每个细胞变成两个子细胞，增长比为2。",
    rendererUnavailable: "此浏览器无法显示3D预览。",
  },
  ru: {
    title: "Моделирование деления бактерий",
    description: "Одна клетка делится на две каждые 15 минут. Нажмите кнопку, чтобы наблюдать рост от поколения к поколению.",
    generation: "Поколение",
    elapsed: "Прошло времени",
    population: "Бактерий",
    minutes: "мин",
    divide: (current, next) => `Разделить: ${current} → ${next}`,
    dividing: "Клетки делятся…",
    reset: "Начать сначала",
    maximum: "Достигнут предел симуляции.",
    caption: "Упрощённая модель бинарного деления: одна клетка образует две дочерние, отношение равно 2.",
    rendererUnavailable: "В этом браузере недоступен 3D-просмотр.",
  },
};

const MAX_BACTERIA_GENERATION = 5;
const DIVISION_DURATION_MS = 3200;
const SEPARATION_HOLD_MS = 450;
const DAUGHTER_SETTLE_MS = 720;
const LONGITUDINAL_SEGMENTS = 44;
const RADIAL_SEGMENTS = 20;

type BacteriumVisual = {
  group: THREE.Group;
  bodyGeometry: THREE.BufferGeometry;
  dna: THREE.Mesh<THREE.TubeGeometry, THREE.MeshStandardMaterial>;
  daughterDna: THREE.Mesh<THREE.TubeGeometry, THREE.MeshStandardMaterial>[];
  septum: THREE.Mesh<THREE.TorusGeometry, THREE.MeshStandardMaterial>;
  seed: number;
  gridColumn: number;
  gridRow: number;
  baseX: number;
  baseY: number;
  startX: number;
  startY: number;
  emergedAt: number | null;
};

const getGridPositions = (generation: number) => {
  let positions = [{ column: 0, row: 0 }];

  for (let step = 1; step <= generation; step += 1) {
    positions = positions.flatMap(({ column, row }) => step % 2 === 1
      ? [{ column: column * 2, row }, { column: column * 2 + 1, row }]
      : [{ column, row: row * 2 }, { column, row: row * 2 + 1 }]);
  }

  return positions;
};

const updateRodGeometry = (
  geometry: THREE.BufferGeometry,
  length: number,
  radius: number,
  constriction: number,
) => {
  const positions = geometry.getAttribute("position") as THREE.BufferAttribute;

  for (let ring = 0; ring <= LONGITUDINAL_SEGMENTS; ring += 1) {
    const t = (ring / LONGITUDINAL_SEGMENTS) * 2 - 1;
    const capRatio = Math.max(0, (Math.abs(t) - 0.66) / 0.34);
    const capScale = Math.sqrt(Math.max(0.01, 1 - capRatio * capRatio));
    const neckScale = 1 - constriction * 0.97 * Math.exp(-((t / 0.17) ** 2));
    const ringRadius = radius * capScale * neckScale;
    const x = t * length * 0.5;

    for (let segment = 0; segment <= RADIAL_SEGMENTS; segment += 1) {
      const angle = (segment / RADIAL_SEGMENTS) * Math.PI * 2;
      const index = ring * (RADIAL_SEGMENTS + 1) + segment;
      positions.setXYZ(
        index,
        x,
        Math.cos(angle) * ringRadius,
        Math.sin(angle) * ringRadius,
      );
    }
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
};

const createRodGeometry = () => {
  const geometry = new THREE.BufferGeometry();
  const vertexCount = (LONGITUDINAL_SEGMENTS + 1) * (RADIAL_SEGMENTS + 1);
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(vertexCount * 3), 3));

  const indices: number[] = [];
  for (let ring = 0; ring < LONGITUDINAL_SEGMENTS; ring += 1) {
    for (let segment = 0; segment < RADIAL_SEGMENTS; segment += 1) {
      const a = ring * (RADIAL_SEGMENTS + 1) + segment;
      const b = a + RADIAL_SEGMENTS + 1;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  geometry.setIndex(indices);
  updateRodGeometry(geometry, 1.85, 0.34, 0);
  return geometry;
};

const createTube = (
  points: THREE.Vector3[],
  color: THREE.ColorRepresentation,
  radius: number,
  segments = 28,
) => {
  const curve = new THREE.CatmullRomCurve3(points);
  const geometry = new THREE.TubeGeometry(curve, segments, radius, 6, false);
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.42,
    metalness: 0.08,
  });
  return new THREE.Mesh(geometry, material);
};

const createBacterium = (isDark: boolean, seed: number): BacteriumVisual => {
  const group = new THREE.Group();
  const bodyGeometry = createRodGeometry();
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: isDark ? "#80d88e" : "#46a968",
    roughness: 0.3,
    metalness: 0.03,
    clearcoat: 0.92,
    clearcoatRoughness: 0.18,
    transmission: 0.12,
    opacity: 0.78,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const dna = createTube(
    [
      new THREE.Vector3(-0.62, 0.02, 0.28),
      new THREE.Vector3(-0.43, 0.16, 0.27),
      new THREE.Vector3(-0.22, -0.13, 0.29),
      new THREE.Vector3(0, 0.11, 0.31),
      new THREE.Vector3(0.22, -0.14, 0.29),
      new THREE.Vector3(0.43, 0.14, 0.27),
      new THREE.Vector3(0.62, -0.02, 0.28),
    ],
    isDark ? "#126c85" : "#155e75",
    0.023,
    32,
  );
  dna.material.transparent = true;
  dna.material.depthWrite = false;
  group.add(dna);

  const daughterDna = [
    createTube(
      [
        new THREE.Vector3(-0.82, 0.02, 0.28),
        new THREE.Vector3(-0.7, 0.13, 0.29),
        new THREE.Vector3(-0.55, -0.11, 0.29),
        new THREE.Vector3(-0.4, 0.02, 0.28),
      ],
      isDark ? "#126c85" : "#155e75",
      0.022,
      16,
    ),
    createTube(
      [
        new THREE.Vector3(0.4, 0.02, 0.28),
        new THREE.Vector3(0.55, 0.13, 0.29),
        new THREE.Vector3(0.7, -0.11, 0.29),
        new THREE.Vector3(0.82, 0.02, 0.28),
      ],
      isDark ? "#126c85" : "#155e75",
      0.022,
      16,
    ),
  ];
  daughterDna.forEach((strand) => {
    strand.material.transparent = true;
    strand.material.depthWrite = false;
    strand.material.opacity = 0;
    group.add(strand);
  });

  const ribosomeMaterial = new THREE.MeshStandardMaterial({
    color: isDark ? "#356b44" : "#286542",
    roughness: 0.55,
  });
  const ribosomePositions: Array<[number, number, number]> = [
    [-0.62, 0.14, 0.22], [-0.45, -0.18, 0.24], [-0.19, 0.2, 0.23],
    [0.09, -0.21, 0.24], [0.34, 0.18, 0.23], [0.59, -0.14, 0.22],
  ];
  ribosomePositions.forEach(([x, y, z], index) => {
    const granule = new THREE.Mesh(
      new THREE.SphereGeometry(index % 2 === 0 ? 0.045 : 0.035, 10, 8),
      ribosomeMaterial.clone(),
    );
    granule.position.set(x, y, z);
    group.add(granule);
  });
  ribosomeMaterial.dispose();

  const piliMaterial = isDark ? "#3d8251" : "#377d4b";
  [
    [[-0.5, 0.24, 0.06], [-0.55, 0.4, 0.13], [-0.48, 0.51, 0.2]],
    [[-0.05, 0.31, 0.04], [-0.02, 0.48, 0.12], [0.08, 0.55, 0.2]],
    [[0.45, 0.24, 0.06], [0.53, 0.4, 0.14], [0.49, 0.52, 0.2]],
    [[0.2, -0.29, 0.04], [0.25, -0.44, 0.12], [0.18, -0.52, 0.2]],
  ].forEach((points) => {
    group.add(createTube(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)), piliMaterial, 0.012, 10));
  });

  const flagellum = createTube(
    [
      new THREE.Vector3(0.86, -0.02, -0.05),
      new THREE.Vector3(1.05, -0.13, -0.12),
      new THREE.Vector3(1.22, 0.12, -0.18),
      new THREE.Vector3(1.42, -0.18, -0.23),
      new THREE.Vector3(1.64, 0.03, -0.28),
      new THREE.Vector3(1.82, -0.19, -0.3),
    ],
    isDark ? "#66b981" : "#428c5a",
    0.018,
    32,
  );
  group.add(flagellum);

  const septumMaterial = new THREE.MeshStandardMaterial({
    color: isDark ? "#ffe28a" : "#b7791f",
    emissive: isDark ? "#8c5c17" : "#f1c36d",
    emissiveIntensity: 0.28,
    roughness: 0.35,
    transparent: true,
    opacity: 0,
  });
  const septum = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.035, 10, 36), septumMaterial);
  septum.rotation.y = Math.PI / 2;
  septum.position.z = 0.04;
  septum.visible = false;
  group.add(septum);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1, 32),
    new THREE.MeshBasicMaterial({
      color: isDark ? "#000000" : "#476b50",
      transparent: true,
      opacity: isDark ? 0.24 : 0.13,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, -0.43, 0);
  shadow.scale.set(1.16, 0.35, 1);
  group.add(shadow);

  return {
    group,
    bodyGeometry,
    dna,
    daughterDna,
    septum,
    seed,
    gridColumn: 0,
    gridRow: 0,
    baseX: 0,
    baseY: 0,
    startX: 0,
    startY: 0,
    emergedAt: null,
  };
};

const disposeVisuals = (visuals: BacteriumVisual[]) => {
  visuals.forEach(({ group }) => {
    group.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => material.dispose());
    });
  });
};

const BacteriaStage = ({
  generation,
  dividing,
  isDark,
  unavailableCopy,
}: {
  generation: number;
  dividing: boolean;
  isDark: boolean;
  unavailableCopy: string;
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visualsRef = useRef<BacteriumVisual[]>([]);
  const populationRef = useRef(0);
  const generationRef = useRef(generation);
  const replaceVisualsRef = useRef<(count: number) => void>(() => {});
  const updateLayoutRef = useRef<() => void>(() => {});
  const dividingRef = useRef(dividing);
  const divisionStartedAtRef = useRef<number | null>(null);
  const [rendererUnavailable, setRendererUnavailable] = useState(false);

  dividingRef.current = dividing;
  generationRef.current = generation;

  useEffect(() => {
    if (dividing) divisionStartedAtRef.current = performance.now();
    else divisionStartedAtRef.current = null;
  }, [dividing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    } catch (error) {
      console.error("Unable to initialize the bacteria 3D preview.", error);
      setRendererUnavailable(true);
      return;
    }
    setRendererUnavailable(false);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDark ? "#081a16" : "#eef8f0");
    scene.add(new THREE.HemisphereLight(0xe8fff0, 0x42694c, 2.1));

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(3.5, 6, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x82e8ff, 1.15);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const camera = new THREE.OrthographicCamera(-2, 2, 1, -1, 0.1, 60);
    camera.position.set(0, 3.6, 12);
    camera.lookAt(0, 0, 0);
    const updateLayout = () => {
      const width = Math.max(stage.clientWidth, 1);
      const height = Math.max(stage.clientHeight, 1);
      const aspect = width / height;
      renderer.setSize(width, height, false);

      const count = visualsRef.current.length;
      const currentGeneration = Math.round(Math.log2(count));
      const columns = 2 ** Math.ceil(currentGeneration / 2);
      const rows = 2 ** Math.floor(currentGeneration / 2);
      const spacingX = 3.2;
      const spacingY = 1.2;
      const worldWidth = (columns - 1) * spacingX + 4;
      const worldHeight = (rows - 1) * spacingY + 1.8;
      const viewHeight = Math.max(worldHeight * 1.28, (worldWidth / aspect) * 1.2);
      const gridPositions = getGridPositions(currentGeneration);

      camera.left = -(viewHeight * aspect) / 2;
      camera.right = (viewHeight * aspect) / 2;
      camera.top = viewHeight / 2;
      camera.bottom = -viewHeight / 2;
      camera.updateProjectionMatrix();

      visualsRef.current.forEach((visual, index) => {
        const gridPosition = gridPositions[index];
        if (!gridPosition) throw new Error("A bacterium must have a position in the simulation grid.");
        visual.gridColumn = gridPosition.column;
        visual.gridRow = gridPosition.row;
        visual.baseX = (visual.gridColumn - (columns - 1) / 2) * spacingX;
        visual.baseY = ((rows - 1) / 2 - visual.gridRow) * spacingY;
        visual.group.position.set(visual.baseX, visual.baseY, 0);
      });
    };
    updateLayoutRef.current = updateLayout;

    replaceVisualsRef.current = (count) => {
      if (populationRef.current === count) return;
      const previousPositions = visualsRef.current.map(({ baseX, baseY }) => ({ x: baseX, y: baseY }));
      const previousCount = visualsRef.current.length;
      const currentGeneration = Math.round(Math.log2(count));
      const gridPositions = getGridPositions(currentGeneration);
      disposeVisuals(visualsRef.current);
      visualsRef.current.forEach(({ group }) => scene.remove(group));
      visualsRef.current = Array.from({ length: count }, (_, index) => {
        const gridPosition = gridPositions[index];
        if (!gridPosition) throw new Error("A bacterium must have a position in the simulation grid.");
        const visual = createBacterium(isDark, index);
        visual.gridColumn = gridPosition.column;
        visual.gridRow = gridPosition.row;
        scene.add(visual.group);
        return visual;
      });
      populationRef.current = count;
      updateLayout();
      if (count > previousCount && previousCount > 0) {
        const emergedAt = performance.now();
        visualsRef.current.forEach((visual, index) => {
          const parent = previousPositions[Math.floor(index / 2)];
          if (!parent) throw new Error("A daughter bacterium must have a parent cell.");
          const splitOffset = index % 2 === 0 ? -0.62 : 0.62;
          visual.startX = parent.x + splitOffset;
          visual.startY = parent.y;
          visual.emergedAt = emergedAt;
          visual.group.position.set(visual.startX, visual.startY, 0);
          visual.group.scale.setScalar(0.76);
        });
      }
    };
    replaceVisualsRef.current(2 ** generationRef.current);

    let animationFrame = 0;
    const renderFrame = (now: number) => {
      animationFrame = window.requestAnimationFrame(renderFrame);
      const dividingNow = dividingRef.current;
      const startedAt = divisionStartedAtRef.current;
      const progress = dividingNow && startedAt !== null
        ? Math.min((now - startedAt) / (DIVISION_DURATION_MS - SEPARATION_HOLD_MS), 1)
        : 0;
      const grow = Math.min(progress / 0.56, 1);
      const neck = Math.max(0, Math.min((progress - 0.28) / 0.68, 1));
      const smoothNeck = neck * neck * (3 - 2 * neck);
      const dnaProgress = Math.max(0, Math.min((progress - 0.12) / 0.52, 1));
      const smoothDnaProgress = dnaProgress * dnaProgress * (3 - 2 * dnaProgress);

      visualsRef.current.forEach((visual) => {
        if (dividingNow) {
          updateRodGeometry(visual.bodyGeometry, 1.85 + grow * 0.8, 0.34, smoothNeck);
          visual.septum.visible = smoothNeck > 0.06;
          visual.septum.material.opacity = Math.min(smoothNeck * 1.25, 1);
          visual.septum.scale.setScalar(1 - smoothNeck * 0.72);
          visual.dna.material.opacity = 1 - smoothDnaProgress;
          visual.daughterDna.forEach((strand, index) => {
            strand.material.opacity = smoothDnaProgress;
            strand.position.x = (index === 0 ? -1 : 1) * smoothDnaProgress * 0.12;
          });
        } else {
          visual.septum.visible = false;
          visual.dna.material.opacity = 1;
          visual.daughterDna.forEach((strand) => {
            strand.material.opacity = 0;
            strand.position.x = 0;
          });
        }

        const emergence = visual.emergedAt === null
          ? 1
          : Math.min((now - visual.emergedAt) / DAUGHTER_SETTLE_MS, 1);
        const easedEmergence = 1 - (1 - emergence) ** 3;
        if (emergence >= 1) visual.emergedAt = null;
        visual.group.position.x = visual.startX + (visual.baseX - visual.startX) * easedEmergence;
        visual.group.position.y = visual.startY + (visual.baseY - visual.startY) * easedEmergence
          + Math.sin(now * 0.0016 + visual.seed) * 0.035;
        visual.group.scale.setScalar(0.76 + 0.24 * easedEmergence);
        visual.group.rotation.y = Math.sin(now * 0.00055 + visual.seed) * 0.11;
        visual.group.rotation.z = dividingNow ? 0 : Math.sin(now * 0.001 + visual.seed) * 0.018;
      });
      renderer.render(scene, camera);
    };

    const resizeObserver = typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(updateLayout);
    resizeObserver?.observe(stage);
    window.addEventListener("resize", updateLayout);
    updateLayout();
    animationFrame = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateLayout);
      disposeVisuals(visualsRef.current);
      visualsRef.current = [];
      populationRef.current = 0;
      renderer.dispose();
      replaceVisualsRef.current = () => {};
      updateLayoutRef.current = () => {};
    };
  }, [isDark]);

  useEffect(() => {
    replaceVisualsRef.current(2 ** generation);
    updateLayoutRef.current();
  }, [generation]);

  return (
    <div
      ref={stageRef}
      className={`relative h-44 overflow-hidden rounded-xl border sm:h-52 ${
        isDark ? "border-emerald-900/60 bg-[#081a16]" : "border-emerald-200 bg-[#eef8f0]"
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      {rendererUnavailable && (
        <p role="status" className={`absolute inset-0 flex items-center justify-center px-4 text-center text-sm ${
          isDark ? "text-slate-300" : "text-slate-600"
        }`}>
          {unavailableCopy}
        </p>
      )}
    </div>
  );
};

const BacteriaDivisionAnimation = ({ isDark }: { isDark: boolean }) => {
  const { language } = useLanguage();
  const copy = bacteriaAnimationCopy[language];
  const [generation, setGeneration] = useState(0);
  const [dividing, setDividing] = useState(false);
  const divisionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const population = 2 ** generation;
  const atMaximum = generation >= MAX_BACTERIA_GENERATION;

  useEffect(() => () => {
    if (divisionTimer.current) clearTimeout(divisionTimer.current);
  }, []);

  const divide = () => {
    if (dividing || atMaximum) return;
    playPopSound();
    setDividing(true);
    divisionTimer.current = setTimeout(() => {
      setGeneration((current) => Math.min(current + 1, MAX_BACTERIA_GENERATION));
      setDividing(false);
      divisionTimer.current = null;
    }, DIVISION_DURATION_MS);
  };

  const reset = () => {
    if (divisionTimer.current) clearTimeout(divisionTimer.current);
    divisionTimer.current = null;
    setGeneration(0);
    setDividing(false);
    playPopSound();
  };

  return (
    <section
      className={`w-full rounded-2xl border p-4 shadow-xl ${
        isDark
          ? "border-emerald-400/30 bg-slate-950/85 text-white shadow-emerald-950/30"
          : "border-emerald-200 bg-white text-slate-800 shadow-emerald-900/10"
      }`}
      aria-labelledby="bacteria-division-title"
    >
      <div className="text-center">
        <h3 id="bacteria-division-title" className={`font-display text-base font-bold ${
          isDark ? "text-emerald-100" : "text-emerald-800"
        }`}>
          {copy.title}
        </h3>
        <p className={`mx-auto mt-1 max-w-xl font-body text-xs leading-relaxed ${
          isDark ? "text-slate-300" : "text-slate-600"
        }`}>
          {copy.description}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          { label: copy.generation, value: generation, color: isDark ? "text-emerald-200" : "text-emerald-800" },
          {
            label: copy.elapsed,
            value: <>{generation * 15} <span className="text-xs font-medium">{copy.minutes}</span></>,
            color: isDark ? "text-cyan-200" : "text-cyan-800",
          },
          { label: copy.population, value: population, color: isDark ? "text-amber-200" : "text-amber-800" },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            className={`rounded-lg border px-2 py-2 ${
              isDark ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"
            }`}
          >
            <p className={`text-[10px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
            <p className={`mt-1 text-lg font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <p className={`mt-3 text-center font-mono text-sm font-bold ${
        isDark ? "text-white" : "text-slate-900"
      }`} aria-live="polite">
        <InlineMath math={`2^{${generation}} = ${population}`} />
      </p>

      <div className="my-3">
        <BacteriaStage
          generation={generation}
          dividing={dividing}
          isDark={isDark}
          unavailableCopy={copy.rendererUnavailable}
        />
      </div>

      <div className="flex flex-col justify-center gap-2 sm:flex-row">
        <button
          type="button"
          onClick={divide}
          disabled={dividing || atMaximum}
          className="rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {dividing ? copy.dividing : atMaximum ? copy.maximum : copy.divide(population, population * 2)}
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={generation === 0 && !dividing}
          className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            isDark
              ? "border-slate-500/60 bg-slate-800 text-slate-100 hover:bg-slate-700"
              : "border-slate-300 bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          {copy.reset}
        </button>
      </div>

      <p className={`mt-3 text-center text-xs leading-relaxed ${
        isDark ? "text-slate-400" : "text-slate-600"
      }`}>
        {copy.caption}
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: MAX_BACTERIA_GENERATION + 1 }, (_, step) => (
          <span
            key={step}
            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors ${
              step === generation
                ? isDark
                  ? "border-emerald-300 bg-emerald-400/20 text-emerald-100"
                  : "border-emerald-600 bg-emerald-100 text-emerald-800"
                : isDark
                  ? "border-slate-700 bg-slate-900 text-slate-500"
                  : "border-slate-200 bg-slate-100 text-slate-500"
            }`}
          >
            {2 ** step}
          </span>
        ))}
      </div>
    </section>
  );
};

export default BacteriaDivisionAnimation;
