const PRODUCT_VISUAL_CONFIG = {
  "Pet Shampoo": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjgUjSxj79kbANPfIS5oabmIusaGZWQ4siLEhqOMazcLUeVNahuvVInnM8CB0dps8&s=10&ec=122345806",
    effect: "shampoo",
    color: "#38bdf8",
  },
  "Fur Conditioner": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwjhOUxsKruAXgB3RyCjfNdQeJE-NOf9TTx2SngWmaQ&s=10",
    effect: "conditioner",
    color: "#2dd4bf",
  },
  "Pet Powder": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEJq51-MXcWEofatK7X_4ePmH3EGE1wxtncTwpPIN8sg&s",
    effect: "powder",
    color: "#f8fafc",
  },
  "Dog Cologne": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGwJX8xSuI-FyL4SqXrALFqfuRe5_Nl6DJbf0nvxcmXQ&s=10",
    effect: "cologne",
    color: "#3b82f6",
  },
  "Paw Balm": {
    image: "https://static.vecteezy.com/system/resources/previews/050/611/661/non_2x/illustration-of-paw-wax-tin-for-dogs-in-flat-cartoon-style-pet-care-product-for-moisturizing-and-protecting-dog-paws-perfect-for-grooming-healthcare-and-pet-product-designs-vector.jpg",
    effect: "balm",
    color: "#86efac",
  },
  "Dog Sneakers": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvR9cKF6vios_dlK5sNB9Cz3xrh4ZpUaoqq3aCNnWlsw&s=10",
    effect: "sneakers",
    color: "#60a5fa",
  },
  "Pet Boots": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvnv3hO-VNuQ6W5rcemhv17kRxepiI1TYN4PVqp3Nk6Q&s=10",
    effect: "boots",
    color: "#475569",
  },
  "Denim Jacket": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc8YGOpHz3IqH6Q51DbNLzxfghajeq1jq48j2DfqoFqQ&s",
    effect: "jacket",
    color: "#2b4c7e",
  },
  "Dog Hoodie": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrgfpDbOONp9PRRMdiDu_ppX-hcgWRdoy15ZpOvdRCNg&s=10",
    effect: "hoodie",
    color: "#facc15",
    accentColor: "#1d4ed8",
  },
  "Pet Polo Shirt": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtl2GLUyVCw_1R4LVSYqLStjpQoo6tGDVlIaJiKsJHFw&s=10",
    effect: "polo",
    color: "#dc2626",
    accentColor: "#991b1b",
  },
  "Dog Collar": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREWGOPrnDPhpKiJHzGkMWJKL-RxrWWqdY2yOIMvjbErw&s=10",
    effect: "collar",
    color: "#2563eb",
  },
  "Pet Harness": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8VQkXkXNphpz7Fhn1S0A3iSscPa3hNbYZMbt8YEVhoA&s=10",
    effect: "harness",
    color: "#ea580c",
  },
  "Dog Leash": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTthjFWWJBG7DEsEsEJMnJXoMJBZY1t6YLnZnTClsENag&s=10",
    effect: "leash",
    color: "#2563eb",
  },
  "Pet Bandana": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD_exQ8bzEoOV95_uXHPEAMiKntWXv7X-dLGH3xdg6qw&s=10",
    effect: "bandana",
    color: "#dc2626",
  },
  "Dog Sunglasses": {
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlUciY053wohA5COTFK_es7NLSUifuBiq4fEv1NHCP-w&s=10",
    effect: "sunglasses",
    color: "#4f46e5",
  },
};

const FALLBACK_DOG_IMG =
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=600&q=80";

const FALLBACK_PRODUCTS = [
  { id: 1, name: "Pet Shampoo", category: "Grooming", priceCentavos: 22000, stock: 25, description: "Gentle daily wash for clean, soft fur." },
  { id: 2, name: "Fur Conditioner", category: "Grooming", priceCentavos: 24000, stock: 20, description: "Smoothing rinse that helps detangle coats." },
  { id: 3, name: "Pet Powder", category: "Grooming", priceCentavos: 15000, stock: 30, description: "Light dusting powder for fresh between-bath care." },
  { id: 4, name: "Dog Cologne", category: "Grooming", priceCentavos: 18000, stock: 25, description: "Mild, pet-friendly scent for daily outings." },
  { id: 5, name: "Paw Balm", category: "Care", priceCentavos: 19500, stock: 22, description: "Moisturizing balm for dry or rough paw pads." },
  { id: 6, name: "Dog Sneakers", category: "Footwear", priceCentavos: 55000, stock: 15, description: "Breathable walk sneakers with gripped soles." },
  { id: 7, name: "Pet Boots", category: "Footwear", priceCentavos: 62000, stock: 15, description: "Sturdy ankle boots for wet or rough pavement." },
  { id: 8, name: "Denim Jacket", category: "Apparel", priceCentavos: 78000, stock: 12, description: "Classic pet denim jacket with easy snap closure." },
  { id: 9, name: "Dog Hoodie", category: "Apparel", priceCentavos: 65000, stock: 18, description: "Cozy fleece hoodie for cool mornings and errands." },
  { id: 10, name: "Pet Polo Shirt", category: "Apparel", priceCentavos: 48000, stock: 20, description: "Smart casual knit polo for stylish strolls." },
  { id: 11, name: "Dog Collar", category: "Walk Gear", priceCentavos: 26000, stock: 30, description: "Everyday adjustable collar with secure buckle." },
  { id: 12, name: "Pet Harness", category: "Walk Gear", priceCentavos: 45000, stock: 20, description: "Chest-friendly harness for balanced walking control." },
  { id: 13, name: "Dog Leash", category: "Walk Gear", priceCentavos: 32000, stock: 25, description: "Durable lead with comfortable handle and clip." },
  { id: 14, name: "Pet Bandana", category: "Accessories", priceCentavos: 14000, stock: 35, description: "Lightweight neck bandana for casual style." },
  { id: 15, name: "Dog Sunglasses", category: "Accessories", priceCentavos: 35000, stock: 16, description: "Fun tinted eyewear for sunny photo walks." },
];

const GROOMING_EFFECTS = new Set(["shampoo", "conditioner", "powder", "cologne", "balm"]);

const state = {
  products: FALLBACK_PRODUCTS.map((item) => ({
    ...item,
    startingStock: item.stock,
  })),
  basket: new Map(),
  isSubmitting: false,
  activePreviewProductId: null,
  oneShotGrooming: null,
  groomingTimeoutId: null,
};

