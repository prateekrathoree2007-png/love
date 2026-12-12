
// ===================================
// INFINITE LOVE - FIXED HEART EDITION ❤️
// ===================================

const container = document.getElementById("heart-container");

if (!container || typeof THREE === "undefined") {
    throw new Error("Heart container or Three.js library missing!");
}

// ===================================
// THREE.JS SETUP
// ===================================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 38;

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// ===================================
// SOFT HEART AURA ✨
// ===================================

const auraCanvas = document.createElement("canvas");
auraCanvas.width = 256;
auraCanvas.height = 256;

const ctx = auraCanvas.getContext("2d");

const gradient = ctx.createRadialGradient(
    128, 128, 5,
    128, 128, 128
);

gradient.addColorStop(0, "rgba(255,40,190,0.8)");
gradient.addColorStop(0.3, "rgba(190,30,255,0.4)");
gradient.addColorStop(0.7, "rgba(100,20,255,0.1)");
gradient.addColorStop(1, "rgba(0,0,0,0)");

ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 256, 256);

const auraTexture = new THREE.CanvasTexture(auraCanvas);

function createAura(color, opacity, size, z) {

    const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
            map: auraTexture,
            color: color,
            transparent: true,
            opacity: opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );

    sprite.position.set(0, 0, z);
    sprite.scale.set(size, size, 1);

    scene.add(sprite);

    return sprite;
}

const aura = createAura(0xffffff, 0.7, 25, -3);
const pinkAura = createAura(0xff25b8, 0.4, 19, -2);
const centerGlow = createAura(0xffa6f0, 0.3, 8, -0.5);

// ===================================
// HEART PARTICLES ❤️
// ===================================

const particleCount = 5000;

const positions = new Float32Array(particleCount * 3);
const originalPositions = new Float32Array(particleCount * 3);
const velocities = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);

const color = new THREE.Color();

function randomPoint() {

    const t = Math.random() * Math.PI * 2;

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    const fill = Math.sqrt(Math.random());
    const z = (Math.random() - 0.5) * 7 * fill;

    return [
        x * 0.65 * fill,
        y * 0.65 * fill,
        z
    ];
}

// ===================================
// CREATE HEART
// ===================================

for (let i = 0; i < particleCount; i++) {

    const point = randomPoint();
    const index = i * 3;

    positions[index] = point[0];
    positions[index + 1] = point[1];
    positions[index + 2] = point[2];

    originalPositions[index] = point[0];
    originalPositions[index + 1] = point[1];
    originalPositions[index + 2] = point[2];

    const shade = Math.random();

    color.setHSL(
        0.82 + shade * 0.15,
        1,
        0.5 + Math.random() * 0.2
    );

    colors[index] = color.r;
    colors[index + 1] = color.g;
    colors[index + 2] = color.b;
}

const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
);

geometry.setAttribute(
    "color",
    new THREE.BufferAttribute(colors, 3)
);

const material = new THREE.PointsMaterial({
    size: 0.18,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
});

const heart = new THREE.Points(geometry, material);

heart.position.set(0, 0, 0);
scene.add(heart);

// ===================================
// EXPLOSION SYSTEM 💥
// ===================================

let exploded = false;
let reforming = false;
let explosionTimer = 0;

function explodeHeart() {

    if (exploded || reforming) return;

    exploded = true;
    explosionTimer = 2.5;

    for (let i = 0; i < particleCount; i++) {

        const index = i * 3;

        const x = positions[index];
        const y = positions[index + 1];
        const z = positions[index + 2];

        const length =
            Math.sqrt(x * x + y * y + z * z) || 1;

        const force = 0.25 + Math.random() * 0.35;

        velocities[index] =
            (x / length) * force +
            (Math.random() - 0.5) * 0.12;

        velocities[index + 1] =
            (y / length) * force +
            (Math.random() - 0.5) * 0.12;

        velocities[index + 2] =
            (z / length) * force +
            (Math.random() - 0.5) * 0.12;
    }
}

window.addEventListener("pointerdown", (event) => {

    if (event.target.closest("#music-btn")) return;

    explodeHeart();

});

// ===================================
// MOUSE INTERACTION
// ===================================

const mouse = new THREE.Vector2(1000, 1000);

window.addEventListener("pointermove", (event) => {

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;

    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

});

// ===================================
// FLOATING 3D HEARTS
// ===================================

const floatingHearts = [];

function createFloatingHearts() {

    const heartShape = new THREE.Shape();

    heartShape.moveTo(0, 0);

    heartShape.bezierCurveTo(
        -0.5, 0.5, -1, 0.1, 0, -0.6
    );

    heartShape.bezierCurveTo(
        1, 0.1, 0.5, 0.5, 0, 0
    );

    const heartGeometry = new THREE.ShapeGeometry(heartShape);

    for (let i = 0; i < 20; i++) {

        const smallHeart = new THREE.Mesh(
            heartGeometry,
            new THREE.MeshBasicMaterial({
                color: 0xff1493,
                transparent: true,
                opacity: 0.4,
                side: THREE.DoubleSide
            })
        );

        smallHeart.position.set(
            (Math.random() - 0.5) * 35,
            (Math.random() - 0.5) * 25,
            -5
        );

        smallHeart.scale.setScalar(
            0.2 + Math.random() * 0.4
        );

        smallHeart.userData.speed =
            0.005 + Math.random() * 0.01;

        scene.add(smallHeart);

        floatingHearts.push(smallHeart);
    }
}

