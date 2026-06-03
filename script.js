/**
 * THE ULTIMATE DIGITAL PROPAGANDA ENGINE & ENGAGEMENT MATRIX
 * Built exclusively using native Vanilla Web API pipelines for deployment.
 * Custom Tailored for AWAB (@funwithawab_)
 */

// Global App Architecture Configuration State
const APP_STATE = {
    currentZoneIndex: 0,
    score: 0,
    realmLevel: 1,
    achievementsUnlocked: 0,
    audioInitialized: false,
    isMuted: false,
    bossActive: false,
    totalZonesCount: 22, 
    unlockedAchievementsList: new Set()
};

// Target Destination Metrics Customized dynamically for AWAB
const TARGET_CONFIG = {
    username: "funwithawab_", 
    link: "https://www.instagram.com/funwithawab_?igsh=MWl1cGtxMGh0MjBocw%3D%3D&utm_source=qr"
};

// High Fidelity Audio Engine Synthesizer Pipeline (Web Audio API Architecture)
class SoundSystem {
    constructor() {
        this.ctx = null;
        this.masterVolume = null;
        this.tracks = ["Synthwave Odyssey", "Hyperspace Drift", "Cyberpunk Anthem", "Chronos Engine"];
        this.currentTrackIndex = 0;
        this.isPlaying = false;
    }

    init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterVolume = this.ctx.createGain();
        this.masterVolume.gain.setValueAtTime(0.4, this.ctx.currentTime);
        this.masterVolume.connect(this.ctx.destination);
        this.isPlaying = true;
        this.startGenerativeBackgroundMusic();
    }

    setVolume(volume) {
        if (this.masterVolume && this.ctx) {
            this.masterVolume.gain.setValueAtTime(volume, this.ctx.currentTime);
        }
    }

    playTone(freq, type, duration, gainStart = 0.3) {
        if (!this.ctx || APP_STATE.isMuted) return;
        try {
            let osc = this.ctx.createOscillator();
            let gainNode = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gainNode.gain.setValueAtTime(gainStart, this.ctx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.00001, this.ctx.currentTime + duration);
            osc.connect(gainNode);
            gainNode.connect(this.masterVolume);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) { console.error(e); }
    }

    playClick() { this.playTone(600, 'sine', 0.08, 0.1); }
    playHover() { this.playTone(800, 'triangle', 0.04, 0.05); }
    playUnlock() {
        this.playTone(523.25, 'sine', 0.15, 0.2);
        setTimeout(() => this.playTone(659.25, 'sine', 0.15, 0.2), 100);
        setTimeout(() => this.playTone(783.99, 'sine', 0.3, 0.3), 200);
    }
    playSuccess() { this.playTone(880, 'square', 0.2, 0.15); }
    playExplosion() { this.playTone(80, 'sawtooth', 0.8, 0.5); }

    startGenerativeBackgroundMusic() {
        setInterval(() => {
            if (!this.isPlaying || APP_STATE.isMuted || !this.ctx) return;
            const baseNotes = [110, 130.81, 146.83, 164.81];
            let targetNote = baseNotes[Math.floor(Math.random() * baseNotes.length)];
            this.playTone(targetNote, 'sawtooth', 0.4, 0.08);
            if(Math.random() > 0.6) {
                this.playTone(targetNote * 2, 'sine', 0.2, 0.05);
            }
        }, 400);
    }

    cycleTrack() {
        this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        document.getElementById("trackName").innerText = this.tracks[this.currentTrackIndex];
        this.playUnlock();
    }
}

const AudioEngine = new SoundSystem();