const threeDog = {
  scene: null,
  camera: null,
  renderer: null,
  dogGroup: null,
  headGroup: null,
  tail: null,
  paws: [],
  pawShineRings: [],
  outfitGroup: null,
  outfitCoat: null,
  outfitBluePanel: null,
  outfitCollarLeft: null,
  outfitCollarRight: null,
  outfitHemTrim: null,
  outfitButtons: [],
  outfitHood: null,
  sleeveMeshes: [],
  collarGroup: null,
  collarMesh: null,
  collarBuckle: null,
  collarBoneTag: null,
  harnessGroup: null,
  harnessCoatMat: null,
  leashLine: null,
  bandanaGroup: null,
  bandanaNeckRing: null,
  bandanaFlap: null,
  bandanaKnotL: null,
  bandanaKnotR: null,
  sunglassesGroup: null,
  shoeGroups: [],
  shampooBottleGroup: null,
  bottleLabelMesh: null,
  bottleCapMesh: null,
  cologneBottleGroup: null,
  cologneBottleBody: null,
  cologneSprayCap: null,
  foamBlobs: [],
  powderClouds: [],
  cologneMistParticles: [],
  hoverYaw: 0,
  targetHoverYaw: 0,
  dragYaw: 0,
  isDragging: false,
  lastPointerX: 0,
  excitedTimer: 0,
};

function getProductImage(itemName) {
  return PRODUCT_VISUAL_CONFIG[itemName]?.image || FALLBACK_DOG_IMG;
}

function getProductEffectKey(item) {
  if (!item) return "";
  const cfgEffect = PRODUCT_VISUAL_CONFIG[item.name]?.effect;
  if (cfgEffect) return String(cfgEffect).toLowerCase();

  const lower = (item.name || "").toLowerCase();
  if (lower.includes("shampoo")) return "shampoo";
  if (lower.includes("conditioner")) return "conditioner";
  if (lower.includes("powder")) return "powder";
  if (lower.includes("cologne")) return "cologne";
  if (lower.includes("balm")) return "balm";
  if (lower.includes("sneakers")) return "sneakers";
  if (lower.includes("boots")) return "boots";
  if (lower.includes("jacket")) return "jacket";
  if (lower.includes("hoodie")) return "hoodie";
  if (lower.includes("polo")) return "polo";
  if (lower.includes("collar")) return "collar";
  if (lower.includes("harness")) return "harness";
  if (lower.includes("leash")) return "leash";
  if (lower.includes("bandana")) return "bandana";
  if (lower.includes("sunglasses")) return "sunglasses";
  return "";
}

function isOneShotGroomingEffect(eff) {
  return GROOMING_EFFECTS.has(eff);
}

function parseHexColor(val, fallbackHex) {
  if (typeof val === "string" && val.startsWith("#")) {
    const parsed = parseInt(val.slice(1), 16);
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (typeof val === "number") return val;
  return fallbackHex;
}

function resolveProductHexColor(item, fallbackHex) {
  if (!item) return fallbackHex;
  return parseHexColor(PRODUCT_VISUAL_CONFIG[item.name]?.color, fallbackHex);
}

function resolveProductAccentColor(item, fallbackHex) {
  if (!item) return fallbackHex;
  return parseHexColor(PRODUCT_VISUAL_CONFIG[item.name]?.accentColor, fallbackHex);
}

function triggerOneShotGrooming(item) {
  if (!item) return;
  if (state.groomingTimeoutId) {
    clearTimeout(state.groomingTimeoutId);
    state.groomingTimeoutId = null;
  }
  state.oneShotGrooming = {
    item,
    effect: getProductEffectKey(item),
    startedAt: Date.now(),
  };
  renderDogPreview();

  state.groomingTimeoutId = setTimeout(() => {
    state.oneShotGrooming = null;
    state.groomingTimeoutId = null;
    renderDogPreview();
  }, 2400);
}

function formatPesoFromCentavos(centavos) {
  const pesos = (Number(centavos) || 0) / 100;
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(pesos);
}

function getPriceCentavos(item) {
  if (typeof item.priceCentavos === "number") return item.priceCentavos;
  if (typeof item.price_centavos === "number") return item.price_centavos;
  if (typeof item.price === "number") return Math.round(item.price * 100);
  return 0;
}

function getProductById(id) {
  const key = String(id);
  return (
    state.products.find((p) => String(p.id) === key) ||
    FALLBACK_PRODUCTS.find((p) => String(p.id) === key)
  );
}

function showMessage(text, isError = false) {
  const el = document.getElementById("status-msg");
  if (!el) return;
  el.textContent = text || "";
  el.classList.toggle("error", Boolean(isError));
}

function buildDetailedShoeGroup(THREE) {
  const shoeGroup = new THREE.Group();

  const darkOutsoleMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 });
  const whiteMidsoleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
  const upperMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.55 });
  const strapMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 });

  const outsole = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.03, 0.19), darkOutsoleMat);
  outsole.position.set(0.05, -0.26, 0);
  shoeGroup.add(outsole);

  const midsole = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.045, 0.2), whiteMidsoleMat);
  midsole.position.set(0.05, -0.225, 0);
  shoeGroup.add(midsole);

  const upperRear = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.125, 0.14, 16), upperMat);
  upperRear.position.set(0.02, -0.145, 0);
  shoeGroup.add(upperRear);

  const upperToe = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 16), upperMat);
  upperToe.scale.set(1.18, 0.72, 0.96);
  upperToe.position.set(0.11, -0.175, 0);
  shoeGroup.add(upperToe);

  const strap = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.038, 0.225), strapMat);
  strap.position.set(0.03, -0.135, 0);
  shoeGroup.add(strap);

  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 10, 18), whiteMidsoleMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.set(0.02, -0.08, 0);
  shoeGroup.add(cuff);

  shoeGroup.visible = false;
  return {
    group: shoeGroup,
    upperMat,
    strapMat,
    midsoleMat: whiteMidsoleMat,
    cuff,
  };
}