createFloatingHearts();

// ===================================
// ANIMATION SYSTEM
// ===================================

const clock = new THREE.Clock();

function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.04);
    const time = clock.elapsedTime;

    // HEARTBEAT

    const beat =
        1 +
        Math.pow(Math.max(0, Math.sin(time * 3)), 12) * 0.10 +
        Math.pow(Math.max(0, Math.sin(time * 3 - 0.5)), 20) * 0.035;

    heart.scale.setScalar(beat);

    heart.rotation.y = Math.sin(time * 0.3) * 0.15;

    // AURA PULSE

    const pulse = 1 + Math.sin(time * 3) * 0.06;

    aura.scale.set(25 * pulse, 25 * pulse, 1);

    pinkAura.scale.set(19 * pulse, 19 * pulse, 1);

    centerGlow.scale.set(8 * pulse, 8 * pulse, 1);

    aura.material.opacity =
        0.65 + Math.sin(time * 3) * 0.1;

    pinkAura.material.opacity =
        0.35 + Math.sin(time * 3 + 1) * 0.08;

    centerGlow.material.opacity =
        0.25 + Math.sin(time * 4) * 0.1;

    // EXPLOSION TIMER

    if (exploded) {

        explosionTimer -= delta;

        if (explosionTimer <= 0) {

            exploded = false;
            reforming = true;

        }
    }

    // PARTICLE MOVEMENT

    for (let i = 0; i < particleCount; i++) {

        const index = i * 3;

        if (exploded) {

            positions[index] += velocities[index];

            positions[index + 1] += velocities[index + 1];

            positions[index + 2] += velocities[index + 2];

            velocities[index] *= 0.985;

            velocities[index + 1] *= 0.985;

            velocities[index + 2] *= 0.985;

        } else {

            // RETURN PARTICLES TO ORIGINAL POSITIONS

            const ease = reforming ? 0.055 : 0.035;

            positions[index] +=
                (originalPositions[index] - positions[index]) * ease;

            positions[index + 1] +=
                (originalPositions[index + 1] - positions[index + 1]) * ease;

            positions[index + 2] +=
                (originalPositions[index + 2] - positions[index + 2]) * ease;

            // MOUSE INTERACTION

            if (!reforming) {

                const mx = positions[index] - mouse.x * 15;

                const my = positions[index + 1] - mouse.y * 15;

                const distance = Math.sqrt(mx * mx + my * my);

                if (distance < 4) {

                    const force = (4 - distance) * 0.025;

                    positions[index] +=
                        (mx / (distance || 1)) * force;

                    positions[index + 1] +=
                        (my / (distance || 1)) * force;

                }
            }
        }
    }

    // CHECK WHETHER HEART HAS REFORMED

    if (reforming) {

        let totalDistance = 0;

        for (let i = 0; i < particleCount * 3; i++) {

            totalDistance += Math.abs(
                originalPositions[i] - positions[i]
            );

        }

        if (totalDistance < 0.5) {

            reforming = false;

            for (let i = 0; i < particleCount * 3; i++) {

                positions[i] = originalPositions[i];

                velocities[i] = 0;

            }
        }
    }

    geometry.attributes.position.needsUpdate = true;

    // FLOATING HEARTS

    floatingHearts.forEach((h) => {

        h.position.y += h.userData.speed;

        h.rotation.z += 0.002;

        if (h.position.y > 15) {

            h.position.y = -15;

        }
    });

    renderer.render(scene, camera);
}

animate();

// ===================================
// RESPONSIVE SCREEN
// ===================================

window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

});

// ===================================
// BACKGROUND MUSIC - FIXED 🎵
// ===================================

const music = document.getElementById("background-music");

const musicBtn = document.getElementById("music-btn");

let musicBusy = false;

if (music && musicBtn) {

    music.volume = 0.5;

    musicBtn.textContent = "♫ MUSIC ON";

    music.addEventListener("play", () => {

        musicBtn.textContent = "♫ MUSIC OFF";

    });

    music.addEventListener("pause", () => {

        musicBtn.textContent = "♫ MUSIC ON";

    });

    music.addEventListener("error", () => {

        console.error("Unable to load music file:", music.currentSrc);

    });

    musicBtn.addEventListener("click", async (event) => {

        event.stopPropagation();

        if (musicBusy) return;

        musicBusy = true;

        musicBtn.disabled = true;

        try {

            if (music.paused) {

                await music.play();

            } else {

                music.pause();

            }

        } catch (error) {

            console.error("Music Error:", error);

            musicBtn.textContent = "♫ MUSIC ON";

            alert("Music Error: " + error.message);

        } finally {

            musicBusy = false;

            musicBtn.disabled = false;

        }

    });

}

// ===================================
// FLOATING LOVE PARTICLES ❤️
// ===================================

for (let i = 0; i < 20; i++) {

    const particle = document.createElement("div");

    particle.className = "love-particle";

    particle.textContent = "♥";

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    particle.style.animationDelay =
        Math.random() * 8 + "s";

    particle.style.fontSize =
        (10 + Math.random() * 16) + "px";

    document.body.appendChild(particle);

}
const a = document.getElementById("background-music");

console.log("Audio URL:", a.currentSrc);
console.log("Paused:", a.paused);
console.log("Volume:", a.volume);
console.log("Muted:", a.muted);
console.log("Ready State:", a.readyState);
console.log("Error:", a.error);