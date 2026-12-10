/* ==========================================================================
   HAPPY 23RD BIRTHDAY SARSU (DOMBA HITAMKU) 🎂🐑🖤
   3D Three.js Blooming Flower Garden + 3D Card Tilt + Happy Birthday Audio
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. THREE.JS 3D BLOOMING FLOWER GARDEN & FLOATING PETALS
    // ==========================================================================
    const container = document.getElementById('hyperspeed-container');
    let flowerSceneCtrl = null;

    function createCurvedPetalGeometry(width, length, cupDepth, curlBack) {
        const geo = new THREE.PlaneGeometry(width, length, 8, 12);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i) + length / 2; // pivot at base (0..length)
            const t = y / length; // 0 at base, 1 at tip

            // Taper width at base and round tip
            const widthScale = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92) * 1.08 + 0.08;
            const nx = x * widthScale;

            // Cup shape across width + gentle outward curl along length
            const across = x / (width / 2);
            const cupZ = (1 - across * across) * cupDepth * Math.sin(t * Math.PI);
            const archZ = Math.sin(t * Math.PI * 0.85) * cupDepth * 0.8 - Math.pow(t, 2.2) * curlBack;

            pos.setXYZ(i, nx, y, cupZ + archZ);
        }
        geo.computeVertexNormals();
        return geo;
    }

    function create3DFlower(options) {
        const {
            petalColor = 0xff4d94,
            innerColor = 0xff9ec4,
            emissiveColor = 0x440822,
            scale = 1
        } = options;

        const flowerGroup = new THREE.Group();

        const outerPetalGeo = createCurvedPetalGeometry(0.95, 1.55, 0.32, 0.45);
        const midPetalGeo = createCurvedPetalGeometry(0.75, 1.2, 0.36, 0.25);
        const innerPetalGeo = createCurvedPetalGeometry(0.55, 0.85, 0.38, 0.1);

        const outerMat = new THREE.MeshStandardMaterial({
            color: petalColor,
            emissive: emissiveColor,
            emissiveIntensity: 0.35,
            roughness: 0.35,
            metalness: 0.08,
            side: THREE.DoubleSide
        });

        const innerMat = new THREE.MeshStandardMaterial({
            color: innerColor,
            emissive: emissiveColor,
            emissiveIntensity: 0.4,
            roughness: 0.3,
            metalness: 0.1,
            side: THREE.DoubleSide
        });

        // Outer ring (8 petals)
        const outerCount = 8;
        for (let i = 0; i < outerCount; i++) {
            const angle = (i / outerCount) * Math.PI * 2;
            const pivot = new THREE.Group();
            pivot.rotation.y = angle;
            const petal = new THREE.Mesh(outerPetalGeo, outerMat);
            petal.rotation.x = 1.05 + (i % 2) * 0.08;
            petal.position.y = 0.05;
            pivot.add(petal);
            flowerGroup.add(pivot);
        }

        // Middle ring (6 petals)
        const midCount = 6;
        for (let i = 0; i < midCount; i++) {
            const angle = (i / midCount) * Math.PI * 2 + 0.32;
            const pivot = new THREE.Group();
            pivot.rotation.y = angle;
            const petal = new THREE.Mesh(midPetalGeo, innerMat);
            petal.rotation.x = 0.68;
            petal.position.y = 0.12;
            pivot.add(petal);
            flowerGroup.add(pivot);
        }

        // Inner bud ring (5 petals)
        const innerCount = 5;
        for (let i = 0; i < innerCount; i++) {
            const angle = (i / innerCount) * Math.PI * 2 + 0.15;
            const pivot = new THREE.Group();
            pivot.rotation.y = angle;
            const petal = new THREE.Mesh(innerPetalGeo, innerMat);
            petal.rotation.x = 0.36;
            petal.position.y = 0.16;
            pivot.add(petal);
            flowerGroup.add(pivot);
        }

        // Glowing golden stamen center
        const centerGeo = new THREE.SphereGeometry(0.24, 16, 16);
        const centerMat = new THREE.MeshStandardMaterial({
            color: 0xffd166,
            emissive: 0xffaa00,
            emissiveIntensity: 0.55,
            roughness: 0.25,
            metalness: 0.3
        });
        const centerMesh = new THREE.Mesh(centerGeo, centerMat);
        centerMesh.position.y = 0.2;
        flowerGroup.add(centerMesh);

        // Mini stamen beads around center
        const beadGeo = new THREE.SphereGeometry(0.055, 8, 8);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const bead = new THREE.Mesh(beadGeo, centerMat);
            bead.position.set(Math.cos(a) * 0.26, 0.25, Math.sin(a) * 0.26);
            flowerGroup.add(bead);
        }

        // 3D Stem & Leaves
        const stemCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(0, 0, 0),
            new THREE.Vector3(0.08, -1.2, 0.05),
            new THREE.Vector3(-0.05, -2.5, -0.04)
        ]);
        const stemGeo = new THREE.TubeGeometry(stemCurve, 12, 0.06, 8, false);
        const leafMat = new THREE.MeshStandardMaterial({
            color: 0x2d8a5b,
            emissive: 0x0b2e1d,
            emissiveIntensity: 0.25,
            roughness: 0.45,
            side: THREE.DoubleSide
        });
        const stemMesh = new THREE.Mesh(stemGeo, leafMat);
        flowerGroup.add(stemMesh);

        const leafGeo = createCurvedPetalGeometry(0.55, 1.15, 0.15, 0.2);
        const leaf1 = new THREE.Mesh(leafGeo, leafMat);
        leaf1.position.set(0.04, -1.0, 0.02);
        leaf1.rotation.set(1.1, 0.4, -0.4);
        flowerGroup.add(leaf1);

        const leaf2 = new THREE.Mesh(leafGeo, leafMat);
        leaf2.position.set(-0.02, -1.65, -0.02);
        leaf2.rotation.set(1.1, -2.4, 0.3);
        flowerGroup.add(leaf2);

        flowerGroup.scale.setScalar(scale);
        return flowerGroup;
    }

    // 3D SUNFLOWER (Bunga Matahari)
    function create3DSunflower(scale = 1) {
        const group = new THREE.Group();

        // Dark brown textured seed disc
        const discGeo = new THREE.CylinderGeometry(0.62, 0.56, 0.22, 24);
        const discMat = new THREE.MeshStandardMaterial({
            color: 0x3a1d0d,
            emissive: 0x1a0a02,
            emissiveIntensity: 0.3,
            roughness: 0.8
        });
        const disc = new THREE.Mesh(discGeo, discMat);
        disc.position.y = 0.08;
        group.add(disc);

        // Golden pollen ring around disc
        const ringGeo = new THREE.TorusGeometry(0.56, 0.08, 10, 28);
        const pollenMat = new THREE.MeshStandardMaterial({
            color: 0xffb703,
            emissive: 0x7a4b00,
            emissiveIntensity: 0.35,
            roughness: 0.45
        });
        const ring = new THREE.Mesh(ringGeo, pollenMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 0.14;
        group.add(ring);

        // 2 staggered rings of bright golden-yellow ray petals (28 petals total)
        const rayGeo = createCurvedPetalGeometry(0.32, 1.15, 0.08, 0.18);
        const rayMat1 = new THREE.MeshStandardMaterial({
            color: 0xffc300,
            emissive: 0x553300,
            emissiveIntensity: 0.35,
            roughness: 0.35,
            side: THREE.DoubleSide
        });
        const rayMat2 = new THREE.MeshStandardMaterial({
            color: 0xffd60a,
            emissive: 0x4d3000,
            emissiveIntensity: 0.35,
            roughness: 0.32,
            side: THREE.DoubleSide
        });

        for (let i = 0; i < 14; i++) {
            const pivot = new THREE.Group();
            pivot.rotation.y = (i / 14) * Math.PI * 2;
            const p = new THREE.Mesh(rayGeo, rayMat1);
            p.position.set(0, 0.06, 0.52);
            p.rotation.x = 1.38;
            pivot.add(p);
            group.add(pivot);
        }
        for (let i = 0; i < 14; i++) {
            const pivot = new THREE.Group();
            pivot.rotation.y = ((i + 0.5) / 14) * Math.PI * 2;
            const p = new THREE.Mesh(rayGeo, rayMat2);
            p.position.set(0, 0.11, 0.48);
            p.rotation.x = 1.18;
            pivot.add(p);
            group.add(pivot);
        }

        // Stem & leaves
        const stemGeo = new THREE.CylinderGeometry(0.06, 0.075, 2.5, 10);
        const leafMat = new THREE.MeshStandardMaterial({
            color: 0x2d8a5b,
            emissive: 0x0b2e1d,
            emissiveIntensity: 0.25,
            roughness: 0.45,
            side: THREE.DoubleSide
        });
        const stem = new THREE.Mesh(stemGeo, leafMat);
        stem.position.y = -1.25;
        group.add(stem);

        const leafGeo = createCurvedPetalGeometry(0.55, 1.1, 0.14, 0.18);
        const leaf1 = new THREE.Mesh(leafGeo, leafMat);
        leaf1.position.set(0.05, -0.95, 0);
        leaf1.rotation.set(1.1, 0.5, -0.35);
        group.add(leaf1);

        group.scale.setScalar(scale);
        return group;
    }

    // 3D LILY (Bunga Lily Elegan dengan 6 Kelopak & Benang Sari Panjang)
    function create3DLily(options = {}) {
        const {
            petalColor = 0xfff0f6,
            tipColor = 0xff758f,
            emissiveColor = 0x3b0b22,
            scale = 1
        } = options;

        const group = new THREE.Group();
        const lilyPetalGeo = createCurvedPetalGeometry(0.58, 1.75, 0.22, 0.65);

        const outerMat = new THREE.MeshStandardMaterial({
            color: petalColor,
            emissive: emissiveColor,
            emissiveIntensity: 0.35,
            roughness: 0.28,
            metalness: 0.06,
            side: THREE.DoubleSide
        });

        const innerMat = new THREE.MeshStandardMaterial({
            color: tipColor,
            emissive: emissiveColor,
            emissiveIntensity: 0.4,
            roughness: 0.28,
            metalness: 0.08,
            side: THREE.DoubleSide
        });

        // 6 graceful star-arranged lily petals
        for (let i = 0; i < 6; i++) {
            const pivot = new THREE.Group();
            pivot.rotation.y = (i / 6) * Math.PI * 2;
            const petal = new THREE.Mesh(lilyPetalGeo, i % 2 === 0 ? outerMat : innerMat);
            petal.rotation.x = i % 2 === 0 ? 0.92 : 0.72;
            petal.position.y = 0.05;
            pivot.add(petal);
            group.add(pivot);
        }

        // 6 long protruding lily stamens + golden-orange anthers
        const filamentMat = new THREE.MeshStandardMaterial({ color: 0xe9ffdb, roughness: 0.3 });
        const antherMat = new THREE.MeshStandardMaterial({
            color: 0xff8800,
            emissive: 0x663300,
            emissiveIntensity: 0.5,
            roughness: 0.25
        });
        const filamentGeo = new THREE.CylinderGeometry(0.018, 0.022, 1.05, 8);
        const antherGeo = new THREE.SphereGeometry(0.065, 10, 10);

        for (let i = 0; i < 6; i++) {
            const pivot = new THREE.Group();
            pivot.rotation.y = (i / 6) * Math.PI * 2 + 0.25;
            const fil = new THREE.Mesh(filamentGeo, filamentMat);
            fil.position.set(0, 0.55, 0.18);
            fil.rotation.x = 0.28;
            pivot.add(fil);

            const ant = new THREE.Mesh(antherGeo, antherMat);
            ant.scale.set(0.7, 1.4, 0.7);
            ant.position.set(0, 1.02, 0.32);
            pivot.add(ant);
            group.add(pivot);
        }

        // Stem & narrow lily leaves
        const stemGeo = new THREE.CylinderGeometry(0.045, 0.06, 2.4, 10);
        const leafMat = new THREE.MeshStandardMaterial({
            color: 0x2d8a5b,
            emissive: 0x0b2e1d,
            emissiveIntensity: 0.25,
            roughness: 0.45,
            side: THREE.DoubleSide
        });
        const stem = new THREE.Mesh(stemGeo, leafMat);
        stem.position.y = -1.2;
        group.add(stem);

        group.scale.setScalar(scale);
        return group;
    }

    // 3D EXTRUDED GLOSSY HEART (Love-Love 3D) - Lazy initialized to avoid TDZ
    let _heart3DGeo = null;
    function getHeart3DGeo() {
        if (_heart3DGeo) return _heart3DGeo;
        const heartShape = new THREE.Shape();
        heartShape.moveTo(0, 0.25);
        heartShape.bezierCurveTo(0, 0.25, -0.05, 0.55, -0.35, 0.55);
        heartShape.bezierCurveTo(-0.7, 0.55, -0.7, 0.1, -0.7, 0.1);
        heartShape.bezierCurveTo(-0.7, -0.25, -0.35, -0.55, 0, -0.8);
        heartShape.bezierCurveTo(0.35, -0.55, 0.7, -0.25, 0.7, 0.1);
        heartShape.bezierCurveTo(0.7, 0.1, 0.7, 0.55, 0.35, 0.55);
        heartShape.bezierCurveTo(0.1, 0.55, 0, 0.25, 0, 0.25);

        _heart3DGeo = new THREE.ExtrudeGeometry(heartShape, {
            depth: 0.22,
            bevelEnabled: true,
            bevelSegments: 4,
            steps: 1,
            bevelSize: 0.08,
            bevelThickness: 0.08
        });
        _heart3DGeo.center();
        return _heart3DGeo;
    }

    function create3DHeart(color = 0xff2a85, scale = 0.55) {
        const mat = new THREE.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 0.38,
            roughness: 0.2,
            metalness: 0.25
        });
        const mesh = new THREE.Mesh(getHeart3DGeo(), mat);
        mesh.scale.setScalar(scale);
        return mesh;
    }

    function init3DFlowerGarden(containerElement) {
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0b0312, 0.032);

        const isMobileView = window.innerWidth < 600;
        const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 150);
        camera.position.set(0, 0.6, isMobileView ? 16.5 : 13.5);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        containerElement.appendChild(renderer.domElement);

        // Rich 3D Lighting
        const ambientLight = new THREE.AmbientLight(0xffd6ec, 0.9);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xfff0f6, 1.35);
        keyLight.position.set(6, 10, 10);
        scene.add(keyLight);

        const pinkLight = new THREE.PointLight(0xff2a85, 2.2, 30);
        pinkLight.position.set(-7, 4, 6);
        scene.add(pinkLight);

        const lavenderLight = new THREE.PointLight(0xc77dff, 2.0, 30);
        lavenderLight.position.set(7, -3, 6);
        scene.add(lavenderLight);

        const goldLight = new THREE.PointLight(0xffd166, 1.4, 24);
        goldLight.position.set(0, 6, 4);
        scene.add(goldLight);

        // Build Mixed 3D Flower Bouquet (Sunflowers, Lilies, Roses & 3D Hearts) framing the viewport
        const flowerSpecs = [
            { type: 'sunflower', x: -6.4, y: 3.3, z: -1.5, rx: 0.55, ry: 0.45, rz: -0.2, scale: 1.15 },
            { type: 'lily', x: 6.4, y: 3.4, z: -1.8, rx: 0.5, ry: -0.5, rz: 0.25, scale: 1.15, petalColor: 0xfff0f6, tipColor: 0xff85b3, emissiveColor: 0x3b0b22 },
            { type: 'lily', x: -6.0, y: -2.6, z: -1.0, rx: 0.4, ry: 0.5, rz: -0.3, scale: 1.2, petalColor: 0xf3e8ff, tipColor: 0xc77dff, emissiveColor: 0x2d0b4a },
            { type: 'sunflower', x: 6.1, y: -2.8, z: -1.2, rx: 0.5, ry: -0.45, rz: 0.25, scale: 1.15 },
            { type: 'rose', x: -7.9, y: 0.3, z: -3.0, rx: 0.4, ry: 0.65, rz: -0.2, scale: 1.1, petalColor: 0xff2a85, innerColor: 0xff85b3, emissiveColor: 0x4a0624 },
            { type: 'rose', x: 7.9, y: 0.3, z: -3.2, rx: 0.42, ry: -0.65, rz: 0.22, scale: 1.1, petalColor: 0xe63946, innerColor: 0xff758f, emissiveColor: 0x45070e },
            { type: 'lily', x: -3.8, y: 4.6, z: -4.5, rx: 0.6, ry: 0.25, rz: -0.15, scale: 0.9, petalColor: 0xffffff, tipColor: 0xffb3c6, emissiveColor: 0x380c19 },
            { type: 'sunflower', x: 3.9, y: 4.5, z: -4.6, rx: 0.55, ry: -0.3, rz: 0.2, scale: 0.85 }
        ];

        const flowers = flowerSpecs.map((spec, idx) => {
            let mesh;
            if (spec.type === 'sunflower') mesh = create3DSunflower(spec.scale);
            else if (spec.type === 'lily') mesh = create3DLily(spec);
            else mesh = create3DFlower(spec);

            mesh.position.set(spec.x, spec.y, spec.z);
            mesh.rotation.set(spec.rx, spec.ry, spec.rz);
            scene.add(mesh);
            return {
                mesh,
                basePos: new THREE.Vector3(spec.x, spec.y, spec.z),
                baseRot: new THREE.Euler(spec.rx, spec.ry, spec.rz),
                baseScale: spec.scale,
                phase: idx * 0.85,
                pulse: 0
            };
        });

        // Floating 3D Hearts (Love-Love) around the scene
        const floatingHearts = [];
        const heartColors = [0xff2a85, 0xff4d6d, 0xff85b3, 0xe040fb];
        for (let i = 0; i < 14; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            const hx = side * (3.8 + Math.random() * 4.5);
            const hy = (Math.random() - 0.5) * 8.5;
            const hz = -2.5 + Math.random() * 4.0;
            const hMesh = create3DHeart(heartColors[i % heartColors.length], 0.38 + Math.random() * 0.25);
            hMesh.position.set(hx, hy, hz);
            scene.add(hMesh);
            floatingHearts.push({
                mesh: hMesh,
                baseY: hy,
                phase: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 1.4
            });
        }

        // 3D Falling / Floating Petals
        const floatingPetalGeo = createCurvedPetalGeometry(0.28, 0.42, 0.08, 0.08);
        const petalPalette = [0xff4d94, 0xff9ec4, 0xe0aaff, 0xffccd5, 0xffd166];
        const driftingPetals = [];

        for (let i = 0; i < 85; i++) {
            const mat = new THREE.MeshStandardMaterial({
                color: petalPalette[i % petalPalette.length],
                emissive: 0x33081c,
                emissiveIntensity: 0.3,
                roughness: 0.35,
                side: THREE.DoubleSide
            });
            const p = new THREE.Mesh(floatingPetalGeo, mat);
            p.position.set(
                (Math.random() - 0.5) * 22,
                (Math.random() - 0.5) * 16,
                (Math.random() - 0.5) * 12 - 2
            );
            p.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            scene.add(p);
            driftingPetals.push({
                mesh: p,
                fallSpeed: 0.45 + Math.random() * 0.75,
                swayAmp: 0.4 + Math.random() * 0.8,
                spinSpeed: (Math.random() - 0.5) * 1.6,
                phase: Math.random() * Math.PI * 2
            });
        }

        // Glowing 3D Starlight / Sparkles
        const starCount = 220;
        const starPositions = new Float32Array(starCount * 3);
        const starColors = new Float32Array(starCount * 3);
        const c1 = new THREE.Color(0xff4d94);
        const c2 = new THREE.Color(0xffd166);
        const c3 = new THREE.Color(0xc77dff);

        for (let i = 0; i < starCount; i++) {
            starPositions[i * 3] = (Math.random() - 0.5) * 26;
            starPositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
            starPositions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 3;

            const chosen = i % 3 === 0 ? c1 : (i % 3 === 1 ? c2 : c3);
            starColors[i * 3] = chosen.r;
            starColors[i * 3 + 1] = chosen.g;
            starColors[i * 3 + 2] = chosen.b;
        }

        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

        const starMat = new THREE.PointsMaterial({
            size: 0.14,
            vertexColors: true,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending
        });
        const starField = new THREE.Points(starGeo, starMat);
        scene.add(starField);

        // 3D Birthday Cake Builder (2 Tiers + Frosting + Berries + Flickering Candles)
        const activeCakes = [];
        const activeExtraFlowers = [];

        function create3DBirthdayCake() {
            const cakeGroup = new THREE.Group();

            // Golden cake plate
            const plateGeo = new THREE.CylinderGeometry(1.35, 1.15, 0.12, 32);
            const goldMat = new THREE.MeshStandardMaterial({
                color: 0xffd166,
                emissive: 0x553300,
                emissiveIntensity: 0.25,
                metalness: 0.6,
                roughness: 0.25
            });
            const plate = new THREE.Mesh(plateGeo, goldMat);
            plate.position.y = -0.65;
            cakeGroup.add(plate);

            // Bottom tier (strawberry pink)
            const tier1Geo = new THREE.CylinderGeometry(1.05, 1.08, 0.72, 32);
            const pinkFrostMat = new THREE.MeshStandardMaterial({
                color: 0xff5c97,
                emissive: 0x450922,
                emissiveIntensity: 0.25,
                roughness: 0.4
            });
            const tier1 = new THREE.Mesh(tier1Geo, pinkFrostMat);
            tier1.position.y = -0.23;
            cakeGroup.add(tier1);

            // Cream icing ring on tier 1
            const ring1Geo = new THREE.TorusGeometry(1.03, 0.09, 12, 32);
            const creamMat = new THREE.MeshStandardMaterial({
                color: 0xfff5e6,
                emissive: 0x332211,
                emissiveIntensity: 0.15,
                roughness: 0.35
            });
            const ring1 = new THREE.Mesh(ring1Geo, creamMat);
            ring1.rotation.x = Math.PI / 2;
            ring1.position.y = 0.12;
            cakeGroup.add(ring1);

            // Top tier (vanilla cream)
            const tier2Geo = new THREE.CylinderGeometry(0.72, 0.75, 0.58, 32);
            const tier2 = new THREE.Mesh(tier2Geo, creamMat);
            tier2.position.y = 0.42;
            cakeGroup.add(tier2);

            // Chocolate/berry drip ring on top
            const ring2Geo = new THREE.TorusGeometry(0.71, 0.08, 12, 32);
            const chocoMat = new THREE.MeshStandardMaterial({
                color: 0xff2a85,
                emissive: 0x4a0624,
                emissiveIntensity: 0.3,
                roughness: 0.3
            });
            const ring2 = new THREE.Mesh(ring2Geo, chocoMat);
            ring2.rotation.x = Math.PI / 2;
            ring2.position.y = 0.71;
            cakeGroup.add(ring2);

            // Strawberries / cherries around top edge
            const berryGeo = new THREE.SphereGeometry(0.09, 12, 12);
            const berryMat = new THREE.MeshStandardMaterial({
                color: 0xe63946,
                emissive: 0x4a050b,
                emissiveIntensity: 0.3,
                roughness: 0.25
            });
            for (let i = 0; i < 6; i++) {
                const a = (i / 6) * Math.PI * 2;
                const berry = new THREE.Mesh(berryGeo, berryMat);
                berry.position.set(Math.cos(a) * 0.56, 0.78, Math.sin(a) * 0.56);
                cakeGroup.add(berry);
            }

            // 3 Glowing Birthday Candles + Flickering Flames
            const candleGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.46, 12);
            const candleColors = [0xff4d94, 0x4cc9f0, 0xffd166];
            const flameGeo = new THREE.ConeGeometry(0.06, 0.16, 10);
            const flameMat = new THREE.MeshBasicMaterial({ color: 0xffdd55 });
            const flames = [];

            for (let i = 0; i < 3; i++) {
                const angle = (i / 3) * Math.PI * 2;
                const cx = Math.cos(angle) * 0.22;
                const cz = Math.sin(angle) * 0.22;
                const candleMat = new THREE.MeshStandardMaterial({ color: candleColors[i], roughness: 0.35 });
                const candle = new THREE.Mesh(candleGeo, candleMat);
                candle.position.set(cx, 0.94, cz);
                cakeGroup.add(candle);

                const flame = new THREE.Mesh(flameGeo, flameMat);
                flame.position.set(cx, 1.24, cz);
                cakeGroup.add(flame);
                flames.push(flame);
            }

            cakeGroup.userData.flames = flames;
            return cakeGroup;
        }

        // Burst particles pool for interactive click explosion ("WAH" Fireworks!)
        const burstPetals = [];
        const burst3DObjects = [];

        function spawnCelebration3D() {
            // Spawn 2 3D Birthday Cakes framing the screen (responsive for HP & Laptop)
            if (activeCakes.length === 0) {
                const mobile = window.innerWidth < 600;
                const cakePositions = mobile
                    ? [
                        { x: -1.9, y: 4.1, z: 3.6, scale: 0.62 },
                        { x: 1.9, y: 4.1, z: 3.6, scale: 0.62 }
                    ]
                    : [
                        { x: -4.4, y: -0.2, z: 3.4, scale: 0.9 },
                        { x: 4.4, y: -0.2, z: 3.4, scale: 0.9 }
                    ];
                cakePositions.forEach((pos, idx) => {
                    const cake = create3DBirthdayCake();
                    cake.position.set(pos.x, pos.y - 3, pos.z);
                    cake.scale.setScalar(0.01);
                    scene.add(cake);
                    activeCakes.push({
                        mesh: cake,
                        targetY: pos.y,
                        targetScale: pos.scale,
                        phase: idx * 1.4
                    });
                });
            }
        }

        function screenTo3DOrigin(clientX, clientY, targetZ = 3.2) {
            if (typeof clientX !== 'number' || typeof clientY !== 'number') {
                return new THREE.Vector3(0, -0.5, targetZ);
            }
            const ndcX = (clientX / window.innerWidth) * 2 - 1;
            const ndcY = -(clientY / window.innerHeight) * 2 + 1;
            const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
            const dir = vec.sub(camera.position).normalize();
            const dist = (targetZ - camera.position.z) / dir.z;
            return camera.position.clone().add(dir.multiplyScalar(dist));
        }

        function triggerBurst(withCakeAndFlowers = false, clientX = null, clientY = null) {
            flowers.forEach(f => {
                f.pulse = 0.5;
            });
            const origin = screenTo3DOrigin(clientX, clientY, 3.2);

            if (withCakeAndFlowers) {
                spawnCelebration3D();

                // MASSIVE "WAH" 3D EXPLOSION: 3D Sunflowers, 3D Lilies, and 3D Hearts bursting outward from the click!
                for (let i = 0; i < 24; i++) {
                    let obj;
                    if (i % 3 === 0) {
                        obj = create3DSunflower(0.45 + Math.random() * 0.25);
                    } else if (i % 3 === 1) {
                        obj = create3DLily({
                            petalColor: i % 2 === 0 ? 0xfff0f6 : 0xf3e8ff,
                            tipColor: i % 2 === 0 ? 0xff4d94 : 0xc77dff,
                            scale: 0.45 + Math.random() * 0.25
                        });
                    } else {
                        obj = create3DHeart(heartColors[i % heartColors.length], 0.45 + Math.random() * 0.3);
                    }

                    obj.position.set(origin.x + (Math.random() - 0.5) * 0.8, origin.y + (Math.random() - 0.5) * 0.6, origin.z);
                    scene.add(obj);

                    const angle = (i / 24) * Math.PI * 2 + Math.random() * 0.3;
                    const speed = 4.6 + Math.random() * 4.5;
                    burst3DObjects.push({
                        mesh: obj,
                        vel: new THREE.Vector3(
                            Math.cos(angle) * speed * 1.35,
                            Math.sin(angle) * speed + 2.8,
                            (Math.random() - 0.3) * 3.5
                        ),
                        spin: new THREE.Vector3(
                            (Math.random() - 0.5) * 4,
                            (Math.random() - 0.5) * 4,
                            (Math.random() - 0.5) * 4
                        ),
                        life: 4.2
                    });
                }
            }

            // Plus 75 fast swirling 3D petals & mini 3D hearts from the click point
            for (let i = 0; i < 75; i++) {
                const isHeart = i % 3 === 0;
                const mesh = isHeart
                    ? create3DHeart(heartColors[i % heartColors.length], 0.24)
                    : new THREE.Mesh(floatingPetalGeo, new THREE.MeshStandardMaterial({
                        color: petalPalette[i % petalPalette.length],
                        emissive: 0x551030,
                        emissiveIntensity: 0.5,
                        roughness: 0.3,
                        side: THREE.DoubleSide
                    }));
                mesh.position.set(origin.x, origin.y, origin.z - 0.5);
                scene.add(mesh);

                const theta = Math.random() * Math.PI * 2;
                const phi = Math.random() * Math.PI;
                const speed = 4.0 + Math.random() * 7.0;
                burstPetals.push({
                    mesh,
                    vel: new THREE.Vector3(
                        Math.sin(phi) * Math.cos(theta) * speed * 1.2,
                        Math.cos(phi) * speed + 2.5,
                        Math.sin(phi) * Math.sin(theta) * speed * 0.7
                    ),
                    life: 3.2
                });
            }
        }

        // Mouse / Touch 3D Parallax
        let targetCamX = 0;
        let targetCamY = 0.6;

        window.addEventListener('mousemove', (e) => {
            const nx = (e.clientX / window.innerWidth) * 2 - 1;
            const ny = (e.clientY / window.innerHeight) * 2 - 1;
            targetCamX = nx * 1.1;
            targetCamY = 0.6 - ny * 0.7;
        });

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const delta = Math.min(clock.getDelta(), 0.05);
            const elapsed = clock.getElapsedTime();

            // Smooth 3D camera parallax
            camera.position.x += (targetCamX - camera.position.x) * 0.05;
            camera.position.y += (targetCamY - camera.position.y) * 0.05;
            camera.lookAt(0, 0, -1);

            // Animate 3D flowers swaying & blooming
            for (let i = 0; i < flowers.length; i++) {
                const f = flowers[i];
                f.mesh.position.y = f.basePos.y + Math.sin(elapsed * 1.1 + f.phase) * 0.22;
                f.mesh.rotation.x = f.baseRot.x + Math.sin(elapsed * 0.8 + f.phase) * 0.08;
                f.mesh.rotation.y = f.baseRot.y + Math.cos(elapsed * 0.6 + f.phase) * 0.14;
                f.mesh.rotation.z = f.baseRot.z + Math.sin(elapsed * 0.9 + f.phase) * 0.06;

                if (f.pulse > 0) {
                    f.pulse = Math.max(0, f.pulse - delta * 0.9);
                }
                const s = f.baseScale * (1 + Math.sin(elapsed * 1.6 + f.phase) * 0.03 + f.pulse);
                f.mesh.scale.setScalar(s);
            }

            // Animate drifting 3D petals
            for (let i = 0; i < driftingPetals.length; i++) {
                const p = driftingPetals[i];
                p.mesh.position.y -= p.fallSpeed * delta;
                p.mesh.position.x += Math.sin(elapsed * 1.2 + p.phase) * p.swayAmp * delta;
                p.mesh.rotation.x += p.spinSpeed * delta;
                p.mesh.rotation.y += p.spinSpeed * 0.8 * delta;

                if (p.mesh.position.y < -9) {
                    p.mesh.position.y = 9;
                    p.mesh.position.x = (Math.random() - 0.5) * 22;
                }
            }

            // Animate burst petals
            for (let i = burstPetals.length - 1; i >= 0; i--) {
                const bp = burstPetals[i];
                bp.life -= delta;
                bp.vel.y -= 3.2 * delta; // gentle gravity
                bp.mesh.position.addScaledVector(bp.vel, delta);
                bp.mesh.rotation.x += 4 * delta;
                bp.mesh.rotation.y += 3 * delta;
                if (bp.life <= 0) {
                    scene.remove(bp.mesh);
                    bp.mesh.material.dispose();
                    burstPetals.splice(i, 1);
                }
            }

            // Animate floating 3D Hearts (Love-Love)
            for (let i = 0; i < floatingHearts.length; i++) {
                const fh = floatingHearts[i];
                fh.mesh.position.y = fh.baseY + Math.sin(elapsed * 1.4 + fh.phase) * 0.25;
                fh.mesh.rotation.y += fh.spin * delta;
                fh.mesh.rotation.z = Math.sin(elapsed + fh.phase) * 0.12;
            }

            // Animate 3D Explosion Objects (Sunflowers, Lilies, Hearts)
            for (let i = burst3DObjects.length - 1; i >= 0; i--) {
                const bo = burst3DObjects[i];
                bo.life -= delta;
                bo.vel.y -= 2.4 * delta;
                bo.mesh.position.addScaledVector(bo.vel, delta);
                bo.mesh.rotation.x += bo.spin.x * delta;
                bo.mesh.rotation.y += bo.spin.y * delta;
                bo.mesh.rotation.z += bo.spin.z * delta;
                if (bo.life < 0.8) {
                    bo.mesh.scale.multiplyScalar(0.95);
                }
                if (bo.life <= 0) {
                    scene.remove(bo.mesh);
                    burst3DObjects.splice(i, 1);
                }
            }

            // Animate 3D Birthday Cakes & Extra Diverse Flowers
            for (let i = 0; i < activeCakes.length; i++) {
                const c = activeCakes[i];
                const floatY = c.targetY + Math.sin(elapsed * 1.4 + c.phase) * 0.18;
                c.mesh.position.y += (floatY - c.mesh.position.y) * 0.08;
                const curScale = c.mesh.scale.x + (c.targetScale - c.mesh.scale.x) * 0.08;
                c.mesh.scale.setScalar(curScale);
                c.mesh.rotation.y += delta * 0.65;
                const flames = c.mesh.userData.flames || [];
                flames.forEach((fl, fi) => {
                    fl.scale.y = 0.85 + Math.sin(elapsed * 14 + fi * 2) * 0.25;
                    fl.scale.x = 0.9 + Math.cos(elapsed * 11 + fi) * 0.15;
                });
            }

            for (let i = 0; i < activeExtraFlowers.length; i++) {
                const ef = activeExtraFlowers[i];
                ef.mesh.position.y = ef.baseY + Math.sin(elapsed * 1.3 + ef.phase) * 0.22;
                ef.mesh.rotation.y += delta * 0.4;
            }

            starField.rotation.y = elapsed * 0.03;
            renderer.render(scene, camera);
        }

        animate();
        return { triggerBurst };
    }


    // ==========================================================================
    // 2. INTERACTIVE 3D CARD TILT (PERSPECTIVE ROTATE X / Y)
    // ==========================================================================
    if (container && window.THREE) {
        flowerSceneCtrl = init3DFlowerGarden(container);
    }
    const cardStage = document.getElementById('card-3d-stage');
    const crimsonEnvelope = document.querySelector('.crimson-envelope');

    if (cardStage && crimsonEnvelope) {
        cardStage.addEventListener('mousemove', (e) => {
            const rect = cardStage.getBoundingClientRect();
            const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
            const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
            crimsonEnvelope.style.transform = `rotateY(${nx * 6}deg) rotateX(${-ny * 5}deg)`;
        });

        cardStage.addEventListener('mouseleave', () => {
            crimsonEnvelope.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    }


    // ==========================================================================
    // 3. 11-PHOTO POLAROID GALLERY FOR SARSU (PILIHAN FOTO + KATA-KATA GEN Z)
    // ==========================================================================
    const photosData = [
        { src: 'photos/sarsu-01.jpg', caption: 'Pose andalan domba hitam 🐑✨ — semoga di umur 23 makin slay & bahagia terus!' },
        { src: 'photos/sarsu-02.jpg', caption: 'Mode cute tapi tetep elegan 💅 — jangan pernah berubah jadi versi yang ngebosenin ya!' },
        { src: 'photos/sarsu-03.jpg', caption: 'Mirror selfie check! 📸 — semoga semua target & wishlist lu tahun ini auto checklist.' },
        { src: 'photos/sarsu-04.jpg', caption: 'Melet dikit biar gemes 😜 — tetep jadi Sarsu yang random, seru, & bikin ketawa terus.' },
        { src: 'photos/sarsu-05.jpg', caption: 'Muka judes tapi ngangenin 😂🖤 — sehat terus, mental aman, & rezeki lancar jaya!' },
        { src: 'photos/sarsu-06.jpg', caption: 'Bestie vibes only 💖 — dikelilingi orang-orang baik yang selalu support lu.' },
        { src: 'photos/sarsu-07.jpg', caption: 'Candid aesthetic coffee time ☕ — jangan lupa istirahat & nikmatin hal-hal kecil.' },
        { src: 'photos/sarsu-08.jpg', caption: 'Senyum manis level 23 🌸 — semoga hari-hari lu ke depan selalu secerah senyum ini.' },
        { src: 'photos/sarsu-09.jpg', caption: 'Always glowing, Sarsu! ✨ — makin dewasa, makin bijak, tapi tetep fun!' },
        { src: 'photos/sarsu-10.jpg', caption: 'OOTD on point banget 🔥 — level 23 harus makin percaya diri & bersinar.' },
        { src: 'photos/sarsu-11.jpg', caption: 'Happy 23rd Birthday Domba Hitamku! 🎂🐑 — enjoy your special day to the fullest!' }
    ];

    let currentPhotoIdx = 0;
    const galleryMainImg = document.getElementById('gallery-main-img');
    const photoCaption = document.getElementById('photo-caption');
    const photoCounter = document.getElementById('photo-counter');
    const prevPhotoBtn = document.getElementById('prev-photo-btn');
    const nextPhotoBtn = document.getElementById('next-photo-btn');
    const photoThumbs = document.getElementById('photo-thumbs');
    const photoFrame3d = document.getElementById('photo-frame-3d');

    function renderGallery(index) {
        currentPhotoIdx = (index + photosData.length) % photosData.length;
        const item = photosData[currentPhotoIdx];

        if (galleryMainImg) {
            galleryMainImg.style.opacity = '0.35';
            setTimeout(() => {
                galleryMainImg.src = item.src;
                galleryMainImg.style.opacity = '1';
            }, 120);
        }
        if (photoCounter) {
            photoCounter.textContent = `${currentPhotoIdx + 1} / ${photosData.length}`;
        }
        if (photoCaption) {
            photoCaption.textContent = item.caption;
        }
        if (photoThumbs) {
            const thumbs = photoThumbs.querySelectorAll('.photo-thumb');
            thumbs.forEach((t, i) => t.classList.toggle('active', i === currentPhotoIdx));
        }
    }

    if (photoThumbs) {
        photosData.forEach((item, idx) => {
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = `Thumb ${idx + 1}`;
            img.className = 'photo-thumb' + (idx === 0 ? ' active' : '');
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                renderGallery(idx);
            });
            photoThumbs.appendChild(img);
        });
        renderGallery(0);
    }

    if (prevPhotoBtn) {
        prevPhotoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            renderGallery(currentPhotoIdx - 1);
        });
    }

    if (nextPhotoBtn) {
        nextPhotoBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            renderGallery(currentPhotoIdx + 1);
        });
    }

    // Touch swipe support on photo frame for mobile/tablet
    if (photoFrame3d) {
        let touchStartX = 0;
        photoFrame3d.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches[0]) touchStartX = e.touches[0].clientX;
        }, { passive: true });
        photoFrame3d.addEventListener('touchend', (e) => {
            if (e.changedTouches && e.changedTouches[0]) {
                const dx = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(dx) > 40) {
                    renderGallery(dx < 0 ? currentPhotoIdx + 1 : currentPhotoIdx - 1);
                }
            }
        }, { passive: true });
    }


    // ==========================================================================
    // 4. CURSOR TRAIL (LOVE & PETAL SVG TRAIL)
    // ==========================================================================
    const cursorContainer = document.getElementById('love-cursor-container');
    const cursorConfig = {
        spacing: 22,
        followMouseDirection: true,
        randomFloat: true,
        exitDuration: 250,
        removalInterval: 18,
        maxPoints: 12
    };

    let trailPoints = [];
    let idCounter = 0;
    let lastMoveTime = Date.now();

    function handlePointerMove(clientX, clientY) {
        const createRandomData = () => cursorConfig.randomFloat ? {
            randomX: (Math.random() * 8 - 4),
            randomY: (Math.random() * 8 - 4),
            randomRotate: (Math.random() * 14 - 7)
        } : {};

        if (trailPoints.length === 0) {
            addTrailPoint(clientX, clientY, 0, createRandomData());
        } else {
            const last = trailPoints[trailPoints.length - 1];
            const dx = clientX - last.x;
            const dy = clientY - last.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance >= cursorConfig.spacing) {
                const rawAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
                const computedAngle = cursorConfig.followMouseDirection ? rawAngle : 0;
                const steps = Math.floor(distance / cursorConfig.spacing);

                for (let i = 1; i <= steps; i++) {
                    const t = (cursorConfig.spacing * i) / distance;
                    addTrailPoint(last.x + dx * t, last.y + dy * t, computedAngle, createRandomData());
                }
            }
        }
        lastMoveTime = Date.now();
    }

    function addTrailPoint(x, y, angle, randomData) {
        if (!cursorContainer) return;
        const id = idCounter++;
        const div = document.createElement('div');
        div.className = 'text-cursor-item';
        div.dataset.id = id;

        div.innerHTML = `
            <svg viewBox="0 0 24 24">
                <path fill="#FF2A85" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
        `;

        div.style.left = `${x - 10}px`;
        div.style.top = `${y - 10}px`;
        cursorContainer.appendChild(div);

        if (window.gsap) {
            gsap.fromTo(div,
                { opacity: 0, scale: 0.4, rotation: angle },
                {
                    opacity: 1,
                    scale: 1,
                    rotation: angle + (randomData.randomRotate || 0),
                    x: randomData.randomX || 0,
                    y: randomData.randomY || 0,
                    duration: 0.2,
                    ease: 'power2.out'
                }
            );
        } else {
            div.style.opacity = '1';
        }

        trailPoints.push({ id, element: div, x, y });
        if (trailPoints.length > cursorConfig.maxPoints) {
            removeOldestPoint();
        }
    }

    function removeOldestPoint() {
        if (trailPoints.length === 0) return;
        const oldest = trailPoints.shift();
        if (oldest && oldest.element) {
            if (window.gsap) {
                gsap.to(oldest.element, {
                    opacity: 0,
                    scale: 0.2,
                    duration: 0.2,
                    ease: 'power1.in',
                    onComplete: () => oldest.element.remove()
                });
            } else {
                oldest.element.remove();
            }
        }
    }

    window.addEventListener('mousemove', (e) => handlePointerMove(e.clientX, e.clientY));
    window.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    setInterval(() => {
        if (Date.now() - lastMoveTime > 80 && trailPoints.length > 0) {
            removeOldestPoint();
        }
    }, cursorConfig.removalInterval);


    // ==========================================================================
    // 5. YOUTUBE 2-TRACK PLAYER: HBD VER INDIA & MAC MILLER - CINDERELLA
    // ==========================================================================
    const tracks = [
        { id: 'KnJ7oeJzXyo', title: 'HBD Ver India 🇮🇳🎂' },
        { id: 'jq-upa8tsG4', title: 'Mac Miller - Cinderella 🎶' }
    ];
    let currentTrackIdx = 0;
    let ytPlayer = null;
    let ytReady = false;
    let pendingPlay = false;

    const vinylDisc = document.getElementById('vinyl-disc');
    const songTitleEl = document.getElementById('song-title');
    const songStatus = document.getElementById('song-status');
    const musicToggleBtn = document.getElementById('music-toggle-btn');
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const trackChips = document.querySelectorAll('.track-chip');

    let isMusicPlaying = false;

    function setPlayingUI(playing) {
        isMusicPlaying = playing;
        if (vinylDisc) vinylDisc.classList.toggle('spinning', playing);
        if (songTitleEl) songTitleEl.textContent = tracks[currentTrackIdx].title;
        if (songStatus) songStatus.textContent = playing ? `Playing • ${tracks[currentTrackIdx].title}` : 'Paused • Tap play 🎵';
        if (playIcon) playIcon.classList.toggle('hidden', playing);
        if (pauseIcon) pauseIcon.classList.toggle('hidden', !playing);
    }

    // Load YouTube IFrame Player API
    const ytScript = document.createElement('script');
    ytScript.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(ytScript);

    window.onYouTubeIframeAPIReady = function () {
        ytPlayer = new YT.Player('yt-player', {
            height: '200',
            width: '200',
            videoId: tracks[currentTrackIdx].id,
            playerVars: {
                autoplay: 0,
                controls: 0,
                loop: 1,
                playlist: tracks[currentTrackIdx].id,
                playsinline: 1
            },
            events: {
                onReady: () => {
                    ytReady = true;
                    ytPlayer.setVolume(80);
                    if (pendingPlay) {
                        pendingPlay = false;
                        ytPlayer.playVideo();
                        setPlayingUI(true);
                    }
                },
                onStateChange: (event) => {
                    if (event.data === YT.PlayerState.PLAYING) {
                        setPlayingUI(true);
                    } else if (event.data === YT.PlayerState.PAUSED) {
                        setPlayingUI(false);
                    } else if (event.data === YT.PlayerState.ENDED) {
                        ytPlayer.playVideo();
                    }
                }
            }
        });
    };

    function playMusic() {
        if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
            ytPlayer.playVideo();
            setPlayingUI(true);
        } else {
            pendingPlay = true;
            setPlayingUI(true);
        }
    }

    function pauseMusic() {
        pendingPlay = false;
        if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
            ytPlayer.pauseVideo();
        }
        setPlayingUI(false);
    }

    function switchTrack(trackIdx) {
        currentTrackIdx = trackIdx;
        trackChips.forEach((chip, i) => chip.classList.toggle('active', i === trackIdx));
        document.querySelectorAll('.song-item-btn').forEach((b, i) => b.classList.toggle('active', i === trackIdx));
        if (songTitleEl) songTitleEl.textContent = tracks[currentTrackIdx].title;

        if (ytReady && ytPlayer && typeof ytPlayer.loadVideoById === 'function') {
            ytPlayer.loadVideoById({ videoId: tracks[currentTrackIdx].id });
            setPlayingUI(true);
        } else {
            pendingPlay = true;
            setPlayingUI(true);
        }
    }

    trackChips.forEach((chip) => {
        chip.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(chip.dataset.track, 10) || 0;
            switchTrack(idx);
        });
    });

    if (musicToggleBtn) {
        musicToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isMusicPlaying) pauseMusic();
            else playMusic();
        });
    }


    // ==========================================================================
    // 6. PAGE NAVIGATION & 3D FLOWER BURSTS
    // ==========================================================================
    const page1 = document.getElementById('page-1');
    const page2 = document.getElementById('page-2');
    const envelopeInteractive = document.getElementById('envelope-interactive');
    const waxSeal = document.getElementById('wax-seal');
    const heartStippleClick = document.getElementById('heart-stipple-click');
    const tapHintBtn = document.getElementById('tap-hint-btn');
    const btnBackToP1 = document.getElementById('btn-back-to-p1');
    const wishBurstBtn = document.getElementById('wish-burst-btn');

    function showPage(targetPage) {
        [page1, page2].forEach(p => {
            if (p) {
                p.classList.remove('active');
                p.classList.add('hidden');
            }
        });
        if (targetPage) {
            targetPage.classList.remove('hidden');
            targetPage.classList.add('active');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openEnvelopeAndTransition() {
        if (waxSeal) {
            waxSeal.style.transform = 'translate(-50%, -45%) scale(1.3)';
            waxSeal.style.opacity = '0.7';
        }

        playMusic();
        if (flowerSceneCtrl) flowerSceneCtrl.triggerBurst();

        const envFlap = document.querySelector('.env-flap-top');
        if (envFlap) {
            envFlap.style.transform = 'rotateX(180deg)';
        }

        setTimeout(() => {
            showPage(page2);
            setTimeout(() => {
                if (waxSeal) {
                    waxSeal.style.transform = 'translate(-50%, -45%) scale(1)';
                    waxSeal.style.opacity = '1';
                }
                if (envFlap) envFlap.style.transform = 'rotateX(0deg)';
            }, 600);
        }, 550);
    }

    if (envelopeInteractive) envelopeInteractive.addEventListener('click', openEnvelopeAndTransition);
    if (tapHintBtn) tapHintBtn.addEventListener('click', openEnvelopeAndTransition);
    if (waxSeal) waxSeal.addEventListener('click', (e) => {
        e.stopPropagation();
        openEnvelopeAndTransition();
    });
    if (heartStippleClick) heartStippleClick.addEventListener('click', (e) => {
        e.stopPropagation();
        openEnvelopeAndTransition();
    });
    if (btnBackToP1) btnBackToP1.addEventListener('click', () => showPage(page1));

    const btnModeCard = document.getElementById('btn-mode-card');
    const btnModeSong = document.getElementById('btn-mode-song');
    const songBirthdayPanel = document.getElementById('song-birthday-panel');
    const songItemBtns = document.querySelectorAll('.song-item-btn');
    const songPanelPlayBtn = document.getElementById('song-panel-play-btn');
    const celebrationToast = document.getElementById('celebration-toast');

    function setPage2Mode(mode) {
        const isCard = mode === 'card';
        if (btnModeCard) btnModeCard.classList.toggle('active', isCard);
        if (btnModeSong) btnModeSong.classList.toggle('active', !isCard);
        if (cardStage) cardStage.classList.toggle('hidden', !isCard);
        if (songBirthdayPanel) songBirthdayPanel.classList.toggle('hidden', isCard);
    }

    if (btnModeCard) {
        btnModeCard.addEventListener('click', (e) => {
            e.stopPropagation();
            setPage2Mode('card');
        });
    }

    if (btnModeSong) {
        btnModeSong.addEventListener('click', (e) => {
            e.stopPropagation();
            setPage2Mode('song');
        });
    }

    songItemBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.track, 10) || 0;
            switchTrack(idx);
            songItemBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
        });
    });

    if (songPanelPlayBtn) {
        songPanelPlayBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isMusicPlaying) pauseMusic();
            else playMusic();
        });
    }

    if (wishBurstBtn) {
        wishBurstBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const rect = wishBurstBtn.getBoundingClientRect();
            const clickX = (e.clientX && e.clientX > 0) ? e.clientX : (rect.left + rect.width / 2);
            const clickY = (e.clientY && e.clientY > 0) ? e.clientY : (rect.top + rect.height / 2);
            if (flowerSceneCtrl) flowerSceneCtrl.triggerBurst(true, clickX, clickY);
            createHeartBurst(clickX, clickY);
            if (!isMusicPlaying) playMusic();
            if (celebrationToast) {
                celebrationToast.classList.remove('hidden');
                setTimeout(() => celebrationToast.classList.add('hidden'), 4500);
            }
        });
    }


    // ==========================================================================
    // 7. FLOATING PARTICLES & HEART/FLOWER BURST
    // ==========================================================================
    const particlesContainer = document.getElementById('particles-container');
    const particleSymbols = ['🌸', '🌺', '🌷', '🎂', '✨', '🐑', '💖'];

    function createParticle() {
        if (!particlesContainer) return;
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

        const left = Math.random() * 100;
        const duration = 6 + Math.random() * 7;
        const size = 14 + Math.random() * 16;

        particle.style.left = `${left}vw`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.fontSize = `${size}px`;

        particlesContainer.appendChild(particle);
        setTimeout(() => particle.remove(), duration * 1000);
    }

    setInterval(createParticle, 1100);

    function createHeartBurst(x, y) {
        const burstIcons = ['🌻', '💐', '💖', '❤️', '🎂', '✨', '🌷', '🌸'];
        // 1. Radial explosion strictly centered on exact click/tap point (Windows, Mac, Tablet & HP!)
        for (let i = 0; i < 28; i++) {
            const el = document.createElement('div');
            el.textContent = burstIcons[i % burstIcons.length];
            el.style.position = 'fixed';
            el.style.left = `${x}px`;
            el.style.top = `${y}px`;
            el.style.transform = 'translate(-50%, -50%) scale(0.4)';
            el.style.opacity = '1';
            el.style.fontSize = `${24 + Math.random() * 14}px`;
            el.style.pointerEvents = 'none';
            el.style.zIndex = '9999';
            el.style.transition = 'transform 1.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.4s ease-out';
            document.body.appendChild(el);

            // Force layout reflow so CSS transition always fires cleanly on Windows & Mac
            void el.offsetWidth;

            const angle = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
            const velocity = 95 + Math.random() * 140;
            const dx = Math.cos(angle) * velocity;
            const dy = Math.sin(angle) * velocity - 35;

            el.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.6) rotate(${Math.random() * 180 - 90}deg)`;
            el.style.opacity = '0';

            setTimeout(() => el.remove(), 1450);
        }

        // 2. Full-screen top shower (Sunflowers, Lilies, Hearts & Cakes)
        for (let i = 0; i < 22; i++) {
            const drop = document.createElement('div');
            drop.textContent = burstIcons[i % burstIcons.length];
            drop.style.position = 'fixed';
            drop.style.left = `${5 + Math.random() * 90}vw`;
            drop.style.top = `-40px`;
            drop.style.opacity = '1';
            drop.style.fontSize = `${24 + Math.random() * 16}px`;
            drop.style.pointerEvents = 'none';
            drop.style.zIndex = '9999';
            const dur = 1.6 + Math.random() * 1.1;
            drop.style.transition = `transform ${dur}s cubic-bezier(0.2, 0.8, 0.3, 1), opacity ${dur}s ease`;
            document.body.appendChild(drop);

            void drop.offsetWidth;

            const driftX = (Math.random() - 0.5) * 90;
            drop.style.transform = `translate(${driftX}px, 105vh) rotate(${Math.random() * 360 - 180}deg) scale(1.25)`;
            drop.style.opacity = '0.05';

            setTimeout(() => drop.remove(), dur * 1000 + 100);
        }
    }

});