function initThreeCartoonDog() {
  const wrap = document.getElementById("three-dog-canvas-wrap");
  if (!wrap || typeof window.THREE === "undefined") return;

  const THREE = window.THREE;
  const width = Math.max(240, wrap.clientWidth || 292);
  const height = Math.max(240, wrap.clientHeight || 292);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
  camera.position.set(2.15, 1.72, 4.35);
  camera.lookAt(0.05, 0.85, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  wrap.innerHTML = "";
  wrap.appendChild(renderer.domElement);

  window.addEventListener("resize", () => {
    const nextW = Math.max(240, wrap.clientWidth || 292);
    const nextH = Math.max(240, wrap.clientHeight || 292);
    camera.aspect = nextW / nextH;
    camera.updateProjectionMatrix();
    renderer.setSize(nextW, nextH);
  });

  scene.add(new THREE.HemisphereLight(0xfff9ef, 0xb89b72, 1.15));

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.45);
  keyLight.position.set(3.5, 5.5, 4.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xdceeff, 0.75);
  rimLight.position.set(-3.5, 2.5, -2.5);
  scene.add(rimLight);

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.15, 32),
    new THREE.MeshBasicMaterial({ color: 0x3a2e22, transparent: true, opacity: 0.16 })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.set(0.05, 0.01, 0);
  scene.add(shadowDisc);

  const dogGroup = new THREE.Group();
  dogGroup.scale.set(1.0, 1.0, 1.0);
  scene.add(dogGroup);

  const goldenFur = new THREE.MeshStandardMaterial({ color: 0xd99245, roughness: 0.62 });
  const warmCream = new THREE.MeshStandardMaterial({ color: 0xfbf3e4, roughness: 0.68 });
  const richBrown = new THREE.MeshStandardMaterial({ color: 0x7b431c, roughness: 0.65 });
  const noseBlack = new THREE.MeshStandardMaterial({ color: 0x1e1814, roughness: 0.28 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 0.72, 16, 24), goldenFur);
  torso.rotation.z = Math.PI / 2;
  torso.position.set(-0.02, 0.68, 0);
  dogGroup.add(torso);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 24), warmCream);
  chest.scale.set(0.95, 1.05, 0.92);
  chest.position.set(0.42, 0.74, 0);
  dogGroup.add(chest);

  const hip = new THREE.Mesh(new THREE.SphereGeometry(0.43, 24, 24), goldenFur);
  hip.position.set(-0.42, 0.68, 0);
  dogGroup.add(hip);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.36, 20), goldenFur);
  neck.position.set(0.5, 1.02, 0);
  neck.rotation.z = -0.35;
  dogGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0.68, 1.34, 0);
  dogGroup.add(headGroup);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.46, 28, 28), goldenFur);
  cranium.scale.set(1.04, 0.98, 0.96);
  headGroup.add(cranium);

  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 18), warmCream);
  cheekL.position.set(0.34, -0.09, 0.13);
  const cheekR = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 18), warmCream);
  cheekR.position.set(0.34, -0.09, -0.13);
  const muzzleTop = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.18, 12, 16), warmCream);
  muzzleTop.rotation.z = Math.PI / 2;
  muzzleTop.position.set(0.42, -0.05, 0);
  headGroup.add(cheekL, cheekR, muzzleTop);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 18), noseBlack);
  nose.scale.set(0.85, 0.78, 1.1);
  nose.position.set(0.58, 0.01, 0);
  headGroup.add(nose);

  const tongue = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.045, 0.08, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0xf47280, roughness: 0.4 })
  );
  tongue.position.set(0.47, -0.21, 0.04);
  tongue.rotation.z = -0.45;
  headGroup.add(tongue);

  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), noseBlack);
  eyeL.position.set(0.37, 0.14, 0.21);
  const gleamL = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), eyeWhiteMat);
  gleamL.position.set(0.42, 0.16, 0.23);

  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), noseBlack);
  eyeR.position.set(0.37, 0.14, -0.21);
  const gleamR = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), eyeWhiteMat);
  gleamR.position.set(0.42, 0.16, -0.19);
  headGroup.add(eyeL, gleamL, eyeR, gleamR);

  const earGeo = new THREE.CapsuleGeometry(0.11, 0.34, 10, 16);
  const earL = new THREE.Mesh(earGeo, richBrown);
  earL.scale.set(0.75, 1, 1.25);
  earL.position.set(-0.04, -0.02, 0.45);
  earL.rotation.set(0.28, 0, -0.15);

  const earR = new THREE.Mesh(earGeo, richBrown);
  earR.scale.set(0.75, 1, 1.25);
  earR.position.set(-0.04, -0.02, -0.45);
  earR.rotation.set(-0.28, 0, -0.15);
  headGroup.add(earL, earR);

  // 3D Sunglasses
  const sunglassesGroup = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.2, metalness: 0.45 });
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.1, metalness: 0.65 });
  const lensL = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.145, 0.2), lensMat);
  lensL.position.set(0.46, 0.14, 0.21);
  const rimL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.165, 0.22), frameMat);
  rimL.position.set(0.455, 0.14, 0.21);
  const lensR = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.145, 0.2), lensMat);
  lensR.position.set(0.46, 0.14, -0.21);
  const rimR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.165, 0.22), frameMat);
  rimR.position.set(0.455, 0.14, -0.21);
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.038, 0.24), frameMat);
  bridge.position.set(0.46, 0.165, 0);
  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.025), frameMat);
  armL.position.set(0.28, 0.16, 0.31);
  const armR = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.025), frameMat);
  armR.position.set(0.28, 0.16, -0.31);
  sunglassesGroup.add(rimL, lensL, rimR, lensR, bridge, armL, armR);
  sunglassesGroup.visible = false;
  headGroup.add(sunglassesGroup);

  const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.44, 10, 14), richBrown);
  tail.position.set(-0.78, 0.98, 0);
  tail.rotation.z = 0.68;
  dogGroup.add(tail);

  const legGeo = new THREE.CapsuleGeometry(0.105, 0.34, 10, 14);
  const pawTipGeo = new THREE.SphereGeometry(0.125, 14, 14);
  const pawCoords = [
    [0.38, 0.25, 0.25],
    [0.38, 0.25, -0.25],
    [-0.38, 0.25, 0.25],
    [-0.38, 0.25, -0.25],
  ];
  const paws = [];
  const pawShineRings = [];
  const shoeGroups = [];

  pawCoords.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, goldenFur);
    leg.position.set(x, y, z);
    dogGroup.add(leg);
    paws.push(leg);

    const pawTip = new THREE.Mesh(pawTipGeo, warmCream);
    pawTip.scale.set(1.25, 0.72, 1.0);
    pawTip.position.set(0.04, -0.2, 0);
    leg.add(pawTip);

    const shineMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x86efac,
      emissiveIntensity: 0.9,
      roughness: 0.08,
      metalness: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    const shineDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.018, 20), shineMat);
    shineDisc.position.set(0.04, -0.245, 0);
    shineDisc.visible = false;
    leg.add(shineDisc);
    pawShineRings.push(shineDisc);

    const shoeParts = buildDetailedShoeGroup(THREE);
    leg.add(shoeParts.group);
    shoeGroups.push(shoeParts);
  });

  // 3D Body Apparel (Polo Shirt / Denim Jacket / Hoodie)
  const outfitGroup = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.52 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.48 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.48 });
  const buttonMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 });

  const outfitCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.495, 0.525, 0.78, 28), coatMat);
  outfitCoat.rotation.z = Math.PI / 2;
  outfitCoat.position.set(-0.02, 0.68, 0);

  const outfitBluePanel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.502, 0.508, 0.34, 28, 1, false, 0, Math.PI * 1.15),
    accentMat
  );
  outfitBluePanel.rotation.z = Math.PI / 2;
  outfitBluePanel.rotation.y = Math.PI * 0.45;
  outfitBluePanel.position.set(0.14, 0.69, 0);
  outfitBluePanel.visible = false;

  const outfitHemTrim = new THREE.Mesh(new THREE.TorusGeometry(0.515, 0.032, 12, 28), trimMat);
  outfitHemTrim.rotation.y = Math.PI / 2;
  outfitHemTrim.position.set(-0.4, 0.68, 0);

  const outfitCollarLeft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.24), trimMat);
  outfitCollarLeft.position.set(0.43, 0.99, 0.2);
  outfitCollarLeft.rotation.set(0.32, 0.25, -0.45);

  const outfitCollarRight = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.24), trimMat);
  outfitCollarRight.position.set(0.43, 0.99, -0.2);
  outfitCollarRight.rotation.set(-0.32, -0.25, -0.45);

  const outfitButtons = [];
  for (let b = 0; b < 3; b++) {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.024, 12), buttonMat);
    btn.rotation.z = Math.PI / 2;
    btn.position.set(0.47 - b * 0.04, 0.85 - b * 0.11, 0);
    outfitGroup.add(btn);
    outfitButtons.push(btn);
  }

  const outfitHood = new THREE.Mesh(new THREE.SphereGeometry(0.27, 18, 18), coatMat);
  outfitHood.position.set(0.35, 1.07, 0);
  outfitHood.visible = false;
  outfitGroup.add(outfitHood);

  const sleeveMeshes = [];
  const frontLegSleeveCoords = [
    [0.38, 0.37, 0.25],
    [0.38, 0.37, -0.25],
  ];
  frontLegSleeveCoords.forEach(([sx, sy, sz]) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.134, 0.18, 18), coatMat);
    sleeve.position.set(sx, sy, sz);
    outfitGroup.add(sleeve);
    sleeveMeshes.push(sleeve);
  });

  outfitGroup.add(
    outfitCoat,
    outfitBluePanel,
    outfitHemTrim,
    outfitCollarLeft,
    outfitCollarRight
  );
  outfitGroup.visible = false;
  dogGroup.add(outfitGroup);

  const collarGroup = new THREE.Group();
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.35,
    side: THREE.DoubleSide,
  });
  const collarMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.355, 0.375, 0.11, 36, 1, true),
    collarMat
  );
  collarMesh.rotation.z = -0.35;

  const collarBuckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.125, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.75 })
  );
  collarBuckle.position.set(0.05, 0.01, 0.375);

  const boneMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
  const collarBoneTag = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.055, 6, 10), boneMat);
  collarBoneTag.rotation.z = Math.PI / 2;
  collarBoneTag.position.set(0.14, -0.09, 0.34);

  collarGroup.add(collarMesh, collarBuckle, collarBoneTag);
  collarGroup.position.set(0.53, 1.03, 0);
  collarGroup.visible = false;
  dogGroup.add(collarGroup);

  const harnessGroup = new THREE.Group();
  const harnessMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.42 });
  const chestStrap = new THREE.Mesh(new THREE.TorusGeometry(0.525, 0.045, 12, 24), harnessMat);
  chestStrap.position.set(0.24, 0.69, 0);
  chestStrap.rotation.y = Math.PI / 2;

  const backStrap = new THREE.Mesh(new THREE.TorusGeometry(0.535, 0.042, 12, 24), harnessMat);
  backStrap.position.set(-0.18, 0.68, 0);
  backStrap.rotation.y = Math.PI / 2;

  const spineStrap = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.042, 0.14), harnessMat);
  spineStrap.position.set(0.03, 1.2, 0);

  harnessGroup.add(chestStrap, backStrap, spineStrap);
  harnessGroup.visible = false;
  dogGroup.add(harnessGroup);

  const leashCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.55, 1.03, 0.36),
    new THREE.Vector3(0.88, 0.85, 0.62),
    new THREE.Vector3(1.24, 0.64, 0.96),
  ]);
  const leashMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 });
  const leashLine = new THREE.Mesh(new THREE.TubeGeometry(leashCurve, 20, 0.022, 8, false), leashMat);
  leashLine.visible = false;
  dogGroup.add(leashLine);

  const bandanaGroup = new THREE.Group();
  const bandanaMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.48,
    side: THREE.DoubleSide,
  });

  const bandanaNeckRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.38, 0.115, 36, 1, true),
    bandanaMat
  );
  bandanaNeckRing.rotation.z = -0.35;

  const bandanaFlap = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.28, 4), bandanaMat);
  bandanaFlap.position.set(0.25, -0.14, 0.18);
  bandanaFlap.rotation.set(0.35, Math.PI / 4, Math.PI - 0.35);

  const bandanaKnotL = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 6), bandanaMat);
  bandanaKnotL.position.set(-0.08, -0.04, 0.36);
  bandanaKnotL.rotation.set(0.5, 0.2, -1.1);

  const bandanaKnotR = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.18, 6), bandanaMat);
  bandanaKnotR.position.set(-0.08, -0.04, -0.36);
  bandanaKnotR.rotation.set(-0.5, -0.2, -1.1);

  bandanaGroup.add(bandanaNeckRing, bandanaFlap, bandanaKnotL, bandanaKnotR);
  bandanaGroup.position.set(0.53, 1.02, 0);
  bandanaGroup.visible = false;
  dogGroup.add(bandanaGroup);

  const shampooBottleGroup = new THREE.Group();
  const bottleMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25 });
  const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.165, 0.38, 18), bottleMat);

  const bottleLabelMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.158, 0.162, 0.18, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, side: THREE.DoubleSide })
  );
  bottleLabelMesh.position.y = -0.01;

  const bottleCapMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.075, 0.12, 14),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
  );
  bottleCapMesh.position.y = 0.24;

  shampooBottleGroup.add(bottleBody, bottleLabelMesh, bottleCapMesh);
  shampooBottleGroup.position.set(0.22, 2.08, 0.16);
  shampooBottleGroup.rotation.z = -0.6;
  shampooBottleGroup.visible = false;
  scene.add(shampooBottleGroup);

  const cologneBottleGroup = new THREE.Group();
  const cologneGlassMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    roughness: 0.15,
    metalness: 0.2,
    transparent: true,
    opacity: 0.88,
  });
  const cologneBottleBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.34, 0.15),
    cologneGlassMat
  );

  const cologneLabel = new THREE.Mesh(
    new THREE.BoxGeometry(0.226, 0.16, 0.156),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
  );

  const cologneCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.06, 0.06, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.85 })
  );
  cologneCollar.position.y = 0.2;

  const cologneSprayCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.048, 0.07, 16),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.6 })
  );
  cologneSprayCap.position.y = 0.265;

  const nozzleTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.02, 0.04, 12),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3 })
  );
  nozzleTip.rotation.z = Math.PI / 2;
  nozzleTip.position.set(-0.055, 0.27, 0);

  cologneBottleGroup.add(
    cologneBottleBody,
    cologneLabel,
    cologneCollar,
    cologneSprayCap,
    nozzleTip
  );
  cologneBottleGroup.position.set(1.22, 1.02, 0.82);
  cologneBottleGroup.rotation.set(0.15, -0.55, 0.28);
  cologneBottleGroup.visible = false;
  scene.add(cologneBottleGroup);

  const foamMat = new THREE.MeshStandardMaterial({
    color: 0xf4fbff,
    roughness: 0.18,
    transparent: true,
    opacity: 0.92,
  });
  const foamBlobs = [];
  for (let i = 0; i < 16; i++) {
    const r = 0.08 + (i % 4) * 0.032;
    const blob = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), foamMat);
    const angle = (i / 16) * Math.PI * 2;
    blob.userData = {
      baseX: Math.cos(angle) * 0.44,
      baseY: 0.85 + (i % 4) * 0.16,
      baseZ: Math.sin(angle) * 0.38,
      phase: i * 0.55,
    };
    blob.visible = false;
    dogGroup.add(blob);
    foamBlobs.push(blob);
  }

  const powderMat = new THREE.MeshStandardMaterial({
    color: 0xfffdf8,
    roughness: 0.95,
    transparent: true,
    opacity: 0.72,
  });
  const powderClouds = [];
  for (let i = 0; i < 14; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.2 + (i % 3) * 0.075, 14, 14), powderMat);
    const a = (i / 14) * Math.PI * 2;
    puff.userData = {
      baseX: Math.cos(a) * 0.58,
      baseY: 0.68 + (i % 3) * 0.26,
      baseZ: Math.sin(a) * 0.48,
      phase: i * 0.72,
    };
    puff.visible = false;
    dogGroup.add(puff);
    powderClouds.push(puff);
  }

  const cologneMistParticles = [];
  for (let i = 0; i < 28; i++) {
    const mistMat = new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? 0x60a5fa : 0xe0f2fe,
      transparent: true,
      opacity: 0.8,
    });
    const drop = new THREE.Mesh(new THREE.SphereGeometry(0.02 + (i % 3) * 0.008, 8, 8), mistMat);
    drop.userData = {
      phase: i * 0.21,
      coneY: ((i % 7) - 3) * 0.12,
      coneZ: ((i % 5) - 2) * 0.14,
    };
    drop.visible = false;
    scene.add(drop);
    cologneMistParticles.push(drop);
  }

  wrap.addEventListener("pointermove", (e) => {
    const rect = wrap.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    threeDog.targetHoverYaw = normX * 1.45;

    if (threeDog.isDragging) {
      const dx = e.clientX - threeDog.lastPointerX;
      threeDog.lastPointerX = e.clientX;
      threeDog.dragYaw += dx * 0.018;
    }
  });

  wrap.addEventListener("pointerdown", (e) => {
    threeDog.isDragging = true;
    threeDog.lastPointerX = e.clientX;
  });

  window.addEventListener("pointerup", () => {
    threeDog.isDragging = false;
  });

  wrap.addEventListener("pointerleave", () => {
    threeDog.targetHoverYaw = 0;
  });

  threeDog.scene = scene;
  threeDog.camera = camera;
  threeDog.renderer = renderer;
  threeDog.dogGroup = dogGroup;
  threeDog.headGroup = headGroup;
  threeDog.tail = tail;
  threeDog.paws = paws;
  threeDog.pawShineRings = pawShineRings;
  threeDog.outfitGroup = outfitGroup;
  threeDog.outfitCoat = outfitCoat;
  threeDog.outfitBluePanel = outfitBluePanel;
  threeDog.outfitCollarLeft = outfitCollarLeft;
  threeDog.outfitCollarRight = outfitCollarRight;
  threeDog.outfitHemTrim = outfitHemTrim;
  threeDog.outfitButtons = outfitButtons;
  threeDog.outfitHood = outfitHood;
  threeDog.sleeveMeshes = sleeveMeshes;
  threeDog.collarGroup = collarGroup;
  threeDog.collarMesh = collarMesh;
  threeDog.collarBuckle = collarBuckle;
  threeDog.collarBoneTag = collarBoneTag;
  threeDog.harnessGroup = harnessGroup;
  threeDog.harnessCoatMat = harnessMat;
  threeDog.leashLine = leashLine;
  threeDog.bandanaGroup = bandanaGroup;
  threeDog.bandanaNeckRing = bandanaNeckRing;
  threeDog.bandanaFlap = bandanaFlap;
  threeDog.bandanaKnotL = bandanaKnotL;
  threeDog.bandanaKnotR = bandanaKnotR;
  threeDog.sunglassesGroup = sunglassesGroup;
  threeDog.shoeGroups = shoeGroups;
  threeDog.shampooBottleGroup = shampooBottleGroup;
  threeDog.bottleLabelMesh = bottleLabelMesh;
  threeDog.bottleCapMesh = bottleCapMesh;
  threeDog.cologneBottleGroup = cologneBottleGroup;
  threeDog.cologneBottleBody = cologneBottleBody;
  threeDog.cologneSprayCap = cologneSprayCap;
  threeDog.foamBlobs = foamBlobs;
  threeDog.powderClouds = powderClouds;
  threeDog.cologneMistParticles = cologneMistParticles;

  let clock = 0;
  function animate() {
    requestAnimationFrame(animate);
    clock += 0.045;

    if (threeDog.excitedTimer > 0) {
      threeDog.excitedTimer = Math.max(0, threeDog.excitedTimer - 0.025);
    }

    threeDog.hoverYaw += (threeDog.targetHoverYaw - threeDog.hoverYaw) * 0.12;
    const boost = 1 + threeDog.excitedTimer * 1.8;

    if (threeDog.dogGroup) {
      threeDog.dogGroup.position.y =
        Math.abs(Math.sin(clock * boost)) * 0.1 * (0.3 + threeDog.excitedTimer);
      threeDog.dogGroup.rotation.y =
        Math.sin(clock * 0.6) * 0.18 + threeDog.hoverYaw + threeDog.dragYaw;
    }

    if (threeDog.headGroup) {
      threeDog.headGroup.rotation.y = Math.sin(clock * 1.3) * 0.12;
      threeDog.headGroup.rotation.z = Math.sin(clock * 0.9) * 0.05;
    }

    if (threeDog.tail) {
      threeDog.tail.rotation.x = Math.sin(clock * 3.6 * boost) * 0.58;
    }

    threeDog.paws.forEach((paw, i) => {
      paw.position.y = 0.25 + Math.max(0, Math.sin(clock * boost + i * 1.4)) * 0.06;
    });

    threeDog.pawShineRings.forEach((ring, i) => {
      if (ring.visible) {
        const pulse = 0.88 + Math.sin(clock * 3.4 + i * 0.8) * 0.22;
        ring.scale.set(pulse, 1, pulse);
        ring.material.emissiveIntensity = 0.75 + (Math.sin(clock * 3.4 + i * 0.8) + 1) * 0.45;
        ring.material.opacity = 0.65 + (Math.sin(clock * 3.4 + i * 0.8) + 1) * 0.17;
      }
    });

    if (threeDog.shampooBottleGroup && threeDog.shampooBottleGroup.visible) {
      threeDog.shampooBottleGroup.position.y = 2.04 + Math.sin(clock * 2.5) * 0.09;
      threeDog.shampooBottleGroup.rotation.z = -0.6 + Math.sin(clock * 2.5) * 0.16;
    }

    if (threeDog.cologneBottleGroup && threeDog.cologneBottleGroup.visible) {
      const pump = Math.max(0, Math.sin(clock * 4.5));
      threeDog.cologneBottleGroup.position.y = 1.02 + Math.sin(clock * 2.2) * 0.04;
      if (threeDog.cologneSprayCap) {
        threeDog.cologneSprayCap.position.y = 0.265 - pump * 0.022;
      }
    }

    threeDog.foamBlobs.forEach((b) => {
      if (b.visible) {
        const t = clock * 1.6 + b.userData.phase;
        b.position.x = b.userData.baseX + Math.cos(t) * 0.09;
        b.position.y = b.userData.baseY + ((t * 0.28) % 0.55);
        b.position.z = b.userData.baseZ + Math.sin(t) * 0.09;
        const s = 0.82 + Math.sin(t * 2.2) * 0.26;
        b.scale.set(s, s, s);
      }
    });

    threeDog.powderClouds.forEach((p) => {
      if (p.visible) {
        const t = clock * 1.15 + p.userData.phase;
        p.position.x = p.userData.baseX + Math.cos(t) * 0.25;
        p.position.y = p.userData.baseY + Math.sin(t * 1.3) * 0.16;
        p.position.z = p.userData.baseZ + Math.sin(t) * 0.25;
        const sc = 0.92 + (Math.sin(t) + 1) * 0.38;
        p.scale.set(sc, sc, sc);
      }
    });

    threeDog.cologneMistParticles.forEach((drop) => {
      if (drop.visible) {
        const progress = (((clock * 0.85 + drop.userData.phase) % 1) + 1) % 1;
        const startX = 1.08;
        const startY = 1.24;
        const startZ = 0.74;

        drop.position.x = startX - progress * 0.92;
        drop.position.y = startY + drop.userData.coneY * progress - progress * 0.36;
        drop.position.z = startZ - progress * 0.62 + drop.userData.coneZ * progress;

        const sc = 0.55 + progress * 1.45;
        drop.scale.set(sc, sc, sc);
        drop.material.opacity = (1 - progress) * 0.85;
      }
    });

    threeDog.renderer.render(threeDog.scene, threeDog.camera);
  }
  animate();
}