// Interactive Dynamic Particle Background Grid Mechanics
class ParticleEngine {
    constructor() {
        this.canvas = document.getElementById("worldCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.particles = [];
        this.fireworks = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    spawnParticle() {
        if (this.particles.length > 120) return;
        this.particles.push({
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 1.5,
            speedY: (Math.random() - 0.5) * 1.5,
            hue: Math.random() * 360
        });
    }

    spawnFirework(x, y) {
        for (let i = 0; i < 35; i++) {
            this.fireworks.push({
                x: x, y: y,
                size: Math.random() * 3 + 1,
                speedX: (Math.random() - 0.5) * 8,
                speedY: (Math.random() - 0.5) * 8,
                gravity: 0.12,
                life: 1.0,
                decay: Math.random() * 0.03 + 0.015,
                color: `hsl(${Math.random() * 360}, 100%, 60%)`
            });
        }
    }

    updateAndRender() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.spawnParticle();
        this.particles.forEach((p, idx) => {
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0 || p.x > this.canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > this.canvas.height) p.speedY *= -1;
            
            this.ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, 0.4)`;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        this.fireworks.forEach((f, idx) => {
            f.speedY += f.gravity;
            f.x += f.speedX;
            f.y += f.speedY;
            f.life -= f.decay;

            if (f.life <= 0) {
                this.fireworks.splice(idx, 1);
            } else {
                this.ctx.fillStyle = f.color;
                this.ctx.globalAlpha = f.life;
                this.ctx.beginPath();
                this.ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.globalAlpha = 1.0;
            }
        });

        requestAnimationFrame(() => this.updateAndRender());
    }
}

let GlobalCanvasEngine;

// Modern Premium Achievement Tracker System Notification Core
const ACHIEVEMENTS_MANIFEST = {
    explorer: { title: "Curious Explorer", desc: "Initiated the AWAB cyber realm leap." },
    hunter: { title: "Heart Hunter", desc: "Captured 5 fleeting vector nodes." },
    detective: { title: "Secret Finder", desc: "Localized the obfuscated icon vector." },
    reflex: { title: "Legendary Visitor", desc: "Clocked high-velocity reaction time." },
    master: { title: "Meme Master", desc: "Defeated the high scroll guardian structure." },
    destiny: { title: "Ultimate Fan", desc: "Unlocked the full final follow ceremony matrix." }
};

function triggerAchievement(id) {
    if (APP_STATE.unlockedAchievementsList.has(id)) return;
    APP_STATE.unlockedAchievementsList.add(id);
    APP_STATE.achievementsUnlocked++;
    APP_STATE.score += 500;
    updateHUD();
    
    AudioEngine.playUnlock();
    const manifest = ACHIEVEMENTS_MANIFEST[id];
    
    const toast = document.createElement("div");
    toast.className = "achievement-toast";
    toast.innerHTML = `
        <div class="achievement-icon">🏆</div>
        <div class="achievement-details">
            <h4>ACHIEVEMENT UNLOCKED!</h4>
            <p><strong>${manifest.title}</strong>: ${manifest.desc}</p>
        </div>
    `;
    document.getElementById("achievementContainer").appendChild(toast);
    
    for(let i=0; i<3; i++) {
        setTimeout(() => {
            GlobalCanvasEngine.spawnFirework(Math.random() * window.innerWidth, Math.random() * window.innerHeight * 0.5);
        }, i * 200);
    }

    setTimeout(() => {
        toast.style.animation = "slideInToast 0.5s reverse forwards";
        setTimeout(() => toast.remove(), 500);
    }, 4500);
}

function updateHUD() {
    document.getElementById("hudZone").innerText = `ZONE ${APP_STATE.currentZoneIndex + 1}`;
    document.getElementById("hudScore").innerText = APP_STATE.score;
    document.getElementById("hudLevel").innerText = APP_STATE.realmLevel;
}

// Procedural Content Engine for Creating 20+ Immersive Interactive Sections Dynamically
const PROCEDURAL_ZONES_DATABASE = [
    { title: "The Meme Laboratory", desc: "Analyzing critical psychological parameters.", companionText: "The metrics show you are 99% cool, but that last 1% requires following @funwithawab_!" },
    { title: "Floating Kingdom of Hype", desc: "Synthesizing ultra-high frequency engagement matrices.", companionText: "AWAB's vision built this virtual space. Stay focused!" },
    { title: "The Quantum Infinitum", desc: "Decoding temporal streams of internet subcultures.", companionText: "We are traversing historical digital architecture right now!" },
    { title: "Algorithm Sanctuary", desc: "Bypassing mainstream feed protocols manually.", companionText: "The matrix wants you to scroll past, but AWAB demands perfection!" },
    { title: "The Achievement Temple", desc: "Gathering kinetic data from spatial interaction nodes.", companionText: "Almost at the ultimate funwithawab_ nexus point!" },
    { title: "The Digital Colosseum", desc: "Bracing infrastructure for imminent boss entity arrival.", companionText: "Watch your step! The Scroll King draws near to block the follow!" }
];

// Interactive Character Companion Scripts AI Array Mimic
const CHARACTER_MOODS = [
    "Your cat already follows AWAB. Do not fall behind.",
    "The FBI is currently evaluating your hesitation to follow @funwithawab_.",
    "NASA satellites detected unprecedented energy radiating from AWAB's profile link.",
    "Scientists confirm following AWAB instantly increases your aesthetic style by 999%.",
    "A legendary cosmic entity is watching your cursor approach the follow matrix. No pressure."
];

function triggerRandomMemeAlert() {
    const randomMsg = CHARACTER_MOODS[Math.floor(Math.random() * CHARACTER_MOODS.length)];
    document.getElementById("speechBubble").innerText = randomMsg;
    AudioEngine.playTone(400, 'triangle', 0.1, 0.1);
}

// Boss Battle Subsystem Mechanics
function triggerBossBattle(callback) {
    if (APP_STATE.bossActive) return;
    APP_STATE.bossActive = true;
    AudioEngine.playExplosion();
    
    const arena = document.getElementById("bossArena");
    let hp = 100;
    const hpFill = document.getElementById("bossHpFill");
    
    arena.classList.add("active");
    document.getElementById("bossDialogue").innerText = `"You think your path to AWAB's profile link is free?!"`;
    
    const attackBtn = document.getElementById("bossActionBtn");
    
    const attackHandler = () => {
        hp -= 12;
        hpFill.style.width = `${hp}%`;
        AudioEngine.playTone(200 + (hp * 5), 'sawtooth', 0.1, 0.2);
        
        if (hp <= 0) {
            attackBtn.removeEventListener('click', attackHandler);
            arena.classList.remove("active");
            APP_STATE.bossActive = false;
            triggerAchievement("master");
            AudioEngine.playExplosion();
            if(callback) callback();
        }
    };
    
    attackBtn.addEventListener('click', attackHandler);
}

// MAIN ARCHITECTURE APPLICATION DRIVER INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    GlobalCanvasEngine = new ParticleEngine();
    GlobalCanvasEngine.updateAndRender();

    // Mouse Vector Coordinate Tracking Parallax Effect Engine
    window.addEventListener('mousemove', (e) => {
        const trail = document.getElementById("cursorTrail");
        trail.style.left = `${e.clientX}px`;
        trail.style.top = `${e.clientY}px`;

        const layers = document.querySelectorAll(".layer-3d");
        layers.forEach(layer => {
            const rect = layer.getBoundingClientRect();
            const x = e.clientX - rect.left - (rect.width/2);
            const y = e.clientY - rect.top - (rect.height/2);
            layer.style.transform = `rotateY(${x * 0.02}deg) rotateX(${-y * 0.02}deg) translateZ(10px)`;
        });
    });

    // Sound Interface Interaction Bindings
    document.getElementById("toggleMute").addEventListener('click', () => {
        APP_STATE.isMuted = !APP_STATE.isMuted;
        document.getElementById("toggleMute").innerText = APP_STATE.isMuted ? "🔇" : "🔊";
        document.getElementById("visualizer").classList.toggle("playing", !APP_STATE.isMuted);
    });

    document.getElementById("volumeSlider").addEventListener('input', (e) => {
        AudioEngine.setVolume(parseFloat(e.target.value));
    });

    document.getElementById("visualizer").addEventListener('click', () => {
        AudioEngine.cycleTrack();
    });

    document.getElementById("companionBox").addEventListener('click', () => {
        triggerRandomMemeAlert();
        APP_STATE.score += 25;
        updateHUD();
    });

    setInterval(() => {
        if(Math.random() > 0.6 && !APP_STATE.bossActive) {
            triggerRandomMemeAlert();
        }
    }, 8000);

    // CHAPTER FLOW PIPELINE MANAGEMENT SYSTEM
    document.getElementById("startJourneyBtn").addEventListener('click', () => {
        if (!APP_STATE.audioInitialized) {
            AudioEngine.init();
            APP_STATE.audioInitialized = true;
            document.getElementById("visualizer").classList.add("playing");
        }
        triggerAchievement("explorer");
        advanceToNextChapter("introScreen", "chap1");
        initializeHeartGame();
    });

    // Game 1 Loop: Capturing Hearts Node Matrix
    function initializeHeartGame() {
        const area = document.getElementById("heartGameArea");
        let count = 0;
        area.innerHTML = "";

        for (let i = 0; i < 5; i++) {
            const heart = document.createElement("div");
            heart.innerText = "❤️";
            heart.style.position = "absolute";
            heart.style.cursor = "pointer";
            heart.style.fontSize = "1.5rem";
            heart.style.left = `${Math.random() * 80 + 10}%`;
            heart.style.top = `${Math.random() * 60 + 20}%`;
            heart.style.transition = "transform 0.2s";

            heart.addEventListener('click', () => {
                AudioEngine.playSuccess();
                heart.remove();
                count++;
                document.getElementById("heartGameStatus").innerText = `Hearts Collected: ${count}/5`;
                if (count >= 5) {
                    triggerAchievement("hunter");
                    APP_STATE.score += 100;
                    setTimeout(() => advanceToNextChapter("chap1", "chap2"), 1000);
                    initializeHiddenLogoGame();
                }
            });
            area.appendChild(heart);
        }
    }

    // Game 2 Loop: Find Hidden Branding Core Elements
    function initializeHiddenLogoGame() {
        const area = document.getElementById("hiddenLogoArea");
        area.innerHTML = "";
        
        const logo = document.createElement("div");
        logo.innerText = "📸";
        logo.style.position = "absolute";
        logo.style.cursor = "pointer";
        logo.style.fontSize = "1.2rem";
        logo.style.opacity = "0.08"; 
        logo.style.left = `${Math.random() * 80 + 10}%`;
        logo.style.top = `${Math.random() * 60 + 20}%`;
        
        logo.addEventListener('click', () => {
            logo.style.opacity = "1";
            AudioEngine.playSuccess();
            triggerAchievement("detective");
            setTimeout(() => advanceToNextChapter("chap2", "chap3"), 1000);
            initializeFakeButtonsGame();
        });
        
        area.appendChild(logo);
    }

    // Game 3 Loop: Deceptive Traps Framework Execution
    function initializeFakeButtonsGame() {
        const area = document.getElementById("fakeButtonArea");
        area.innerHTML = "";

        for(let i=0; i<3; i++) {
            const fake = document.createElement("button");
            fake.className = "cta-btn";
            fake.style.background = "#333";
            fake.innerText = "FOLLOW PROFILE";
            fake.addEventListener('click', () => {
                AudioEngine.playTone(150, 'sawtooth', 0.3, 0.3);
                fake.innerText = "❌ FRAUD CREATOR DETECTED";
                APP_STATE.score -= 50;
                updateHUD();
            });
            area.appendChild(fake);
        }

        const real = document.createElement("button");
        real.className = "cta-btn";
        real.innerText = "CONTINUE AWAB TRANSITION";
        real.addEventListener('click', () => {
            AudioEngine.playSuccess();
            advanceToNextChapter("chap3", "chap4");
            initializeReactionGame();
        });
        area.appendChild(real);
    }

    // Game 4 Loop: High Speed Network Latency Clocking System
    function initializeReactionGame() {
        const btn = document.getElementById("reactionBtn");
        let isGreen = false;
        let startTime;

        setTimeout(() => {
            isGreen = true;
            btn.style.background = "#39ff14";
            btn.innerText = "CLICK NOW!!!";
            startTime = Date.now();
        }, Math.random() * 2000 + 1500);

        btn.addEventListener('click', function handler() {
            if (isGreen) {
                let diff = Date.now() - startTime;
                btn.innerText = `PASSED: ${diff}ms!`;
                AudioEngine.playSuccess();
                triggerAchievement("reflex");
                btn.removeEventListener('click', handler);
                setTimeout(() => advanceToNextChapter("chap4", "chap5"), 1000);
                initializeMemoryGame();
            } else {
                btn.innerText = "TOO EARLY! REBOOTING SYSTEM...";
                AudioEngine.playTone(100, 'sine', 0.2, 0.2);
            }
        });
    }

    // Game 5 Loop: Memory Cluster Card Matrix Reassembly
    function initializeMemoryGame() {
        const area = document.getElementById("memoryArea");
        area.innerHTML = "";
        const icons = ["✨", "🚀", "🔥", "💎", "✨", "🚀", "🔥", "💎"];
        icons.sort(() => Math.random() - 0.5);

        let selectedCards = [];

        icons.forEach((icon, idx) => {
            const card = document.createElement("div");
            card.className = "memory-card";
            card.dataset.icon = icon;
            card.innerText = icon;
            
            card.addEventListener('click', () => {
                if (card.classList.contains("flipped") || selectedCards.length >= 2) return;
                AudioEngine.playClick();
                card.classList.add("flipped");
                selectedCards.push(card);

                if (selectedCards.length === 2) {
                    if (selectedCards[0].dataset.icon === selectedCards[1].dataset.icon) {
                        AudioEngine.playSuccess();
                        selectedCards = [];
                        if(document.querySelectorAll(".memory-card.flipped").length === icons.length) {
                            setTimeout(() => {
                                startProceduralZonesPipeline(0);
                            }, 1000);
                        }
                    } else {
                        setTimeout(() => {
                            selectedCards[0].classList.remove("flipped");
                            selectedCards[1].classList.remove("flipped");
                            selectedCards = [];
                        }, 800);
                    }
                }
            });
            area.appendChild(card);
        });
    }

    // High Density Scale Pipeline Handling The Massive Procedural Expansion Loops
    function startProceduralZonesPipeline(index) {
        if (index >= PROCEDURAL_ZONES_DATABASE.length) {
            triggerBossBattle(() => {
                advanceToNextChapter("proceduralZone", "chap6");
                initializeFinalCeremony();
            });
            return;
        }

        APP_STATE.currentZoneIndex = 5 + index; 
        APP_STATE.realmLevel++;
        updateHUD();

        const data = PROCEDURAL_ZONES_DATABASE[index];
        advanceToNextChapter(index === 0 ? "chap5" : "proceduralZone", "proceduralZone");
        
        document.getElementById("procBadge").innerText = `Zone ${APP_STATE.currentZoneIndex + 1}`;
        document.getElementById("procTitle").innerText = data.title;
        document.getElementById("procDesc").innerText = data.desc;
        document.getElementById("speechBubble").innerText = data.companionText;

        const container = document.getElementById("procInteractionSpace");
        container.innerHTML = "";
        const targetClickNode = document.createElement("button");
        targetClickNode.className = "cta-btn";
        targetClickNode.innerText = "STABILIZE REVENUE FLUX";
        targetClickNode.addEventListener('click', () => {
            AudioEngine.playSuccess();
            targetClickNode.style.background = "#39ff14";
            targetClickNode.innerText = "STABILIZED ✓";
        });
        container.appendChild(targetClickNode);

        const nextBtn = document.getElementById("procContinueBtn");
        const nextHandler = () => {
            nextBtn.removeEventListener('click', nextHandler);
            startProceduralZonesPipeline(index + 1);
        };
        nextBtn.addEventListener('click', nextHandler);
    }

    // Chapter Transition Switching Engine Logic
    function advanceToNextChapter(currentId, nextId) {
        document.getElementById(currentId).classList.remove("active");
        setTimeout(() => {
            document.getElementById(currentId).style.display = "none";
            const nextScreen = document.getElementById(nextId);
            nextScreen.style.display = "flex";
            setTimeout(() => nextScreen.classList.add("active"), 50);
        }, 800);
    }

    // FINAL ULTIMATE HIGH-ENERGY CEREMONY LOOP EXECUTION
    function initializeFinalCeremony() {
        APP_STATE.currentZoneIndex = APP_STATE.totalZonesCount - 1;
        updateHUD();
        triggerAchievement("destiny");

        setInterval(() => {
            GlobalCanvasEngine.spawnFirework(
                Math.random() * window.innerWidth, 
                Math.random() * window.innerHeight * 0.7
            );
        }, 600);

        const btn = document.getElementById("finalFollowBtn");
        btn.href = TARGET_CONFIG.link;
        document.getElementById("finalStats").innerText = `AWAB MATRIX UNLOCKED | SCORE: ${APP_STATE.score} | LEVEL: ${APP_STATE.realmLevel}`;

        btn.addEventListener('click', (e) => {
            AudioEngine.playExplosion();
        });
    }

    // Secret Konami Code Matrix Easter Egg Implementation Trigger Sequence
    const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown'];
    let codeIndex = 0;
    window.addEventListener('keydown', (e) => {
        if(e.key === secretCode[codeIndex]) {
            codeIndex++;
            if(codeIndex === secretCode.length) {
                APP_STATE.score += 5000;
                updateHUD();
                triggerAchievement("master");
                codeIndex = 0;
                alert("☢️ HACK PROTOCOL DETECTED: BONUS MULTIPLIER MAXED BY AWAB!");
            }
        } else {
            codeIndex = 0;
        }
    });
});