function getStayingBasketItems() {
  const result = {
    bodyItem: null,
    footwearItem: null,
    collarItem: null,
    harnessItem: null,
    leashItem: null,
    bandanaItem: null,
    eyewearItem: null,
    stayingNames: [],
  };

  for (const [key, qty] of state.basket.entries()) {
    if (qty <= 0) continue;
    const item = getProductById(key);
    if (!item) continue;
    const eff = getProductEffectKey(item);

    if (isOneShotGroomingEffect(eff)) continue;

    result.stayingNames.push(item.name);

    if (eff === "polo" || eff === "jacket" || eff === "hoodie") {
      result.bodyItem = item;
    } else if (eff === "sneakers" || eff === "boots") {
      result.footwearItem = item;
    } else if (eff === "collar") {
      result.collarItem = item;
    } else if (eff === "harness") {
      result.harnessItem = item;
    } else if (eff === "leash") {
      result.leashItem = item;
    } else if (eff === "bandana") {
      result.bandanaItem = item;
    } else if (eff === "sunglasses") {
      result.eyewearItem = item;
    }
  }

  return result;
}

function updateThreeDogWearable() {
  if (!threeDog.dogGroup) return;

  const layers = getStayingBasketItems();

  threeDog.outfitGroup.visible = false;
  threeDog.outfitBluePanel.visible = false;
  threeDog.outfitHood.visible = false;
  threeDog.collarGroup.visible = false;
  threeDog.harnessGroup.visible = false;
  threeDog.leashLine.visible = false;
  threeDog.bandanaGroup.visible = false;
  threeDog.sunglassesGroup.visible = false;
  threeDog.shoeGroups.forEach((s) => {
    s.group.visible = false;
  });

  threeDog.pawShineRings.forEach((ring) => {
    ring.visible = false;
  });
  threeDog.shampooBottleGroup.visible = false;
  threeDog.cologneBottleGroup.visible = false;
  threeDog.foamBlobs.forEach((b) => {
    b.visible = false;
  });
  threeDog.powderClouds.forEach((p) => {
    p.visible = false;
  });
  threeDog.cologneMistParticles.forEach((drop) => {
    drop.visible = false;
  });

  if (layers.bodyItem) {
    const eff = getProductEffectKey(layers.bodyItem);
    const defaultCoat = eff === "jacket" ? 0x2b4c7e : eff === "hoodie" ? 0xfacc15 : 0xdc2626;
    const coatHex = resolveProductHexColor(layers.bodyItem, defaultCoat);
    threeDog.outfitCoat.material.color.setHex(coatHex);

    if (eff === "hoodie") {
      const blueHex = resolveProductAccentColor(layers.bodyItem, 0x1d4ed8);
      threeDog.outfitBluePanel.material.color.setHex(blueHex);
      threeDog.outfitBluePanel.visible = true;
      threeDog.outfitHemTrim.material.color.setHex(blueHex);
    } else {
      const trimHex = eff === "polo" ? 0x991b1b : 0x1e3a5f;
      threeDog.outfitHemTrim.material.color.setHex(trimHex);
    }

    threeDog.outfitCollarLeft.material.color.setHex(coatHex);
    threeDog.outfitCollarRight.material.color.setHex(coatHex);
    threeDog.outfitCollarLeft.visible = eff === "polo" || eff === "jacket";
    threeDog.outfitCollarRight.visible = eff === "polo" || eff === "jacket";
    threeDog.outfitHood.visible = eff === "hoodie";
    threeDog.outfitButtons.forEach((bt) => {
      bt.visible = eff === "polo" || eff === "jacket";
    });
    threeDog.sleeveMeshes.forEach((sl) => {
      sl.material.color.setHex(coatHex);
      sl.scale.y = eff === "polo" ? 0.72 : 1.15;
      sl.visible = true;
    });
    threeDog.outfitGroup.visible = true;
  }

  if (layers.footwearItem) {
    const eff = getProductEffectKey(layers.footwearItem);
    const defaultShoe = eff === "boots" ? 0x475569 : 0x60a5fa;
    const shoeHex = resolveProductHexColor(layers.footwearItem, defaultShoe);
    threeDog.shoeGroups.forEach((s) => {
      s.upperMat.color.setHex(shoeHex);
      s.strapMat.color.setHex(eff === "boots" ? 0x1e293b : 0x1d4ed8);
      s.cuff.scale.set(1, 1, eff === "boots" ? 1.45 : 1.0);
      s.group.visible = true;
    });
  }

  if (layers.collarItem) {
    threeDog.collarMesh.material.color.setHex(resolveProductHexColor(layers.collarItem, 0x2563eb));
    threeDog.collarGroup.visible = true;
  }

  if (layers.harnessItem) {
    threeDog.harnessCoatMat.color.setHex(resolveProductHexColor(layers.harnessItem, 0xea580c));
    threeDog.harnessGroup.visible = true;
  }

  if (layers.leashItem) {
    threeDog.leashLine.material.color.setHex(resolveProductHexColor(layers.leashItem, 0x2563eb));
    threeDog.leashLine.visible = true;
  }

  if (layers.bandanaItem) {
    const bandanaHex = resolveProductHexColor(layers.bandanaItem, 0xdc2626);
    threeDog.bandanaNeckRing.material.color.setHex(bandanaHex);
    threeDog.bandanaFlap.material.color.setHex(bandanaHex);
    threeDog.bandanaKnotL.material.color.setHex(bandanaHex);
    threeDog.bandanaKnotR.material.color.setHex(bandanaHex);
    threeDog.bandanaGroup.visible = true;
  }

  if (layers.eyewearItem) {
    threeDog.sunglassesGroup.visible = true;
  }

  if (state.oneShotGrooming && state.oneShotGrooming.item) {
    const gItem = state.oneShotGrooming.item;
    const gEff = state.oneShotGrooming.effect;

    if (gEff === "balm") {
      const balmHex = resolveProductHexColor(gItem, 0x86efac);
      threeDog.pawShineRings.forEach((ring) => {
        ring.material.emissive.setHex(balmHex);
        ring.visible = true;
      });
    } else if (gEff === "cologne") {
      const cologneHex = resolveProductHexColor(gItem, 0x3b82f6);
      if (threeDog.cologneBottleBody) {
        threeDog.cologneBottleBody.material.color.setHex(cologneHex);
      }
      threeDog.cologneBottleGroup.visible = true;
      threeDog.cologneMistParticles.forEach((drop, idx) => {
        if (idx % 3 === 0) {
          drop.material.color.setHex(cologneHex);
        }
        drop.visible = true;
      });
    } else if (gEff === "powder") {
      threeDog.powderClouds.forEach((p) => {
        p.visible = true;
      });
    } else {
      const defaultBottle = gEff === "conditioner" ? 0x2dd4bf : 0x38bdf8;
      threeDog.shampooBottleGroup.children[0].material.color.setHex(
        resolveProductHexColor(gItem, defaultBottle)
      );
      threeDog.bottleLabelMesh.visible = true;
      threeDog.shampooBottleGroup.visible = true;
      threeDog.foamBlobs.forEach((b) => {
        b.visible = true;
      });
    }
  }
}

function renderDogPreview() {
  const textEl = document.getElementById("dog-preview-text");
  if (textEl) {
    textEl.innerHTML = "";
  }
  updateThreeDogWearable();
}

function handleAddedItemVisuals(prod) {
  if (!prod) return;
  const eff = getProductEffectKey(prod);
  threeDog.excitedTimer = 1.0;

  if (isOneShotGroomingEffect(eff)) {
    triggerOneShotGrooming(prod);
  } else {
    state.activePreviewProductId = String(prod.id);
    renderAll();
  }
}

function addToBasket(id) {
  const key = String(id);
  const prod = getProductById(key);
  const maxStock = Math.max(1, Number(prod?.stock ?? 25));
  const currentQty = state.basket.get(key) || 0;
  if (!state.isSubmitting && currentQty < maxStock) {
    state.basket.set(key, currentQty + 1);
    showMessage("");
    renderAll();
    handleAddedItemVisuals(prod);
  }
}

function incQty(id) {
  const key = String(id);
  const prod = getProductById(key);
  const maxStock = Math.max(1, Number(prod?.stock ?? 25));
  const currentQty = state.basket.get(key) || 0;
  if (!state.isSubmitting && currentQty < maxStock) {
    state.basket.set(key, currentQty + 1);
    renderAll();
    handleAddedItemVisuals(prod);
  }
}

function decQty(id) {
  const key = String(id);
  const currentQty = state.basket.get(key) || 0;
  if (!state.isSubmitting && currentQty > 0) {
    if (currentQty <= 1) {
      state.basket.delete(key);
      if (state.activePreviewProductId === key) {
        state.activePreviewProductId = null;
      }
    } else {
      state.basket.set(key, currentQty - 1);
      state.activePreviewProductId = key;
    }
    renderAll();
  }
}

window.addToBasket = addToBasket;
window.incQty = incQty;
window.decQty = decQty;

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = state.products
    .map((item) => {
      const key = String(item.id);
      const stockNum = Number(item.stock ?? 0);
      const inBasket = state.basket.get(key) || 0;
      const available = Math.max(0, stockNum - inBasket);
      const imgSrc = getProductImage(item.name);
      const isDisabled = available <= 0 || state.isSubmitting;

      return `
        <article class="product-card">
          <div>
            <img class="product-img" src="${imgSrc}" alt="${item.name}" loading="lazy" />
            <h3 class="product-title">${item.name}</h3>
            <div class="product-meta">${item.category} &middot; ${stockNum} in stock</div>
            <p class="product-desc">${item.description || ""}</p>
          </div>
          <div>
            <div class="product-price">${formatPesoFromCentavos(getPriceCentavos(item))}</div>
            <button
              class="btn-outline"
              type="button"
              onclick="window.addToBasket('${key}')"
              ${isDisabled ? "disabled" : ""}
            >
              ${stockNum <= 0 ? "Out of stock" : available <= 0 ? "Max in basket" : "Add to basket"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderBasket() {
  const listEl = document.getElementById("basket-items");
  const countEl = document.getElementById("basket-count");
  const totalEl = document.getElementById("basket-total");
  const orderBtn = document.getElementById("place-order-btn");

  let totalQty = 0;
  let totalCentavos = 0;

  for (const [key, qty] of state.basket.entries()) {
    const prod = getProductById(key);
    if (!prod || qty <= 0) continue;
    totalQty += qty;
    totalCentavos += qty * getPriceCentavos(prod);
  }

  if (countEl) countEl.textContent = String(totalQty);
  if (totalEl) totalEl.textContent = formatPesoFromCentavos(totalCentavos);
  if (orderBtn) orderBtn.disabled = totalQty === 0 || state.isSubmitting;

  if (!listEl) return;
  if (totalQty === 0) {
    listEl.innerHTML = `<p style="color: var(--muted); font-size: 13px; margin: 6px 0;">Your basket is empty.</p>`;
    return;
  }

  listEl.innerHTML = Array.from(state.basket.entries())
    .map(([key, qty]) => {
      const prod = getProductById(key);
      if (!prod) return "";
      const unitCentavos = getPriceCentavos(prod);
      const stockNum = Number(prod.stock ?? 25);
      return `
        <div class="basket-item">
          <div>
            <div style="font-weight: 600;">${prod.name}</div>
            <div style="color: var(--muted); font-size: 12px;">
              ${formatPesoFromCentavos(unitCentavos * qty)}
            </div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" type="button" onclick="window.decQty('${key}')" ${state.isSubmitting ? "disabled" : ""}>-</button>
            <span>${qty}</span>
            <button
              class="qty-btn"
              type="button"
              onclick="window.incQty('${key}')"
              ${qty >= stockNum || state.isSubmitting ? "disabled" : ""}
            >+</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderStats() {
  const soldEl = document.getElementById("total-sold");
  if (!soldEl) return;

  const totalSold = state.products.reduce((sum, item) => {
    const start = Number(item.startingStock ?? item.stock ?? 0);
    const curr = Number(item.stock ?? 0);
    return sum + Math.max(0, start - curr);
  }, 0);

  soldEl.textContent = String(totalSold);
}

function renderAll() {
  renderProducts();
  renderBasket();
  renderStats();
  renderDogPreview();
}

async function loadProducts() {
  state.isSubmitting = false;
  renderAll();
  try {
    await fetch("/api/reset-stock", { method: "POST" });
    const res = await fetch("/api/products", { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data.products) ? data.products : Array.isArray(data) ? data : [];
    if (list.length > 0) {
      state.products = list.map((item) => ({
        ...item,
        startingStock: Number(item.startingStock ?? item.starting_stock ?? item.stock ?? 0),
        stock: Number(item.stock ?? 0),
        priceCentavos: getPriceCentavos(item),
      }));
    }
  } catch (_) {
    state.products = FALLBACK_PRODUCTS.map((item) => ({
      ...item,
      startingStock: item.stock,
    }));
  }

  for (const [key, qty] of state.basket.entries()) {
    const prod = getProductById(key);
    if (!prod || Number(prod.stock ?? 0) <= 0) {
      state.basket.delete(key);
    } else if (qty > Number(prod.stock)) {
      state.basket.set(key, Number(prod.stock));
    }
  }

  renderAll();
}

async function handlePlaceOrder() {
  if (state.basket.size === 0 || state.isSubmitting) return;

  state.isSubmitting = true;
  renderAll();
  showMessage("Processing order...");

  const items = Array.from(state.basket.entries()).map(([id, qty]) => ({
    id: Number(id) || id,
    qty,
  }));

  try {
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) {
      throw new Error(data.error || `Order failed (HTTP ${res.status})`);
    }

    state.basket.clear();
    state.activePreviewProductId = null;
    const paidCentavos =
      typeof data.totalCentavos === "number"
        ? data.totalCentavos
        : items.reduce((sum, entry) => {
            const p = getProductById(entry.id);
            return sum + (p ? getPriceCentavos(p) * entry.qty : 0);
          }, 0);

    const refreshRes = await fetch("/api/products", { cache: "no-store" });
    if (refreshRes.ok) {
      const refreshData = await refreshRes.json();
      const list = Array.isArray(refreshData.products)
        ? refreshData.products
        : Array.isArray(refreshData)
          ? refreshData
          : [];
      if (list.length > 0) {
        state.products = list.map((item) => ({
          ...item,
          startingStock: Number(item.startingStock ?? item.starting_stock ?? item.stock ?? 0),
          stock: Number(item.stock ?? 0),
          priceCentavos: getPriceCentavos(item),
        }));
      }
    }

    showMessage(`Order confirmed for DOG is STYLE! Total paid: ${formatPesoFromCentavos(paidCentavos)}.`);
  } catch (err) {
    showMessage(err.message || "Unable to complete order.", true);
  } finally {
    state.isSubmitting = false;
    renderAll();
  }
}

async function handleResetStock() {
  if (state.isSubmitting) return;
  state.isSubmitting = true;
  renderAll();
  showMessage("Resetting stock...");

  try {
    const res = await fetch("/api/reset-stock", { method: "POST" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.basket.clear();
    state.activePreviewProductId = null;
    await loadProducts();
    showMessage("Stock reset to starting levels.");
  } catch (err) {
    showMessage(err.message || "Failed to reset stock.", true);
  } finally {
    state.isSubmitting = false;
    renderAll();
  }
}

document.getElementById("place-order-btn")?.addEventListener("click", handlePlaceOrder);
document.getElementById("reset-stock-btn")?.addEventListener("click", handleResetStock);

initThreeCartoonDog();
loadProducts();