// =========================================================
// TAMAN KECIL 2025–2030 — FLOWEE & ABUN EDITION
// =========================================================

// 1. DATA 5 FOTO MISI UTAMA DI TAMAN
const PHOTO_QUEST_ITEMS = [
    { id: 1, img: "galeri/foto30.jpg", title: "20 Jun 2026 • Couple Biru", caption: "couple biru muda nii yeayyy, liat deh senyumnya cayanggg manis bangettt bikin meleleh eheee lopp.", x: -5.5, z: 4.5 },
    { id: 2, img: "galeri/foto31.jpg", title: "30 Jun 2026 • Hutan Pinus", caption: "tuhhh sayang maaa canciii bangett di tengah hutan gituuu, gimana aku ga was-was aghhh lope uuu.", x: 14.5, z: 6.5 },
    { id: 3, img: "galeri/foto32.jpg", title: "30 Jun 2026 • Telaga Hijau", caption: "wkwkwkw ketawa paling lepas di tepi telaga! mata sampe sipit gini, bahagia banget asliii kalau lagi bareng sayang.", x: -14.0, z: 4.0 },
    { id: 4, img: "galeri/foto6.jpg", title: "03 Sep 2026 • Bougenville", caption: "luvee look bunga di belakang aja malu lihat sayang lhooooo, canciii kebangetennn ehe.", x: 9.0, z: -3.5 },
    { id: 5, img: "galeri/foto28.jpg", title: "30 Okt 2026 • Taman Bunga", caption: "idi idiiiiii awww lucunaaaaaaa cewe ciapaciiii pake bunga di telinga gini gemes poll huhuu.", x: 2.2, z: 11.0 }
];

// SEMUA 32 FOTO REKAP 2026 (galeri/foto1.jpg - foto32.jpg)
const ALBUM_2026_FULL = Array.from({ length: 32 }, (_, i) => ({
    id: i + 1,
    img: `galeri/foto${i + 1}.jpg`,
    title: `Kenangan #${i + 1} (2026)`,
    caption: `momen manis sayang di foto #${i + 1} tahun 2026 eheee lopp.`
}));
ALBUM_2026_FULL[29] = { id: 30, img: "galeri/foto30.jpg", title: "20 Jun • Kemeja Biru", caption: "couple biru muda nii yeayyy, liat deh senyumnya cayanggg, manis bangettt bikin meleleh eheee lopp." };
ALBUM_2026_FULL[30] = { id: 31, img: "galeri/foto31.jpg", title: "30 Jun • Jalur Hutan", caption: "duduk cantikk di jalur hutan pinus kena cahaya matahari, anggun banget sih sayang pakai rok putih gini, bak bidadari nyasar di hutan mweheh." };
ALBUM_2026_FULL[31] = { id: 32, img: "galeri/foto32.jpg", title: "30 Jun • Tepi Telaga", caption: "wkwkwkw ketawa paling lepas di tepi telaga hijau! liat mata kita sampe sipit gini, bahagia banget asliii kalau lagi bareng sayang." };
ALBUM_2026_FULL[5] = { id: 6, img: "galeri/foto6.jpg", title: "03 Sep • Bougenville", caption: "tuhh liat bunga bougenville di belakang aja minder liat cancinya sayang, pose manis gini bikin aku makin jatuh cinta lhoooo." };
ALBUM_2026_FULL[27] = { id: 28, img: "galeri/foto28.jpg", title: "30 Okt • Taman Bunga", caption: "kerudung pinky ditambah bunga kecil di telinga, idiii lucunaaaa cewe ciapaciiii ini gemes banget asli dah huhuu." };
ALBUM_2026_FULL[28] = { id: 29, img: "galeri/foto29.jpg", title: "PPL-KKN • Semangat!", caption: "cieee yang udah pake ID card PPL-KKN, keren bangettt calon ibu guru hebat! capeknya kalah sama semangatnya sayang, bangga banget akuuu." };

const ALBUM_2025_PHOTOS = [
    { id: 1, img: "https://flowee2025.vercel.app/galeri/foto1.jpg", title: "2025 • Awal Kita", caption: "awalnya malu banget ajak sayang foto, tapi akhirnya mauu ehe." },
    { id: 2, img: "https://flowee2025.vercel.app/galeri/foto6.jpg", title: "2025 • Menjer", caption: "memandang hamparan air dan rindu di Telaga Menjer." },
    { id: 3, img: "https://flowee2025.vercel.app/galeri/foto7.jpg", title: "2025 • Di Atas Khayangan", caption: "menemani lembutnya sinar mentari dan udara sejuk bersama sayang." },
    { id: 4, img: "https://flowee2025.vercel.app/galeri/foto11.jpg", title: "2025 • Ponyoo", caption: "versi agak ngga eling tapi tetep paling lucuuu." },
    { id: 5, img: "https://flowee2025.vercel.app/galeri/foto16.jpg", title: "2025 • Kulineran", caption: "pasangan yang doyan makan dari 2025 sampai sekarang wkwk." },
    { id: 6, img: "https://flowee2025.vercel.app/galeri/foto21.jpg", title: "2025 • Outfit Check", caption: "style favorit yang selalu bikin meleleh liat sayang." },
    { id: 7, img: "https://flowee2025.vercel.app/galeri/foto26.jpg", title: "2025 • Taman Bunga", caption: "bunga di belakang aja malu lihat cantiknya sayang lho." },
    { id: 8, img: "https://flowee2025.vercel.app/galeri/foto30.jpg", title: "2025 • My Luvee", caption: "binar mata paling teduh yang selalu jadi rumah." }
];

// Load custom captions from captions.js or editor-foto.html (localStorage)
try {
    const lsAlbum = JSON.parse(localStorage.getItem('rekap2026_custom_album') || 'null');
    const lsQuest = JSON.parse(localStorage.getItem('rekap2026_custom_quest') || 'null');
    const sourceAlbum = Array.isArray(lsAlbum) ? lsAlbum : (window.CUSTOM_CAPTIONS && Array.isArray(window.CUSTOM_CAPTIONS.album) ? window.CUSTOM_CAPTIONS.album : null);
    const sourceQuest = Array.isArray(lsQuest) ? lsQuest : (window.CUSTOM_CAPTIONS && Array.isArray(window.CUSTOM_CAPTIONS.quest) ? window.CUSTOM_CAPTIONS.quest : null);

    if (sourceAlbum && sourceAlbum.length > 0) {
        ALBUM_2026_FULL.length = 0;
        sourceAlbum.forEach((item, idx) => {
            ALBUM_2026_FULL.push({ id: idx + 1, img: item.img, title: item.title, caption: item.caption });
        });
    }
    if (sourceQuest && sourceQuest.length === 5) {
        sourceQuest.forEach((item, idx) => {
            if (PHOTO_QUEST_ITEMS[idx]) {
                PHOTO_QUEST_ITEMS[idx].img = item.img;
                PHOTO_QUEST_ITEMS[idx].title = item.title;
                PHOTO_QUEST_ITEMS[idx].caption = item.caption;
            }
        });
    }
} catch (_) {}

const LETTER_CONTENT = {
    2025: `Hai, Sayang.

Di sinilah semua kenangan tahun 2025 kita tersimpan rapi. Tahun di mana dua langkah kecil mulai belajar berjalan beriringan, mengeja arti kata rumah di setiap tawa dan lelah yang kita bagi bersama.

Terima kasih telah hadir dan menemani tahun 2025 dengan begitu sabar. Banyak tempat baru yang kita tapaki, banyak cerita sederhana di tepi jalan, dan banyak pelajaran berharga yang menjadikan kita semakin kuat hingga hari ini.

Selamat bertumbuh, Sayang. Mari putar kembali video kenangan 2025 atau kunjungi lagi rumah pertama kita di website 2025.`,
    2026: `Hai, Sayang. Hai, Flowee.

Tepat di penghujung tahun 2026 ini, sang penulis kembali menundukkan rasa syukur atas hadirnya sang bidadari yang telah melewati begitu banyak musim bersamanya. Dari pagi yang dimulai dengan langkah sederhana, perjalanan jauh menembus kabut dan rimbunnya pepohonan, hingga hari-hari sibuk yang tetap sayang jalani dengan senyum paling teduh.

Begitu banyak badai kecil yang sempat menerpa, begitu banyak lelah yang diam-diam sayang simpan di balik tawa yang terlihat ceria. Namun begitulah sayang, sang bidadari yang tak pernah lelah berjuang, bukan hanya untuk dirinya sendiri, melainkan untuk kita.

Terima kasih telah bertahan, bertumbuh, dan tetap menjadi satu-satunya yang terbaik bagi sang penulis. Maafkan jika dalam proses mencintai sayang di tahun 2026 ini, masih ada luka atau kecewa yang sempat tertoreh. Satu hal yang pasti, selama kita masih ada, terima dan kasih akan selalu menjadi kalimat yang bergema di setiap langkah.

Selamat ulang tahun untuk 6 Desember kemarin dan selamat menutup tahun 2026, Sayang. Untuk itu, aku, Nowo Abimanyu, berjanji akan terus membersamai sang bidadari, menjaga harapan kita agar tetap menyala dari rumah ke rumah, dari tahun 2027 hingga selamanya.

Love you, Sayang. Sekarang, silakan tiup lilin harapannya dan saksikan video rekap 2026 kita.`
};

// =========================================================
// AUDIO RETRO & COZY BGM (WEB AUDIO API)
// =========================================================
let sfxEnabled = true;
let musicEnabled = false;
let audioCtx = null;
let bgmInterval = null;
let bgmStep = 0;

function ensureAudio() {
    if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function playTone(freq, dur, type = 'triangle', vol = 0.08, delay = 0) {
    if (!sfxEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
}

const BGM_MELODY = [
    523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 659.25,
    440.00, 523.25, 659.25, 783.99, 659.25, 523.25, 493.88, 587.33,
    349.23, 440.00, 523.25, 659.25, 587.33, 523.25, 493.88, 440.00,
    392.00, 493.88, 587.33, 783.99, 659.25, 587.33, 523.25, 392.00
];
const BGM_BASS = [261.63, 261.63, 220.00, 220.00, 174.61, 174.61, 196.00, 196.00];

function startCozyBGM() {
    ensureAudio();
    if (!audioCtx || bgmInterval) return;
    musicEnabled = true;
    bgmInterval = setInterval(() => {
        if (!musicEnabled || !audioCtx) return;
        const now = audioCtx.currentTime;
        const note = BGM_MELODY[bgmStep % BGM_MELODY.length];

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.13, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.45);

        if (bgmStep % 4 === 0) {
            const bass = BGM_BASS[Math.floor(bgmStep / 4) % BGM_BASS.length];
            const bOsc = audioCtx.createOscillator();
            const bGain = audioCtx.createGain();
            bOsc.type = 'triangle';
            bOsc.frequency.setValueAtTime(bass, now);
            bGain.gain.setValueAtTime(0.001, now);
            bGain.gain.linearRampToValueAtTime(0.10, now + 0.05);
            bGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
            bOsc.connect(bGain);
            bGain.connect(audioCtx.destination);
            bOsc.start(now);
            bOsc.stop(now + 1.15);
        }
        bgmStep++;
    }, 340);
}

function stopCozyBGM() {
    musicEnabled = false;
    if (bgmInterval) {
        clearInterval(bgmInterval);
        bgmInterval = null;
    }
}

const sfxStep = () => playTone(190 + Math.random() * 40, 0.045, 'triangle', 0.07);
const sfxOpen = () => {
    playTone(440, 0.09, 'sine', 0.16, 0);
    playTone(587.33, 0.14, 'sine', 0.18, 0.06);
};
const sfxChime = () => {
    playTone(523.25, 0.12, 'triangle', 0.18, 0);
    playTone(659.25, 0.12, 'triangle', 0.18, 0.08);
    playTone(783.99, 0.14, 'triangle', 0.2, 0.16);
    playTone(1046.5, 0.28, 'sine', 0.22, 0.24);
};
const sfxLocked = () => {
    playTone(220, 0.1, 'sawtooth', 0.12, 0);
    playTone(185, 0.14, 'sawtooth', 0.12, 0.09);
};
const sfxSnap = () => {
    playTone(1100, 0.04, 'square', 0.14, 0);
    playTone(720, 0.07, 'triangle', 0.14, 0.04);
};

// =========================================================
// PROCEDURAL PIXEL-ART TEXTURES
// =========================================================
function makePixelTexture(w, h, drawFn, repeatX = 1, repeatY = 1) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    if (repeatX > 1 || repeatY > 1) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(repeatX, repeatY);
    }
    return tex;
}

const grassTex = makePixelTexture(32, 32, (ctx) => {
    ctx.fillStyle = '#4e913d';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#5ca349';
    ctx.fillRect(2, 4, 4, 3);
    ctx.fillRect(18, 12, 5, 3);
    ctx.fillRect(8, 24, 4, 3);
    ctx.fillStyle = '#3f7830';
    ctx.fillRect(14, 4, 3, 2);
    ctx.fillRect(25, 22, 4, 2);
}, 14, 14);

const stonePathTex = makePixelTexture(32, 32, (ctx) => {
    ctx.fillStyle = '#9e9e97';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#b9b9b2';
    ctx.fillRect(1, 1, 14, 14);
    ctx.fillRect(17, 1, 14, 14);
    ctx.fillRect(1, 17, 14, 14);
    ctx.fillRect(17, 17, 14, 14);
    ctx.fillStyle = '#cbcbc4';
    ctx.fillRect(2, 2, 11, 4);
    ctx.fillRect(18, 18, 11, 4);
}, 3, 8);

const woodPlankTex = makePixelTexture(32, 32, (ctx) => {
    ctx.fillStyle = '#b88655';
    ctx.fillRect(0, 0, 32, 32);
    ctx.fillStyle = '#996a3d';
    for (let y = 0; y < 32; y += 8) ctx.fillRect(0, y, 32, 1);
    ctx.fillStyle = '#cca070';
    ctx.fillRect(4, 2, 10, 3);
    ctx.fillRect(18, 18, 10, 3);
}, 4, 4);

function makeRoofTexture(darkCol, midCol, lineCol) {
    return makePixelTexture(32, 32, (ctx) => {
        ctx.fillStyle = darkCol;
        ctx.fillRect(0, 0, 32, 32);
        ctx.fillStyle = midCol;
        for (let y = 0; y < 32; y += 6) ctx.fillRect(0, y, 32, 3);
        ctx.fillStyle = lineCol;
        for (let y = 4; y < 32; y += 6) ctx.fillRect(0, y, 32, 1);
    }, 4, 3);
}

// FLOWEE SPRITE: Baju & Kerudung Pinky (Front, Back, Left, Right)
function createFloweeTexture(dir = 'down', isWalk = false) {
    return makePixelTexture(32, 42, (ctx) => {
        const outline = '#3a2a1e';
        const hijabDark = '#d64d7a';
        const hijabMid = '#ff7597';
        const hijabLight = '#ff9ebb';
        const skin = '#ffe0c8';
        const tunic = '#ffb3c6';
        const tunicShadow = '#ff8fab';
        const skirt = '#c94c76';

        // Outline kerudung
        ctx.fillStyle = outline;
        ctx.fillRect(9, 2, 14, 1);
        ctx.fillRect(7, 3, 18, 2);
        ctx.fillRect(6, 5, 20, 11);
        ctx.fillRect(7, 16, 18, 5);

        // Kerudung pinky dasar
        ctx.fillStyle = hijabMid;
        ctx.fillRect(9, 3, 14, 2);
        ctx.fillRect(7, 5, 18, 11);
        ctx.fillRect(8, 16, 16, 5);

        ctx.fillStyle = hijabLight;
        ctx.fillRect(10, 4, 11, 3);

        if (dir === 'up') {
            // MEMBELAKANGI KAMERA: Full kerudung belakang + lipatan
            ctx.fillStyle = hijabMid;
            ctx.fillRect(8, 8, 16, 15);
            ctx.fillStyle = hijabLight;
            ctx.fillRect(11, 6, 10, 6);
            ctx.fillStyle = hijabDark;
            ctx.fillRect(9, 17, 14, 2);
            ctx.fillRect(11, 21, 10, 3);

            // Baju belakang
            ctx.fillStyle = outline;
            ctx.fillRect(7, 22, 18, 10);
            ctx.fillStyle = tunic;
            ctx.fillRect(8, 23, 16, 8);
            ctx.fillStyle = hijabMid;
            ctx.fillRect(9, 19, 14, 5);
        } else {
            // DEPAN / SAMPING
            const faceShift = dir === 'left' ? -2 : (dir === 'right' ? 2 : 0);
            ctx.fillStyle = hijabDark;
            ctx.fillRect(7, 14, 18, 2);

            // Wajah
            ctx.fillStyle = skin;
            ctx.fillRect(10 + faceShift, 8, 12, 9);
            ctx.fillRect(11 + faceShift, 17, 10, 1);

            // Mata & pipi
            ctx.fillStyle = '#2b1d14';
            if (dir === 'left') {
                ctx.fillRect(10, 11, 2, 3);
                ctx.fillRect(15, 11, 2, 3);
            } else if (dir === 'right') {
                ctx.fillRect(15, 11, 2, 3);
                ctx.fillRect(20, 11, 2, 3);
            } else {
                ctx.fillRect(12, 11, 2, 3);
                ctx.fillRect(18, 11, 2, 3);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(12, 11, 1, 1);
                ctx.fillRect(18, 11, 1, 1);
            }
            ctx.fillStyle = '#ff8fab';
            ctx.fillRect(10 + faceShift, 14, 2, 1);
            ctx.fillRect(20 + faceShift, 14, 2, 1);

            // Baju tunik pinky
            ctx.fillStyle = outline;
            ctx.fillRect(7, 21, 18, 11);
            ctx.fillStyle = tunic;
            ctx.fillRect(8, 22, 16, 9);
            ctx.fillStyle = tunicShadow;
            ctx.fillRect(8, 22, 2, 8);
            ctx.fillRect(22, 22, 2, 8);

            // Kerudung depan
            ctx.fillStyle = hijabMid;
            ctx.fillRect(10, 18, 12, 6);
            ctx.fillStyle = hijabLight;
            ctx.fillRect(12, 18, 8, 3);
        }

        // Rok pinky tua
        ctx.fillStyle = outline;
        ctx.fillRect(8, 31, 16, 5);
        ctx.fillStyle = skirt;
        ctx.fillRect(9, 31, 14, 4);

        // Sepatu (animasi jalan)
        ctx.fillStyle = outline;
        const leftY = isWalk ? 36 : 36;
        const rightY = isWalk ? 34 : 36;
        ctx.fillRect(10, leftY, 4, 4);
        ctx.fillRect(18, rightY, 4, 4);
        ctx.fillStyle = '#8c3b55';
        ctx.fillRect(11, leftY + 1, 2, 2);
        ctx.fillRect(19, rightY + 1, 2, 2);
    });
}

// ABUN SPRITE (NPC di dalam rumah)
function createAbunTexture() {
    return makePixelTexture(28, 36, (ctx) => {
        ctx.fillStyle = '#2c221e';
        ctx.fillRect(8, 2, 12, 7);
        ctx.fillStyle = '#ffe0c8';
        ctx.fillRect(9, 7, 10, 9);
        ctx.fillStyle = '#2b1d14';
        ctx.fillRect(11, 10, 2, 3);
        ctx.fillRect(15, 10, 2, 3);
        ctx.fillStyle = '#4a6b5d';
        ctx.fillRect(7, 16, 14, 11);
        ctx.fillStyle = '#36454f';
        ctx.fillRect(8, 27, 12, 4);
        ctx.fillStyle = '#4a3525';
        ctx.fillRect(9, 31, 4, 3);
        ctx.fillRect(15, 31, 4, 3);
    });
}

// PAKDHE SPRITE (NPC penjaga kebun & pemberi uang)
function createPakdheTexture() {
    return makePixelTexture(28, 36, (ctx) => {
        ctx.fillStyle = '#d4a373'; // topi jerami
        ctx.fillRect(5, 3, 18, 3);
        ctx.fillRect(8, 1, 12, 3);
        ctx.fillStyle = '#ffe0c8';
        ctx.fillRect(9, 6, 10, 9);
        ctx.fillStyle = '#ffffff'; // jenggot putih
        ctx.fillRect(9, 13, 10, 4);
        ctx.fillStyle = '#2b1d14';
        ctx.fillRect(11, 9, 2, 2);
        ctx.fillRect(15, 9, 2, 2);
        ctx.fillStyle = '#6b8e4e'; // baju pakdhe
        ctx.fillRect(7, 16, 14, 11);
        ctx.fillStyle = '#4a3525';
        ctx.fillRect(8, 27, 12, 6);
    });
}

function createVillagerTexture(hatColor, shirtColor) {
    return makePixelTexture(28, 36, (ctx) => {
        ctx.fillStyle = hatColor;
        ctx.fillRect(7, 2, 14, 6);
        ctx.fillStyle = '#ffe0c8';
        ctx.fillRect(9, 7, 10, 9);
        ctx.fillStyle = '#2b1d14';
        ctx.fillRect(11, 10, 2, 2);
        ctx.fillRect(15, 10, 2, 2);
        ctx.fillStyle = shirtColor;
        ctx.fillRect(7, 16, 14, 11);
        ctx.fillStyle = '#4a3525';
        ctx.fillRect(8, 27, 12, 6);
    });
}

function createTreeTexture(leafDark, leafMid, leafLight, hasFruits = false) {
    return makePixelTexture(32, 40, (ctx) => {
        ctx.fillStyle = '#5c4028';
        ctx.fillRect(13, 24, 6, 15);
        ctx.fillStyle = leafDark;
        ctx.fillRect(4, 8, 24, 18);
        ctx.fillStyle = leafMid;
        ctx.fillRect(6, 4, 20, 17);
        ctx.fillStyle = leafLight;
        ctx.fillRect(9, 6, 12, 9);
        if (hasFruits) {
            ctx.fillStyle = '#ff4d4d';
            ctx.fillRect(8, 12, 4, 4);
            ctx.fillRect(19, 10, 4, 4);
            ctx.fillRect(14, 17, 4, 4);
        }
    });
}

function createChickenTexture() {
    return makePixelTexture(14, 14, (ctx) => {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(3, 5, 7, 5);
        ctx.fillRect(4, 2, 4, 4);
        ctx.fillStyle = '#d94a38';
        ctx.fillRect(5, 1, 2, 1);
        ctx.fillStyle = '#f4a261';
        ctx.fillRect(8, 3, 2, 1);
        ctx.fillRect(4, 10, 1, 2);
        ctx.fillRect(7, 10, 1, 2);
        ctx.fillStyle = '#222';
        ctx.fillRect(7, 3, 1, 1);
    });
}

function createYearSignTexture(yearText, isUnlocked) {
    return makePixelTexture(48, 20, (ctx) => {
        ctx.fillStyle = '#4a3525';
        ctx.fillRect(0, 0, 48, 20);
        ctx.fillStyle = isUnlocked ? '#fdf6e3' : '#d6cfc2';
        ctx.fillRect(2, 2, 44, 16);
        ctx.fillStyle = isUnlocked ? '#2d4d38' : '#7a6f64';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(yearText, 24, 14);
    });
}

function createPhotoOrbTexture() {
    return makePixelTexture(16, 16, (ctx) => {
        ctx.fillStyle = '#4a3525';
        ctx.fillRect(2, 2, 12, 12);
        ctx.fillStyle = '#fdf6e3';
        ctx.fillRect(3, 3, 10, 10);
        ctx.fillStyle = '#ff7597';
        ctx.fillRect(4, 4, 8, 6);
        ctx.fillStyle = '#ffd166';
        ctx.fillRect(6, 5, 3, 3);
    });
}

// =========================================================
// THREE.JS SCENE SETUP (GOLDEN HOUR SUNLIGHT)
// =========================================================
const container = document.getElementById('three-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color('#cbe3be');
scene.fog = new THREE.Fog('#cbe3be', 28, 66);

const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 140);
camera.position.set(0, 7.5, 11);

const isLiveSpectator = new URLSearchParams(window.location.search).has('live');
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: isLiveSpectator });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.BasicShadowMap;
container.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight('#fff6d6', '#769c65', 0.9);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight('#ffdf9e', 1.1);
dirLight.position.set(14, 20, 12);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(512, 512);
dirLight.shadow.camera.left = -24;
dirLight.shadow.camera.right = 24;
dirLight.shadow.camera.top = 24;
dirLight.shadow.camera.bottom = -24;
scene.add(dirLight);

const exteriorGroup = new THREE.Group();
const interiorGroup = new THREE.Group();
interiorGroup.visible = false;
scene.add(exteriorGroup);
scene.add(interiorGroup);

const colliders = [];
const interiorColliders = [];
const photoOrbSprites = [];

function addTexturedBox(parent, w, h, d, colorOrTex, x, y, z, castShadow = true) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = typeof colorOrTex === 'string'
        ? new THREE.MeshLambertMaterial({ color: colorOrTex })
        : new THREE.MeshLambertMaterial({ map: colorOrTex });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
}

function buildYearHouse(x, z, year, roofTex, isUnlocked) {
    // Stone foundation & cream walls
    addTexturedBox(exteriorGroup, 5.4, 0.3, 3.8, '#7e7d77', x, 0.15, z);
    addTexturedBox(exteriorGroup, 5.2, 2.4, 3.6, '#f7f2e7', x, 1.5, z);
    addTexturedBox(exteriorGroup, 0.2, 2.5, 3.7, '#4a3525', x - 2.55, 1.5, z);
    addTexturedBox(exteriorGroup, 0.2, 2.5, 3.7, '#4a3525', x + 2.55, 1.5, z);

    // Pitched Roof
    addTexturedBox(exteriorGroup, 5.8, 0.5, 4.1, roofTex, x, 2.95, z);
    addTexturedBox(exteriorGroup, 4.4, 0.45, 3.0, roofTex, x, 3.4, z);

    // Door & windows
    addTexturedBox(exteriorGroup, 1.1, 1.7, 0.16, '#4a3525', x, 1.05, z + 1.82);
    addTexturedBox(exteriorGroup, 0.9, 1.55, 0.2, isUnlocked ? '#8c5a32' : '#5a534c', x, 1.0, z + 1.85);
    [-1.4, 1.4].forEach(ox => {
        addTexturedBox(exteriorGroup, 1.0, 0.9, 0.16, '#4a3525', x + ox, 1.6, z + 1.82);
        addTexturedBox(exteriorGroup, 0.84, 0.74, 0.2, isUnlocked ? '#ffe89e' : '#7b878c', x + ox, 1.6, z + 1.85);
    });

    // Floating Year Sign above door
    const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: createYearSignTexture(year, isUnlocked) }));
    sign.position.set(x, 2.55, z + 2.1);
    sign.scale.set(1.8, 0.75, 1);
    exteriorGroup.add(sign);

    colliders.push({ minX: x - 2.75, maxX: x + 2.75, minZ: z - 1.95, maxZ: z + 1.95 });
}

const YEAR_HOUSES = [
    { year: 2025, x: -11.0, z: -9.0, unlocked: true, doorX: -11.0, doorZ: -7.0 },
    { year: 2026, x: 0.0, z: -7.0, unlocked: false, doorX: 0.0, doorZ: -5.0 },
    { year: 2027, x: 11.5, z: -9.0, unlocked: false, doorX: 11.5, doorZ: -7.0 },
    { year: 2028, x: -15.5, z: 0.0, unlocked: false, doorX: -15.5, doorZ: 2.0 },
    { year: 2029, x: 15.5, z: -1.5, unlocked: false, doorX: 15.5, doorZ: 0.5 },
    { year: 2030, x: 14.0, z: 10.0, unlocked: false, doorX: 14.0, doorZ: 12.0 }
];

// =========================================================
// BUILD EXTERIOR: TAMAN KECIL LUAS (80x68 GOLDEN HOUR VILLAGE)
// =========================================================
const sunDust = [];

function buildExterior() {
    addTexturedBox(exteriorGroup, 80, 0.4, 68, grassTex, 0, -0.2, 0, false);

    // Cobble Walkways (Diperluas ke seluruh taman)
    addTexturedBox(exteriorGroup, 3.8, 0.08, 26, stonePathTex, 0, 0.04, 5.5, false);
    addTexturedBox(exteriorGroup, 38, 0.06, 2.4, stonePathTex, 0, 0.03, 3.0, false);
    addTexturedBox(exteriorGroup, 2.4, 0.06, 18, stonePathTex, -11.0, 0.03, -2.5, false);
    addTexturedBox(exteriorGroup, 2.4, 0.06, 16, stonePathTex, 15.5, 0.03, 5.0, false);

    // River & Wooden Bridges
    addTexturedBox(exteriorGroup, 3.2, 0.08, 68, '#5ec2d6', 6.4, 0.01, 0, false);
    addTexturedBox(exteriorGroup, 4.2, 0.2, 2.6, woodPlankTex, 6.4, 0.12, 3.0);
    addTexturedBox(exteriorGroup, 4.2, 0.35, 0.14, '#7a5230', 6.4, 0.32, 1.75);
    addTexturedBox(exteriorGroup, 4.2, 0.35, 0.14, '#7a5230', 6.4, 0.32, 4.25);

    // Danau Kecil & Dermaga Kayu (Barat Daya)
    addTexturedBox(exteriorGroup, 8.5, 0.08, 6.5, '#5ec2d6', -18.5, 0.01, 13.5, false);
    addTexturedBox(exteriorGroup, 2.6, 0.16, 3.8, woodPlankTex, -14.5, 0.08, 12.2);

    // Gazebo Santai & Bangku Taman (Tengah Selatan)
    addTexturedBox(exteriorGroup, 3.6, 0.2, 3.6, woodPlankTex, -6.5, 0.1, 12.5);
    addTexturedBox(exteriorGroup, 0.2, 2.2, 0.2, '#7a5230', -8.0, 1.1, 11.0);
    addTexturedBox(exteriorGroup, 0.2, 2.2, 0.2, '#7a5230', -5.0, 1.1, 11.0);
    addTexturedBox(exteriorGroup, 0.2, 2.2, 0.2, '#7a5230', -8.0, 1.1, 14.0);
    addTexturedBox(exteriorGroup, 0.2, 2.2, 0.2, '#7a5230', -5.0, 1.1, 14.0);
    addTexturedBox(exteriorGroup, 4.0, 0.4, 4.0, '#d96b43', -6.5, 2.35, 12.5);
    colliders.push({ minX: -8.3, maxX: -4.7, minZ: 10.7, maxZ: 14.3 });

    // Golden Sunbeams (Cahaya Matahari Hangat)
    const beamGeo = new THREE.PlaneGeometry(4.5, 18);
    const beamMat = new THREE.MeshBasicMaterial({
        color: '#ffe699',
        transparent: true,
        opacity: 0.13,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    [[-4, -1], [3, 2], [-10, 4], [11, 1]].forEach(([bx, bz]) => {
        const beam = new THREE.Mesh(beamGeo, beamMat);
        beam.position.set(bx, 5.5, bz);
        beam.rotation.z = -0.35;
        beam.rotation.y = 0.25;
        exteriorGroup.add(beam);
    });

    // Floating Golden Sun Dust (ringan: 20 partikel)
    const dustGeo = new THREE.PlaneGeometry(0.16, 0.16);
    const dustMat = new THREE.MeshBasicMaterial({ color: '#fff3b0', transparent: true, opacity: 0.75, side: THREE.DoubleSide });
    for (let i = 0; i < 20; i++) {
        const d = new THREE.Mesh(dustGeo, dustMat);
        d.position.set((Math.random() - 0.5) * 38, 0.8 + Math.random() * 4.0, (Math.random() - 0.5) * 30);
        exteriorGroup.add(d);
        sunDust.push({ mesh: d, baseY: d.position.y, phase: Math.random() * 6.28 });
    }

    // 6 Year Houses (2025 - 2030)
    const greenRoof = makeRoofTexture('#2d4d38', '#3b6148', '#213b2a');
    const pinkRoof = makeRoofTexture('#a64266', '#cc5a82', '#822e4c');
    const slateRoof = makeRoofTexture('#464e59', '#5a6473', '#313740');

    YEAR_HOUSES.forEach(h => {
        const rTex = h.year === 2026 ? pinkRoof : (h.year === 2025 ? greenRoof : slateRoof);
        buildYearHouse(h.x, h.z, String(h.year), rTex, h.year === 2025 || h.year === 2026);
    });

    // Pakdhe NPC near Kios Buah (East side)
    addTexturedBox(exteriorGroup, 2.6, 1.8, 1.7, '#f5e9ce', 11.2, 0.9, 2.2);
    addTexturedBox(exteriorGroup, 3.0, 0.4, 2.1, '#4f8f3c', 11.2, 2.0, 2.2);
    colliders.push({ minX: 9.7, maxX: 12.7, minZ: 1.1, maxZ: 3.3 });

    const pakdheSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: createPakdheTexture() }));
    pakdheSprite.position.set(10.0, 0.95, 3.8);
    pakdheSprite.scale.set(1.45, 1.9, 1);
    exteriorGroup.add(pakdheSprite);
    colliders.push({ minX: 9.55, maxX: 10.45, minZ: 3.35, maxZ: 4.25 });

    // Extra NPCs (Budhe di Taman Bunga & Adik di dekat Jembatan)
    const budheSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: createVillagerTexture('#a64266', '#e5989b') }));
    budheSprite.position.set(-5.0, 0.95, 7.5);
    budheSprite.scale.set(1.4, 1.85, 1);
    exteriorGroup.add(budheSprite);
    colliders.push({ minX: -5.45, maxX: -4.55, minZ: 7.05, maxZ: 7.95 });

    const adikSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: createVillagerTexture('#4a6b5d', '#ffd166') }));
    adikSprite.position.set(3.5, 0.85, 4.2);
    adikSprite.scale.set(1.2, 1.6, 1);
    exteriorGroup.add(adikSprite);
    colliders.push({ minX: 3.1, maxX: 3.9, minZ: 3.8, maxZ: 4.6 });

    // Pohon Buah untuk Pakdhe (East-South)
    const fruitTreeTex = createTreeTexture('#2d5a27', '#448238', '#68ad53', true);
    const fruitTree = new THREE.Sprite(new THREE.SpriteMaterial({ map: fruitTreeTex }));
    fruitTree.position.set(10.5, 2.0, 7.0);
    fruitTree.scale.set(3.2, 4.1, 1);
    exteriorGroup.add(fruitTree);
    colliders.push({ minX: 9.8, maxX: 11.2, minZ: 6.3, maxZ: 7.7 });

    // Photo Booth Station (West side)
    addTexturedBox(exteriorGroup, 2.4, 2.2, 0.25, '#ffffff', -8.0, 1.1, -3.2);
    addTexturedBox(exteriorGroup, 2.6, 0.2, 1.8, woodPlankTex, -8.0, 0.1, -2.3);
    addTexturedBox(exteriorGroup, 0.35, 1.35, 0.35, '#2a2d34', -6.8, 0.68, -1.5);
    colliders.push({ minX: -9.3, maxX: -6.7, minZ: -3.5, maxZ: -1.6 });
    colliders.push({ minX: -7.1, maxX: -6.5, minZ: -1.8, maxZ: -1.2 });

    // Mesin Arcade (Near East)
    addTexturedBox(exteriorGroup, 1.1, 2.1, 1.0, '#2a2d34', 11.8, 1.05, -4.4);
    addTexturedBox(exteriorGroup, 0.85, 0.7, 0.15, '#191b20', 11.8, 1.4, -3.86);
    addTexturedBox(exteriorGroup, 1.15, 0.25, 1.05, '#d94a38', 11.8, 2.1, -4.4);
    colliders.push({ minX: 11.1, maxX: 12.5, minZ: -5.0, maxZ: -3.8 });

    // Kotak Surat (di depan jalan batu)
    addTexturedBox(exteriorGroup, 0.22, 0.9, 0.22, '#5c4028', -2.1, 0.45, 5.4);
    addTexturedBox(exteriorGroup, 0.68, 0.46, 0.44, '#ff7597', -2.1, 1.0, 5.4);
    colliders.push({ minX: -2.5, maxX: -1.7, minZ: 5.0, maxZ: 5.8 });

    // Street Lantern Posts (solid)
    [[-2.2, 1.5], [2.2, 1.5], [-2.2, -1.6], [2.2, -1.6], [-8.5, 1.8], [0, 9.0], [13.5, 3.0], [-14.5, 5.0]].forEach(([lx, lz]) => {
        addTexturedBox(exteriorGroup, 0.16, 1.9, 0.16, '#2a2d34', lx, 0.95, lz);
        addTexturedBox(exteriorGroup, 0.34, 0.38, 0.34, '#ffe89e', lx, 1.95, lz);
        colliders.push({ minX: lx - 0.35, maxX: lx + 0.35, minZ: lz - 0.35, maxZ: lz + 0.35 });
    });

    // Trees border (80x68 lush perimeter + inner groves)
    const greenTree = createTreeTexture('#2d5a27', '#448238', '#68ad53');
    const autumnTree = createTreeTexture('#8c3322', '#c44b33', '#e07a5f');
    const sakuraTree = createTreeTexture('#d64d7a', '#ff7597', '#ffb3c6');
    const treePositions = [
        [-28, -22, greenTree], [-20, -24, sakuraTree], [-12, -22, autumnTree], [-5, -18, greenTree],
        [5, -18, sakuraTree], [12, -22, autumnTree], [22, -24, greenTree], [30, -20, sakuraTree],
        [-30, -10, greenTree], [-30, 2, sakuraTree], [-28, 14, autumnTree], [-26, 24, greenTree],
        [-14, 24, sakuraTree], [-2, 24, greenTree], [10, 24, autumnTree], [22, 24, sakuraTree],
        [30, 14, greenTree], [30, 2, autumnTree], [30, -10, greenTree], [22, 6, sakuraTree],
        [-22, -10, sakuraTree], [-18, 6, greenTree]
    ];
    treePositions.forEach(([tx, tz, tex]) => {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex }));
        sp.position.set(tx, 2.0, tz);
        sp.scale.set(3.2, 4.1, 1);
        exteriorGroup.add(sp);
        colliders.push({ minX: tx - 0.7, maxX: tx + 0.7, minZ: tz - 0.7, maxZ: tz + 0.7 });
    });

    // Flower Bushes (solid)
    [[-2.6, -3.2], [2.6, -3.2], [-2.6, -0.2], [2.6, -0.2], [-4.5, 9.5], [13.0, -1.5], [-16.0, 7.0]].forEach(([bx, bz]) => {
        addTexturedBox(exteriorGroup, 1.1, 0.65, 1.1, '#3b7330', bx, 0.32, bz);
        addTexturedBox(exteriorGroup, 0.25, 0.2, 0.25, '#ffffff', bx - 0.2, 0.68, bz + 0.15);
        addTexturedBox(exteriorGroup, 0.25, 0.2, 0.25, '#ffd166', bx + 0.25, 0.68, bz - 0.15);
        colliders.push({ minX: bx - 0.6, maxX: bx + 0.6, minZ: bz - 0.6, maxZ: bz + 0.6 });
    });

    // 5 Photo Orbs
    const orbTex = createPhotoOrbTexture();
    PHOTO_QUEST_ITEMS.forEach(item => {
        const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: orbTex }));
        sp.position.set(item.x, 0.75, item.z);
        sp.scale.set(0.9, 0.9, 1);
        sp.visible = false;
        exteriorGroup.add(sp);
        photoOrbSprites.push({ id: item.id, sprite: sp, baseZ: item.z });
    });
}
buildExterior();

// =========================================================
// BUILD INTERIOR: RUANG KELUARGA (KETEMU ABUN!)
// =========================================================
function buildInterior() {
    addTexturedBox(interiorGroup, 12, 0.3, 10, woodPlankTex, 0, -0.15, 0, false);
    addTexturedBox(interiorGroup, 6.0, 0.05, 4.0, '#ffc2d1', 0, 0.03, 0, false);

    addTexturedBox(interiorGroup, 12, 3.6, 0.3, '#f7f2e7', 0, 1.8, -5.0);
    addTexturedBox(interiorGroup, 0.3, 3.6, 10, '#efe6d5', -6.0, 1.8, 0);
    addTexturedBox(interiorGroup, 0.3, 3.6, 10, '#efe6d5', 6.0, 1.8, 0);

    addTexturedBox(interiorGroup, 2.2, 2.2, 1.0, '#a8523d', -2.8, 1.1, -4.4);
    addTexturedBox(interiorGroup, 1.0, 0.9, 0.2, '#2b1d14', -2.8, 0.45, -3.85);
    addTexturedBox(interiorGroup, 0.6, 0.5, 0.25, '#ffb703', -2.8, 0.3, -3.8);
    interiorColliders.push({ minX: -3.9, maxX: -1.7, minZ: -5.0, maxZ: -3.8 });

    addTexturedBox(interiorGroup, 2.4, 2.4, 0.8, '#7a5230', 2.8, 1.2, -4.4);
    addTexturedBox(interiorGroup, 2.0, 0.25, 0.6, '#ff7597', 2.8, 1.6, -4.3);
    addTexturedBox(interiorGroup, 2.0, 0.25, 0.6, '#4f8f3c', 2.8, 1.0, -4.3);
    interiorColliders.push({ minX: 1.6, maxX: 4.0, minZ: -5.0, maxZ: -3.9 });

    addTexturedBox(interiorGroup, 2.8, 0.9, 1.1, '#4f8a8b', 0, 0.45, -2.5);
    addTexturedBox(interiorGroup, 2.8, 0.6, 0.3, '#3b6a6b', 0, 1.05, -2.9);
    addTexturedBox(interiorGroup, 1.4, 0.45, 0.8, '#8c5a32', 0, 0.22, -0.8);
    interiorColliders.push({ minX: -1.4, maxX: 1.4, minZ: -3.1, maxZ: -1.9 });
    interiorColliders.push({ minX: -0.75, maxX: 0.75, minZ: -1.25, maxZ: -0.35 });

    addTexturedBox(interiorGroup, 1.6, 0.06, 1.0, '#b85d43', 0, 0.04, 4.2, false);

    // Abun Sprite inside!
    const abunSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: createAbunTexture() }));
    abunSprite.position.set(1.8, 0.95, -0.6);
    abunSprite.scale.set(1.45, 1.9, 1);
    interiorGroup.add(abunSprite);
    interiorColliders.push({ minX: 1.35, maxX: 2.25, minZ: -1.0, maxZ: -0.2 });
}
buildInterior();

// =========================================================
// FLOWEE & CHICKENS
// =========================================================
const floweeTex = {
    down: [createFloweeTexture('down', false), createFloweeTexture('down', true)],
    up: [createFloweeTexture('up', false), createFloweeTexture('up', true)],
    left: [createFloweeTexture('left', false), createFloweeTexture('left', true)],
    right: [createFloweeTexture('right', false), createFloweeTexture('right', true)]
};
let playerDir = 'down';
const playerMat = new THREE.SpriteMaterial({ map: floweeTex.down[0] });
const playerSprite = new THREE.Sprite(playerMat);
playerSprite.position.set(0, 0.95, 6.0);
playerSprite.scale.set(1.45, 1.9, 1);
scene.add(playerSprite);

document.getElementById('dialog-portrait').style.backgroundImage = `url(${createAbunTexture().image.toDataURL()})`;
document.getElementById('dialog-portrait').style.backgroundSize = 'contain';
document.getElementById('dialog-portrait').style.backgroundRepeat = 'no-repeat';
document.getElementById('dialog-portrait').style.backgroundPosition = 'center';

const chickens = [
    { sprite: new THREE.Sprite(new THREE.SpriteMaterial({ map: createChickenTexture() })), x: -3.4, z: 2.5, vx: 0.014, vz: 0.01 },
    { sprite: new THREE.Sprite(new THREE.SpriteMaterial({ map: createChickenTexture() })), x: 2.6, z: 5.5, vx: -0.012, vz: 0.014 },
    { sprite: new THREE.Sprite(new THREE.SpriteMaterial({ map: createChickenTexture() })), x: -1.5, z: 8.5, vx: 0.011, vz: -0.012 },
    { sprite: new THREE.Sprite(new THREE.SpriteMaterial({ map: createChickenTexture() })), x: 13.5, z: 6.5, vx: -0.014, vz: 0.009 }
];
chickens.forEach(ch => {
    ch.sprite.scale.set(0.85, 0.85, 1);
    ch.sprite.position.set(ch.x, 0.45, ch.z);
    exteriorGroup.add(ch.sprite);
});

// =========================================================
// QUEST STATE MACHINE (ALUR LENGKAP FLOWEE 2026)
// =========================================================
// phase 0: Baca surat
// phase 1: Pakanin ayam
// phase 2: Petik buah untuk Pakdhe -> kasih Pakdhe -> dapat uang
// phase 3: Photo Booth (pakai uang, pilih template, cetak)
// phase 4: Kumpulkan 5 foto -> dapat kunci rumah 2026
// phase 5: Buka Rumah 2026 -> ketemu Abun!
let gameStarted = false;
let currentScene = 'exterior'; // 'exterior' | 'interior'
let activeHouseYear = 2026;
let questPhase = 0;
let pickedFruit = false;
let hasMoney = false;
let photoboothDone = false;
const collectedPhotoIds = new Set();
let hasKey2026 = false;
let completed2026Mission = false;
let fireworksCutsceneShown = false;
let isModalOpen = false;
let activeInteract = null;
let animTick = 0;

const keys = {};
const analogVec = { x: 0, y: 0 };

const questTextEl = document.getElementById('quest-text');
const interactPrompt = document.getElementById('interact-prompt');
const btnSceneExit = document.getElementById('btn-scene-exit');
const bgMusic = document.getElementById('bg-music');
const SAVE_KEY = 'rekap2026_save_v1';

function saveGameState() {
    if (!gameStarted) return;
    try {
        sessionStorage.setItem(SAVE_KEY, JSON.stringify({
            questPhase,
            pickedFruit,
            hasMoney,
            photoboothDone,
            hasKey2026,
            collectedPhotoIds: Array.from(collectedPhotoIds),
            currentScene,
            activeHouseYear,
            px: playerSprite.position.x,
            pz: playerSprite.position.z,
            playerDir
        }));
    } catch (_) {}
}

function loadGameState() {
    try {
        const raw = sessionStorage.getItem(SAVE_KEY);
        if (!raw) return false;
        const s = JSON.parse(raw);
        questPhase = Number.isInteger(s.questPhase) ? s.questPhase : 0;
        pickedFruit = Boolean(s.pickedFruit);
        hasMoney = Boolean(s.hasMoney);
        photoboothDone = Boolean(s.photoboothDone);
        hasKey2026 = Boolean(s.hasKey2026);
        collectedPhotoIds.clear();
        if (Array.isArray(s.collectedPhotoIds)) {
            s.collectedPhotoIds.forEach(id => collectedPhotoIds.add(id));
        }
        activeHouseYear = s.activeHouseYear || 2026;
        currentScene = s.currentScene === 'interior' ? 'interior' : 'exterior';
        if (typeof s.px === 'number' && typeof s.pz === 'number') {
            playerSprite.position.set(s.px, 0.95, s.pz);
        }
        if (s.playerDir && floweeTex[s.playerDir]) {
            playerDir = s.playerDir;
            playerMat.map = floweeTex[playerDir][0];
        }

        // Sync scene & orbs visibility
        if (currentScene === 'interior') {
            exteriorGroup.visible = false;
            interiorGroup.visible = true;
            scene.background = new THREE.Color('#2b2019');
            scene.fog = new THREE.Fog('#2b2019', 16, 30);
            btnSceneExit.classList.remove('hidden');
        } else {
            interiorGroup.visible = false;
            exteriorGroup.visible = true;
            scene.background = new THREE.Color('#cbe3be');
            scene.fog = new THREE.Fog('#cbe3be', 28, 66);
            btnSceneExit.classList.add('hidden');
        }

        photoOrbSprites.forEach(o => {
            o.sprite.visible = questPhase >= 4 && !collectedPhotoIds.has(o.id);
        });
        updateQuestUI();
        return true;
    } catch (_) {
        return false;
    }
}

const hasSavedProgress = loadGameState();
if (hasSavedProgress) {
    const startTitle = document.querySelector('#btn-start-game strong');
    const startSub = document.querySelector('#btn-start-game small');
    if (startTitle) startTitle.textContent = 'Lanjutkan';
    if (startSub) startSub.textContent = 'Lanjutkan progres terakhir sayang';
}

window.addEventListener('beforeunload', saveGameState);
const abunVoiceAudio = new Audio();
abunVoiceAudio.loop = false;
const houseBgmAudio = new Audio('audio/bimbang.mp3');
houseBgmAudio.loop = true;
houseBgmAudio.volume = 0.42;
let abunVoicePlayedThisVisit = false;

const ABUN_SUBTITLES = {
    2025: [
        { t: 0, text: "Halo Flowee, ini tahun 2025. Selamat datang di kenangan kita ya." },
        { t: 8, text: "Sayangku, resolusi di 2026 akan tetap sama dan lebih baik lagi." },
        { t: 16, text: "Aku sangat sayang banget sama sayangku. Sampai jumpa di tahun 2026!" },
        { t: 23, text: "Selamat menikmati sayang. Aku sayang sayang, sebanyak apa pun aku sayang sayang." }
    ],
    2026: [
        { t: 0, text: "Halo sayang, ini 2026 dan besok sudah selesai tahun ini." },
        { t: 10, text: "Sayangku, aku mau mengucapkan terima kasih banyak sekali sama sayang." },
        { t: 16, text: "Dari awal tahun sampai sekarang, sayang selalu bersama aku, sabar sekali, dan selalu mengerti aku." },
        { t: 27, text: "Sayangku, kita tahu lika-likunya sangat banyak, tapi banyak hal baik yang hadir di kehidupan kita." },
        { t: 39, text: "Cinta, aku di sini akan selalu ada buat sayangku. Jadi bidadariku, jangan takut ya, aku tidak akan ke mana-mana." },
        { t: 52, text: "Aku selalu sayang banget sama sayang. I love you sayang." },
        { t: 56, text: "Resolusi 2027: semakin tertata, jujur, dan segalanya akan semakin membaik. I love you sayang, selamat menikmati." }
    ]
};

const abunHeadVec = new THREE.Vector3(1.8, 2.05, -0.6);

function positionAbunBubble() {
    const bubble = document.getElementById('abun-bubble');
    if (!bubble || bubble.classList.contains('hidden') || currentScene !== 'interior') return;
    abunHeadVec.set(1.8, 2.05, -0.6).project(camera);
    const sx = (abunHeadVec.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-abunHeadVec.y * 0.5 + 0.5) * window.innerHeight;
    const halfW = (bubble.offsetWidth || 260) / 2;
    const clampedX = Math.max(halfW + 10, Math.min(window.innerWidth - halfW - 10, sx));
    const clampedY = Math.max(105, Math.min(window.innerHeight - 60, sy));
    bubble.style.left = `${Math.round(clampedX)}px`;
    bubble.style.top = `${Math.round(clampedY)}px`;
}

function updateAbunBubble() {
    const bubble = document.getElementById('abun-bubble');
    const txt = document.getElementById('abun-bubble-text');
    if (!bubble || !txt) return;
    if (abunVoiceAudio.paused || abunVoiceAudio.ended || currentScene !== 'interior') {
        bubble.classList.add('hidden');
        return;
    }
    const cues = ABUN_SUBTITLES[activeHouseYear] || ABUN_SUBTITLES[2026];
    const ct = abunVoiceAudio.currentTime;
    let activeLine = cues[0].text;
    for (const c of cues) {
        if (ct >= c.t) activeLine = c.text;
    }
    txt.textContent = activeLine;
    bubble.classList.remove('hidden');
    positionAbunBubble();
}

function updateAbunVoiceBtn() {
    const btn = document.getElementById('btn-play-abun-voice');
    if (!btn) return;
    const isPlaying = !abunVoiceAudio.paused && !abunVoiceAudio.ended;
    btn.innerHTML = isPlaying ? '&#128263; Matikan Suara Abun' : '&#128266; Putar Suara Abun';
}

abunVoiceAudio.addEventListener('timeupdate', updateAbunBubble);
abunVoiceAudio.addEventListener('ended', () => { updateAbunVoiceBtn(); updateAbunBubble(); });
abunVoiceAudio.addEventListener('pause', () => { updateAbunVoiceBtn(); updateAbunBubble(); });
abunVoiceAudio.addEventListener('play', () => { updateAbunVoiceBtn(); updateAbunBubble(); });

function playAbunVoice(year) {
    const src = year === 2025 ? 'audio/2025.mp3' : 'audio/2026.mp3';
    stopCozyBGM();
    if (bgMusic && !bgMusic.paused) bgMusic.pause();
    updateAudioButtons();

    abunVoiceAudio.pause();
    abunVoiceAudio.loop = false;
    abunVoiceAudio.src = src;
    abunVoiceAudio.load();
    abunVoiceAudio.currentTime = 0;
    abunVoiceAudio.volume = 1.0;
    abunVoicePlayedThisVisit = true;
    abunVoiceAudio.play().then(() => {
        updateAbunVoiceBtn();
        updateAbunBubble();
    }).catch((err) => {
        console.log('Gagal memutar suara Abun:', err);
        updateAbunVoiceBtn();
    });
}

function stopAbunVoice() {
    if (!abunVoiceAudio.paused) {
        abunVoiceAudio.pause();
        abunVoiceAudio.currentTime = 0;
    }
    updateAbunVoiceBtn();
    updateAbunBubble();
}

function startHouseBgm() {
    stopCozyBGM();
    if (bgMusic && !bgMusic.paused) bgMusic.pause();
    houseBgmAudio.currentTime = 0;
    houseBgmAudio.volume = 0.42;
    houseBgmAudio.play().catch(() => {});
}

function stopHouseBgm() {
    if (!houseBgmAudio.paused) {
        houseBgmAudio.pause();
        houseBgmAudio.currentTime = 0;
    }
}

function updateQuestUI() {
    if (questPhase === 0) {
        questTextEl.textContent = "1. Baca surat di kotak pos depan";
    } else if (questPhase === 1) {
        questTextEl.textContent = "2. Pakanin ayam di taman";
    } else if (questPhase === 2) {
        questTextEl.textContent = pickedFruit
            ? "3b. Kasih buahnya ke Pakdhe di kios"
            : "3a. Petik buah di pohon buah untuk Pakdhe";
    } else if (questPhase === 3) {
        questTextEl.textContent = "4. Ke Photo Booth, pilih template & cetak!";
    } else if (questPhase === 4) {
        questTextEl.textContent = `5. Cari 5 foto kenangan (${collectedPhotoIds.size}/5)`;
    } else if (questPhase === 5 && currentScene === 'exterior') {
        questTextEl.textContent = "6. Buka Rumah 2026 & masuk ke dalam!";
    } else if (currentScene === 'interior') {
        questTextEl.textContent = activeHouseYear === 2025
            ? "Rumah 2025: Lihat kenangan 2025"
            : "Bicara dengan seseorang di dalam!";
    }

    document.getElementById('inv-photo').textContent = `📷 Foto: ${collectedPhotoIds.size}/5`;
    document.getElementById('inv-photo').classList.toggle('done', collectedPhotoIds.size === 5);

    document.getElementById('inv-money').textContent = hasMoney ? '💰 Uang: Ada' : (photoboothDone ? '💰 Uang: Terpakai' : '💰 Uang: 0');
    document.getElementById('inv-money').classList.toggle('done', hasMoney || photoboothDone);

    document.getElementById('inv-key').textContent = hasKey2026 ? '🔑 Kunci 2026: Ada' : '🔑 Kunci 2026: Belum';
    document.getElementById('inv-key').classList.toggle('done', hasKey2026);
    saveGameState();
}

function getActiveInteractable() {
    const px = playerSprite.position.x;
    const pz = playerSprite.position.z;

    if (currentScene === 'exterior') {
        // Check 5 Photo Orbs when active
        if (questPhase >= 4) {
            for (const orb of photoOrbSprites) {
                if (collectedPhotoIds.has(orb.id)) continue;
                if (Math.hypot(px - orb.sprite.position.x, pz - orb.sprite.position.z) < 1.5) {
                    return { id: 'photo-orb', photoId: orb.id, label: `Tekan [SPASI] ambil Foto #${orb.id}` };
                }
            }
        }

        // Check Year Houses
        for (const h of YEAR_HOUSES) {
            if (Math.hypot(px - h.doorX, pz - h.doorZ) < 1.7) {
                return { id: 'house-door', house: h, label: `Tekan [SPASI] buka Rumah ${h.year}` };
            }
        }

        // Check Chickens
        for (const ch of chickens) {
            if (Math.hypot(px - ch.x, pz - ch.z) < 1.6) {
                return { id: 'chicken', label: 'Tekan [SPASI] pakanin ayam' };
            }
        }

        const targets = [
            { id: 'mailbox', x: -2.1, z: 5.4, r: 1.7, label: 'Tekan [SPASI] baca surat' },
            { id: 'fruit-tree', x: 10.5, z: 7.0, r: 2.3, label: 'Tekan [SPASI] petik buah' },
            { id: 'pakdhe', x: 10.0, z: 3.8, r: 1.8, label: 'Tekan [SPASI] bicara dengan Pakdhe' },
            { id: 'budhe', x: -5.0, z: 7.5, r: 1.8, label: 'Tekan [SPASI] sapa Budhe' },
            { id: 'adik', x: 3.5, z: 4.2, r: 1.7, label: 'Tekan [SPASI] sapa Adik' },
            { id: 'booth', x: -6.8, z: -1.5, r: 1.9, label: 'Tekan [SPASI] masuk Photo Booth' },
            { id: 'arcade', x: 11.8, z: -4.4, r: 1.8, label: 'Tekan [SPASI] main Arcade' }
        ];
        for (const t of targets) {
            if (Math.hypot(px - t.x, pz - t.z) < t.r) return t;
        }
    } else {
        if (Math.hypot(px - 1.8, pz - (-0.6)) < 1.8) {
            return { id: 'abun', label: 'Tekan [SPASI] bicara dengan Abun' };
        }
        if (Math.hypot(px - 0, pz - 4.2) < 1.5) {
            return { id: 'exit', label: 'Tekan [SPASI] keluar ke taman' };
        }
    }
    return null;
}

function openClueModal(badge, icon, title, body, okLabel = 'Oke', imgSrc = null) {
    isModalOpen = true;
    document.getElementById('clue-badge').textContent = badge;
    const iconEl = document.getElementById('clue-icon');
    const photoBox = document.getElementById('clue-photo-box');
    const photoImg = document.getElementById('clue-photo-img');

    if (imgSrc) {
        iconEl.classList.add('hidden');
        photoBox.classList.remove('hidden');
        photoImg.src = imgSrc;
    } else {
        photoBox.classList.add('hidden');
        iconEl.classList.remove('hidden');
        iconEl.innerHTML = icon;
    }

    document.getElementById('clue-title').textContent = title;
    document.getElementById('clue-body').textContent = body;
    document.getElementById('clue-ok').textContent = okLabel;
    document.getElementById('clue-modal').classList.remove('hidden');
}

function enterHouse(year) {
    sfxChime();
    activeHouseYear = year;
    currentScene = 'interior';
    exteriorGroup.visible = false;
    interiorGroup.visible = true;
    scene.background = new THREE.Color('#2b2019');
    scene.fog = new THREE.Fog('#2b2019', 16, 30);
    playerSprite.position.set(0, 0.95, 3.0);
    btnSceneExit.classList.remove('hidden');
    updateQuestUI();
    abunVoicePlayedThisVisit = false;
    startHouseBgm();
    playAbunVoice(year);
}

function exitHouse() {
    sfxStep();
    stopAbunVoice();
    stopHouseBgm();
    const h = YEAR_HOUSES.find(y => y.year === activeHouseYear) || YEAR_HOUSES[1];
    currentScene = 'exterior';
    interiorGroup.visible = false;
    exteriorGroup.visible = true;
    scene.background = new THREE.Color('#cbe3be');
    scene.fog = new THREE.Fog('#cbe3be', 28, 66);
    playerSprite.position.set(h.doorX, 0.95, h.doorZ + 0.9);
    btnSceneExit.classList.add('hidden');
    updateQuestUI();
    saveGameState();

    if (h.year === 2026 && completed2026Mission && !fireworksCutsceneShown) {
        fireworksCutsceneShown = true;
        startFireworksCutscene();
    }
}

function openVideoModal(year) {
    isModalOpen = true;
    const streamFile = year === 2025 ? 'https://flowee2025.vercel.app/video/your-video.mp4' : 'video/rekap-2026-lite.mp4';
    const fullFile = year === 2025 ? 'https://flowee2025.vercel.app/video/your-video.mp4' : 'video/1229 (1).mp4';
    document.getElementById('video-year-tag').textContent = `VIDEO REKAP ${year}`;
    document.getElementById('video-modal-title').textContent = `Kenangan Tahun ${year}`;
    document.getElementById('video-fallback-name').textContent = streamFile;

    const dlBtn = document.getElementById('btn-video-download');
    if (dlBtn) {
        dlBtn.href = encodeURI(fullFile);
        dlBtn.download = `Rekap-${year}-FullHD.mp4`;
    }

    // Pause BGM & suara Abun saat video diputar agar suaranya tidak tabrakan
    stopAbunVoice();
    stopHouseBgm();
    stopCozyBGM();
    if (bgMusic && !bgMusic.paused) bgMusic.pause();
    updateAudioButtons();

    const vid = document.getElementById('recap-video');
    const fb = document.getElementById('video-fallback');
    vid.classList.remove('hidden');
    fb.classList.add('hidden');
    vid.onerror = () => {
        vid.classList.add('hidden');
        fb.classList.remove('hidden');
    };
    vid.src = encodeURI(streamFile);
    vid.load();
    document.getElementById('video-modal').classList.remove('hidden');
}

function openHouseCelebration(year) {
    isModalOpen = true;
    const is2025 = year === 2025;
    document.getElementById('letter-year-tag').textContent = `REKAP ${year} • SELAMAT ULANG TAHUN SAYANG`;
    document.getElementById('letter-modal-title').textContent = is2025 ? 'Kenangan Tahun 2025' : 'Akhirnya Sayang Sampai';
    document.getElementById('main-letter-text').textContent = LETTER_CONTENT[year] || LETTER_CONTENT[2026];

    const webBtn = document.getElementById('btn-open-year-web');
    if (webBtn) {
        webBtn.href = is2025 ? 'https://flowee2025.vercel.app/' : 'https://flowee2026.vercel.app/';
        webBtn.innerHTML = `Buka Website ${year} &#127760;`;
        webBtn.classList.remove('hidden');
        if (!webBtn.dataset.boundAudioStop) {
            webBtn.dataset.boundAudioStop = '1';
            webBtn.addEventListener('click', () => {
                stopHouseBgm();
                stopAbunVoice();
                if (bgMusic && !bgMusic.paused) bgMusic.pause();
                updateAudioButtons();
            });
        }
    }

    document.getElementById('letter-modal').classList.remove('hidden');
}

function triggerInteraction() {
    if (!gameStarted) return;

    const dialogBox = document.getElementById('dialog-box');
    if (!dialogBox.classList.contains('hidden')) {
        dialogBox.classList.add('hidden');
        sfxChime();
        openHouseCelebration(activeHouseYear);
        return;
    }

    if (isModalOpen || !activeInteract) return;
    sfxOpen();

    switch (activeInteract.id) {
        case 'mailbox':
            if (questPhase === 0) questPhase = 1;
            updateQuestUI();
            openClueModal(
                'SEPUCUK SURAT UNTUK SAYANG',
                '&#128140;',
                'Selamat Datang di Taman Kecil',
                'Hai Sayang! Ada sesuatu yang menunggu sayang di dalam Rumah 2026, tapi pintunya masih terkunci.\n\nCoba jalan-jalan dulu di taman—sepertinya ayam-ayam di sekitar sini lagi lapar deh!',
                'Siap!'
            );
            break;

        case 'budhe':
            sfxOpen();
            openClueModal('BUDHE TAMAN', '&#128117;', 'Halo Sayang!', 'Wah cantik banget hari ini pakai kerudung pinky! Hati-hati jalan di taman ya, pemandangannya lagi bagus kena cahaya sore.', 'Makasih Budhe');
            break;

        case 'adik':
            sfxOpen();
            openClueModal('ADIK KECIL', '&#129490;', 'Kakak Cantik!', 'Kakak lagi jalan-jalan ya? Di seberang jembatan ada Pakdhe sama banyak pohon bagus lho!', 'Dadah Adik');
            break;

        case 'chicken':
            if (questPhase < 1) {
                openClueModal('AYAM TAMAN', '&#128020;', 'Petok petok!', 'Baca surat di kotak pos depan dulu ya sayang.', 'Oke');
            } else if (questPhase === 1) {
                sfxChime();
                questPhase = 2;
                updateQuestUI();
                openClueModal('AYAM SUDAH KENYANG', '&#128020;', 'Petok petok~', 'Ayam-ayam senang dikasih makan sama Sayang!\n\nOh iya, coba deh jalan ke seberang jembatan di sebelah timur. Sepertinya Pakdhe butuh bantuan.', 'Ke tempat Pakdhe');
            } else {
                openClueModal('AYAM TAMAN', '&#128020;', 'Sudah Kenyang', 'Ayam-ayam sudah kenyang dan senang!', 'Oke');
            }
            break;

        case 'fruit-tree':
            if (questPhase < 2) {
                openClueModal('POHON BUAH', '&#127822;', 'Buah Segar', 'Pakanin ayam di taman dulu sebelum memetik buah untuk Pakdhe ya sayang!', 'Oke');
            } else if (questPhase === 2 && !pickedFruit) {
                sfxChime();
                pickedFruit = true;
                updateQuestUI();
                openClueModal('BUAH DIPETIK!', '&#127822;', 'Keranjang Buah Segar', 'Sayang berhasil memetik buah segar! Sekarang antarkan buahnya ke Pakdhe di depan kios.', 'Antar ke Pakdhe');
            } else {
                openClueModal('POHON BUAH', '&#127822;', 'Buah Cukup', 'Buahnya sudah sayang petik untuk Pakdhe.', 'Oke');
            }
            break;

        case 'pakdhe':
            if (questPhase === 2 && pickedFruit) {
                sfxChime();
                hasMoney = true;
                questPhase = 3;
                updateQuestUI();
                openClueModal(
                    'TERIMA KASIH DARI PAKDHE',
                    '&#128176;',
                    'Dapat Uang Saku!',
                    'Pakdhe: "Wah makasih ya nduk Sayang buahnya seger-seger! Nih Pakdhe kasih uang saku buat foto-foto di Photo Booth di barat taman!"',
                    'Ke Photo Booth!'
                );
            } else if (questPhase === 2) {
                openClueModal('PAKDHE', '&#128116;', 'Halo Sayang!', 'Pakdhe lagi butuh buah segar nih. Tolong petikkan di pohon buah sebelah selatan kios ya, nanti Pakdhe kasih uang!', 'Siap Pakdhe');
            } else {
                openClueModal('PAKDHE', '&#128116;', 'Semangat Sayang!', 'Jangan lupa foto-foto di Photo Booth dan kumpulkan 5 foto ya!', 'Oke');
            }
            break;

        case 'booth':
            if (questPhase < 3) {
                sfxLocked();
                openClueModal('PHOTO BOOTH', '&#128248;', 'Belum Ada Uang', 'Foto di sini butuh uang dari Pakdhe. Selesaikan misi pakanin ayam & petik buah untuk Pakdhe dulu ya!', 'Oke');
            } else {
                openPhotoBoothModal();
            }
            break;

        case 'photo-orb': {
            const pid = activeInteract.photoId;
            collectedPhotoIds.add(pid);
            const orbObj = photoOrbSprites.find(o => o.id === pid);
            if (orbObj) orbObj.sprite.visible = false;
            sfxChime();
            const item = PHOTO_QUEST_ITEMS.find(i => i.id === pid);
            if (collectedPhotoIds.size >= 5) {
                hasKey2026 = true;
                questPhase = 5;
                updateQuestUI();
                openClueModal(
                    '5/5 FOTO TERKUMPUL!',
                    '&#128273;',
                    'Kunci Rumah 2026 Ditemukan!',
                    `Foto "${item.title}" disimpan ke Album!\n\nSemua 5 foto sudah lengkap! Sayang mendapatkan Kunci Rumah 2026. Ayo buka Rumah 2026!`,
                    'Buka Rumah 2026!',
                    item.img
                );
            } else {
                updateQuestUI();
                openClueModal(
                    `FOTO ${collectedPhotoIds.size} / 5`,
                    '&#128247;',
                    item.title,
                    `${item.caption}\n\n(Tersimpan di Album! Cari ${5 - collectedPhotoIds.size} foto lagi di taman.)`,
                    'Lanjut cari',
                    item.img
                );
            }
            break;
        }

        case 'house-door': {
            const h = activeInteract.house;
            if (h.year === 2025) {
                enterHouse(2025);
            } else if (h.year === 2026) {
                if (!hasKey2026) {
                    sfxLocked();
                    openClueModal('RUMAH 2026 TERKUNCI', '&#128274;', 'Butuh Kunci 2026', 'Kumpulkan 5 foto kenangan dulu sesuai petunjuk untuk mendapatkan Kunci Rumah 2026!', 'Oke');
                } else {
                    enterHouse(2026);
                }
            } else {
                sfxLocked();
                openClueModal(
                    `RUMAH TAHUN ${h.year}`,
                    '&#128274;',
                    'Belum Bisa Dibuka',
                    `Rumah kenangan tahun ${h.year} masih terkunci! Rumah 2027 sampai 2030 baru bisa dibuka saat tahunnya tiba nanti ya, Flowee.`,
                    'Tunggu tahunnya'
                );
            }
            break;
        }

        case 'arcade':
            openTetrisModal();
            break;

        case 'abun':
            if (!abunVoicePlayedThisVisit && abunVoiceAudio.paused) playAbunVoice(activeHouseYear);
            if (activeHouseYear === 2026) completed2026Mission = true;
            document.getElementById('dialog-speaker').textContent = 'Abun';
            document.getElementById('dialog-text').textContent = activeHouseYear === 2025
                ? 'Ini kenangan kita di tahun 2025, Sayang. Yuk dengerin suara Abun dan lihat lagi video rekap 2025!'
                : 'Akhirnya sayang sampai juga! Abun sudah siapin suara, surat, kue ultah, dan video rekap 2026 buat sayang!';
            dialogBox.classList.remove('hidden');
            break;

        case 'exit':
            exitHouse();
            break;
    }
}

// =========================================================
// MOVEMENT & COLLISION
// =========================================================
function canMoveExterior(nx, nz) {
    const r = 0.42;
    if (nx < -35.5 || nx > 35.5 || nz < -29.5 || nz > 29.5) return false;
    if (nx + r > 4.8 && nx - r < 8.0 && (nz - r < 2.1 || nz + r > 3.9)) return false;
    if (nx - r < -14.2 && nx + r > -22.8 && nz + r > 10.2 && nz - r < 16.8) return false;

    for (const c of colliders) {
        if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) return false;
    }
    return true;
}

function canMoveInterior(nx, nz) {
    const r = 0.42;
    if (nx < -5.2 || nx > 5.2 || nz < -3.6 || nz > 4.4) return false;
    for (const c of interiorColliders) {
        if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) return false;
    }
    return true;
}

function updatePlayer() {
    if (!gameStarted || isModalOpen || !document.getElementById('dialog-box').classList.contains('hidden')) return;

    let dx = analogVec.x;
    let dz = analogVec.y;
    if (keys['ArrowUp'] || keys['KeyW']) dz -= 1;
    if (keys['ArrowDown'] || keys['KeyS']) dz += 1;
    if (keys['ArrowLeft'] || keys['KeyA']) dx -= 1;
    if (keys['ArrowRight'] || keys['KeyD']) dx += 1;

    if (dx !== 0 || dz !== 0) {
        if (Math.abs(dx) > Math.abs(dz)) {
            playerDir = dx < 0 ? 'left' : 'right';
        } else {
            playerDir = dz < 0 ? 'up' : 'down';
        }

        const len = Math.hypot(dx, dz);
        const mag = Math.min(1, len);
        const speed = 0.09;
        const stepX = (dx / len) * speed * mag;
        const stepZ = (dz / len) * speed * mag;

        const curX = playerSprite.position.x;
        const curZ = playerSprite.position.z;
        const checkFn = currentScene === 'exterior' ? canMoveExterior : canMoveInterior;

        if (checkFn(curX + stepX, curZ)) playerSprite.position.x += stepX;
        if (checkFn(playerSprite.position.x, curZ + stepZ)) playerSprite.position.z += stepZ;

        const frameIdx = Math.floor(animTick / 10) % 2;
        playerMat.map = floweeTex[playerDir][frameIdx];
        playerSprite.position.y = 0.95 + Math.abs(Math.sin(animTick * 0.25)) * 0.07;
        if (animTick % 18 === 0) sfxStep();
    } else {
        playerMat.map = floweeTex[playerDir][0];
        playerSprite.position.y = 0.95;
    }

    activeInteract = getActiveInteractable();
    if (activeInteract) {
        const isTouch = window.innerWidth <= 768 || window.matchMedia('(pointer: coarse)').matches;
        interactPrompt.textContent = isTouch
            ? activeInteract.label.replace('Tekan [SPASI]', 'Tap CEK untuk')
            : activeInteract.label;
        interactPrompt.classList.remove('hidden');
    } else {
        interactPrompt.classList.add('hidden');
    }
}

// =========================================================
// MINIMAP RENDERING (POJOK KANAN ATAS)
// =========================================================
const miniCanvas = document.getElementById('minimap-canvas');
const miniCtx = miniCanvas.getContext('2d');

function drawMinimap() {
    if (!gameStarted || !miniCtx) return;
    const w = miniCanvas.width;
    const h = miniCanvas.height;

    if (currentScene === 'exterior') {
        // Map world (-36..36, -30..30) -> canvas (w x h)
        const toMX = (wx) => ((wx + 36) / 72) * w;
        const toMZ = (wz) => ((wz + 30) / 60) * h;

        miniCtx.fillStyle = '#5ca349';
        miniCtx.fillRect(0, 0, w, h);

        // Paths
        miniCtx.fillStyle = '#c8c8c0';
        miniCtx.fillRect(toMX(-1.9), toMZ(-7.5), (3.8 / 72) * w, (26 / 60) * h);
        miniCtx.fillRect(toMX(-19), toMZ(1.8), (38 / 72) * w, (2.4 / 60) * h);

        // River & Lake
        miniCtx.fillStyle = '#5ec2d6';
        miniCtx.fillRect(toMX(4.8), 0, (3.2 / 72) * w, h);
        miniCtx.fillRect(toMX(-22.7), toMZ(10.2), (8.5 / 72) * w, (6.5 / 60) * h);

        // Bridge
        miniCtx.fillStyle = '#c98a55';
        miniCtx.fillRect(toMX(4.3), toMZ(1.7), (4.2 / 72) * w, (2.6 / 60) * h);

        // Year Houses
        YEAR_HOUSES.forEach(yh => {
            miniCtx.fillStyle = yh.year === 2026 ? '#ff7597' : (yh.year === 2025 ? '#2d4d38' : '#5a6473');
            miniCtx.fillRect(toMX(yh.x - 2.6), toMZ(yh.z - 1.8), 10, 7);
        });

        // Key Spots: Pakdhe/Kios, Booth, Arcade, Gazebo
        miniCtx.fillStyle = '#4f8f3c';
        miniCtx.fillRect(toMX(10), toMZ(1.5), 6, 5);
        miniCtx.fillStyle = '#ffffff';
        miniCtx.fillRect(toMX(-9), toMZ(-3.5), 5, 4);
        miniCtx.fillStyle = '#d94a38';
        miniCtx.fillRect(toMX(11.3), toMZ(-5), 4, 4);
        miniCtx.fillStyle = '#d96b43';
        miniCtx.fillRect(toMX(-8), toMZ(11), 6, 6);

        // 5 Photo Orbs when active
        if (questPhase >= 4) {
            miniCtx.fillStyle = '#ffd166';
            photoOrbSprites.forEach(o => {
                if (!collectedPhotoIds.has(o.id)) {
                    miniCtx.fillRect(toMX(o.sprite.position.x) - 2, toMZ(o.sprite.position.z) - 2, 4, 4);
                }
            });
        }

        // Flowee dot
        const px = toMX(playerSprite.position.x);
        const py = toMZ(playerSprite.position.z);
        miniCtx.fillStyle = '#ffffff';
        miniCtx.fillRect(px - 3, py - 3, 6, 6);
        miniCtx.fillStyle = '#ff2a6d';
        miniCtx.fillRect(px - 2, py - 2, 4, 4);
    } else {
        // Interior minimap (-6..6, -5..5)
        const toMX = (wx) => ((wx + 6) / 12) * w;
        const toMZ = (wz) => ((wz + 5) / 10) * h;

        miniCtx.fillStyle = '#b88655';
        miniCtx.fillRect(0, 0, w, h);
        miniCtx.fillStyle = '#ffc2d1';
        miniCtx.fillRect(toMX(-3), toMZ(-2), (6 / 12) * w, (4 / 10) * h);
        miniCtx.fillStyle = '#4f8a8b';
        miniCtx.fillRect(toMX(-1.4), toMZ(-3), (2.8 / 12) * w, (1.1 / 10) * h);

        // Abun dot
        miniCtx.fillStyle = '#4a6b5d';
        miniCtx.fillRect(toMX(1.8) - 3, toMZ(-0.6) - 3, 6, 6);

        // Flowee dot
        const px = toMX(playerSprite.position.x);
        const py = toMZ(playerSprite.position.z);
        miniCtx.fillStyle = '#ffffff';
        miniCtx.fillRect(px - 3, py - 3, 6, 6);
        miniCtx.fillStyle = '#ff2a6d';
        miniCtx.fillRect(px - 2, py - 2, 4, 4);
    }
}

function animate() {
    requestAnimationFrame(animate);
    animTick++;
    updatePlayer();
    if (animTick % 5 === 0) drawMinimap();

    if (currentScene === 'exterior') {
        chickens.forEach(ch => {
            ch.x += ch.vx;
            ch.z += ch.vz;
            if (ch.x < -4.2 || ch.x > 3.2) ch.vx *= -1;
            if (ch.z < 0.5 || ch.z > 6.5) ch.vz *= -1;
            ch.sprite.position.set(ch.x, 0.45 + Math.abs(Math.sin(animTick * 0.15)) * 0.06, ch.z);
        });
        photoOrbSprites.forEach(o => {
            if (o.sprite.visible) {
                o.sprite.position.y = 0.78 + Math.sin(animTick * 0.08 + o.id) * 0.14;
            }
        });
        sunDust.forEach(d => {
            d.mesh.position.y = d.baseY + Math.sin(animTick * 0.03 + d.phase) * 0.35;
        });
    }

    const isMobileScreen = window.innerWidth <= 768 || camera.aspect < 1;
    const camZOffset = currentScene === 'exterior'
        ? (isMobileScreen ? 12.8 : 7.6)
        : (isMobileScreen ? 9.2 : 6.4);
    const camYHeight = currentScene === 'exterior'
        ? (isMobileScreen ? 10.4 : 6.2)
        : (isMobileScreen ? 7.8 : 5.2);

    const targetCamX = gameStarted ? playerSprite.position.x : -0.8;
    const targetCamZ = gameStarted ? playerSprite.position.z + camZOffset : (isMobileScreen ? 7.2 : 4.2);
    const targetCamY = gameStarted ? camYHeight : (isMobileScreen ? 6.8 : 4.4);

    camera.position.x += (targetCamX - camera.position.x) * 0.08;
    camera.position.z += (targetCamZ - camera.position.z) * 0.08;
    camera.position.y += (targetCamY - camera.position.y) * 0.08;
    if (gameStarted) {
        camera.lookAt(playerSprite.position.x, 0.85, playerSprite.position.z - 0.5);
    } else {
        camera.lookAt(0.4, 1.4, -4.2);
    }

    if (currentScene === 'interior') positionAbunBubble();

    renderer.render(scene, camera);
}
animate();

function updateCameraFov() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.fov = (window.innerWidth <= 768 || camera.aspect < 1) ? 58 : 46;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}
updateCameraFov();
window.addEventListener('resize', updateCameraFov);

// =========================================================
// HUB MODAL (SURAT, ALBUM, MUSIK, CATATAN)
// =========================================================
let selectedAlbumYear = 2026;

function renderAlbum(selectedIndex = 0) {
    const is2025 = selectedAlbumYear === 2025;
    const btn25 = document.getElementById('btn-album-2025');
    const btn26 = document.getElementById('btn-album-2026');
    if (btn25 && btn26) {
        btn25.classList.toggle('active-year', is2025);
        btn26.classList.toggle('active-year', !is2025);
    }

    const is2026Unlocked = completed2026Mission;
    const list = is2025 ? ALBUM_2025_PHOTOS : (is2026Unlocked ? ALBUM_2026_FULL : PHOTO_QUEST_ITEMS);
    const item = list[selectedIndex] || list[0];
    const unlocked = is2025 || is2026Unlocked;
    const mainImg = document.getElementById('album-main-img');
    const fallback = document.getElementById('album-fallback');

    document.getElementById('album-main-title').textContent = unlocked ? item.title : 'Album 2026 Terkunci 🔒';
    document.getElementById('album-main-caption').textContent = unlocked
        ? item.caption
        : 'Selesaikan semua misi di taman dan masuk ke Rumah 2026 dulu ya, Sayang! (Album 2025 tetap bisa dibuka kok)';

    if (!unlocked) {
        mainImg.classList.add('hidden');
        fallback.classList.remove('hidden');
        document.getElementById('album-fallback-name').textContent = 'Terkunci 🔒';
    } else {
        document.getElementById('album-fallback-name').textContent = item.img;
        mainImg.classList.remove('hidden');
        fallback.classList.add('hidden');
        mainImg.onerror = () => {
            mainImg.classList.add('hidden');
            fallback.classList.remove('hidden');
        };
        mainImg.src = item.img;
    }

    const thumbs = document.getElementById('album-thumbs');
    thumbs.innerHTML = '';
    list.forEach((p, idx) => {
        const isGot = is2025 || is2026Unlocked;
        const btn = document.createElement('button');
        btn.className = `album-thumb-btn ${idx === selectedIndex ? 'active' : ''}`;
        if (isGot) {
            const im = document.createElement('img');
            im.src = p.img;
            im.onerror = () => { btn.textContent = `#${idx + 1}`; };
            btn.appendChild(im);
        } else {
            btn.textContent = '?';
        }
        btn.addEventListener('click', () => renderAlbum(idx));
        thumbs.appendChild(btn);
    });
}

function renderVnDataset() {
    const wrap = document.getElementById('vn-dataset-list');
    if (!wrap) return;
    let list = [];
    try { list = JSON.parse(sessionStorage.getItem('rekap2026_vn_dataset') || '[]'); } catch (_) {}
    if (!list.length) {
        wrap.innerHTML = '';
        return;
    }
    wrap.innerHTML = '<h4 style="margin:14px 0 8px;font-family:\'Press Start 2P\',monospace;font-size:0.56rem;">DATASET VN FLOWEE</h4>';
    list.forEach((entry, idx) => {
        const div = document.createElement('div');
        div.style.cssText = 'background:#f7ebd2;border:2px solid #4a3525;padding:10px;margin-bottom:8px;';
        div.innerHTML = `
            <div style="font-size:0.78rem;font-weight:700;margin-bottom:4px;">VN #${idx + 1} (${entry.year}) &bull; ${entry.date}</div>
            ${entry.wish ? `<div style="font-size:0.84rem;margin-bottom:6px;">"${entry.wish}"</div>` : ''}
            <audio controls src="${entry.audio}" style="width:100%;height:32px;"></audio>
        `;
        wrap.appendChild(div);
    });
}

function openHubModal(defaultTab = 'album') {
    isModalOpen = true;
    selectedAlbumYear = (currentScene === 'interior' && activeHouseYear === 2025) || !completed2026Mission ? 2025 : 2026;
    document.getElementById('hub-letter-copy').textContent = document.getElementById('main-letter-text').textContent;

    const endRow = document.getElementById('ending-2026-row');
    const endTitle = document.getElementById('ending-2026-title');
    const endDesc = document.getElementById('ending-2026-desc');
    const endBtn = document.getElementById('btn-play-ending-from-hub');
    if (endRow && endTitle && endDesc && endBtn) {
        endRow.classList.toggle('unlocked', completed2026Mission);
        endRow.classList.toggle('locked', !completed2026Mission);
        endTitle.innerHTML = completed2026Mission
            ? '&#127878; Credit Scene Akhir (2026 &rarr; 2027)'
            : '&#128274; Credit Scene Akhir (2026 &rarr; 2027)';
        endDesc.textContent = completed2026Mission
            ? 'Abun & Flowee menonton kembang api bunga di bawah bulan dan bintang.'
            : 'Selesaikan misi di Rumah 2026 dulu untuk membuka Ending Scene.';
        endBtn.disabled = !completed2026Mission;
        endBtn.innerHTML = completed2026Mission ? 'Putar Scene &rarr;' : 'Terkunci &#128274;';
    }

    renderAlbum(0);
    renderVnDataset();
    document.querySelectorAll('.hub-tile').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === defaultTab);
    });
    document.querySelectorAll('.hub-pane').forEach(p => {
        p.classList.toggle('hidden', p.id !== `tab-${defaultTab}`);
    });
    document.getElementById('hub-modal').classList.remove('hidden');
}

document.querySelectorAll('.hub-tile').forEach(tile => {
    tile.addEventListener('click', () => {
        const target = tile.dataset.tab;
        document.querySelectorAll('.hub-tile').forEach(t => t.classList.remove('active'));
        tile.classList.add('active');
        document.querySelectorAll('.hub-pane').forEach(p => p.classList.add('hidden'));
        document.getElementById(`tab-${target}`).classList.remove('hidden');
    });
});

function updateAudioButtons() {
    const isPlaying = musicEnabled || (bgMusic && !bgMusic.paused);
    const titleMusicBtn = document.getElementById('btn-title-music');
    const hudMusicBtn = document.getElementById('btn-music');
    const hubMusicBtn = document.getElementById('btn-music-toggle');
    const hudSfxBtn = document.getElementById('btn-sfx');
    const reelL = document.getElementById('reel-left');
    const reelR = document.getElementById('reel-right');

    if (titleMusicBtn) titleMusicBtn.innerHTML = `&#127925; Musik: ${isPlaying ? 'ON' : 'OFF'}`;
    if (hudMusicBtn) hudMusicBtn.textContent = `Musik: ${isPlaying ? 'ON' : 'OFF'}`;
    if (hubMusicBtn) hubMusicBtn.textContent = isPlaying ? 'Jeda Musik' : 'Putar Musik';
    if (hudSfxBtn) hudSfxBtn.textContent = `SFX: ${sfxEnabled ? 'ON' : 'OFF'}`;

    if (reelL && reelR) {
        reelL.classList.toggle('spinning', isPlaying);
        reelR.classList.toggle('spinning', isPlaying);
    }
}

function toggleMusic() {
    ensureAudio();
    const isCurrentlyPlaying = musicEnabled || (bgMusic && !bgMusic.paused);
    if (isCurrentlyPlaying) {
        stopCozyBGM();
        if (bgMusic) {
            bgMusic.pause();
            bgMusic.muted = true;
        }
    } else {
        if (bgMusic) bgMusic.muted = false;
        startCozyBGM();
        if (bgMusic) {
            bgMusic.volume = 0.4;
            bgMusic.play().then(() => {
                stopCozyBGM();
                updateAudioButtons();
            }).catch(() => {});
        }
    }
    updateAudioButtons();
}

function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    if (!sfxEnabled && !musicEnabled && audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend().catch(() => {});
    } else if (sfxEnabled && audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    updateAudioButtons();
}

document.getElementById('btn-music-toggle').addEventListener('click', toggleMusic);

// =========================================================
// MINI-GAME: TETRIS
// =========================================================
const tCanvas = document.getElementById('tetris-canvas');
const tCtx = tCanvas.getContext('2d');
const T_COLS = 10, T_ROWS = 18, T_SIZE = 20;
const T_COLORS = [null, '#d94a38', '#e9c46a', '#2a9d8f', '#f4a261', '#6b9ac4', '#a8dadc', '#b5838d'];
const T_SHAPES = [
    [], [[1, 1, 1, 1]], [[2, 2], [2, 2]], [[0, 3, 0], [3, 3, 3]],
    [[4, 0, 0], [4, 4, 4]], [[0, 0, 5], [5, 5, 5]], [[6, 6, 0], [0, 6, 6]], [[0, 7, 7], [7, 7, 0]]
];
let tBoard, tPiece, tScore = 0, tTimer = null;

function resetTetris() {
    tBoard = Array.from({ length: T_ROWS }, () => Array(T_COLS).fill(0));
    tScore = 0;
    document.getElementById('tetris-score').textContent = '0';
    spawnPiece();
}

function spawnPiece() {
    const id = 1 + Math.floor(Math.random() * 7);
    tPiece = { matrix: T_SHAPES[id].map(r => [...r]), x: 3, y: 0 };
    if (collideTetris()) {
        tBoard = Array.from({ length: T_ROWS }, () => Array(T_COLS).fill(0));
        tScore = 0;
        document.getElementById('tetris-score').textContent = '0';
    }
}

function collideTetris() {
    for (let y = 0; y < tPiece.matrix.length; y++) {
        for (let x = 0; x < tPiece.matrix[y].length; x++) {
            if (tPiece.matrix[y][x] !== 0) {
                const bx = tPiece.x + x;
                const by = tPiece.y + y;
                if (bx < 0 || bx >= T_COLS || by >= T_ROWS || (by >= 0 && tBoard[by][bx] !== 0)) return true;
            }
        }
    }
    return false;
}

function mergeTetris() {
    tPiece.matrix.forEach((row, y) => row.forEach((val, x) => {
        if (val !== 0 && tPiece.y + y >= 0) tBoard[tPiece.y + y][tPiece.x + x] = val;
    }));
    for (let r = T_ROWS - 1; r >= 0; r--) {
        if (tBoard[r].every(v => v !== 0)) {
            tBoard.splice(r, 1);
            tBoard.unshift(Array(T_COLS).fill(0));
            tScore += 100;
            sfxChime();
            document.getElementById('tetris-score').textContent = tScore;
            r++;
        }
    }
}

function moveTetris(dir) { tPiece.x += dir; if (collideTetris()) tPiece.x -= dir; drawTetris(); }
function dropTetris() { tPiece.y++; if (collideTetris()) { tPiece.y--; mergeTetris(); spawnPiece(); } drawTetris(); }
function rotateTetris() {
    const m = tPiece.matrix;
    const rotated = m[0].map((_, i) => m.map(row => row[i]).reverse());
    const prev = tPiece.matrix;
    tPiece.matrix = rotated;
    if (collideTetris()) tPiece.matrix = prev;
    drawTetris();
}

function drawTetris() {
    tCtx.fillStyle = '#1d261e';
    tCtx.fillRect(0, 0, tCanvas.width, tCanvas.height);
    const drawCell = (x, y, val) => {
        if (!val) return;
        tCtx.fillStyle = T_COLORS[val];
        tCtx.fillRect(x * T_SIZE + 1, y * T_SIZE + 1, T_SIZE - 2, T_SIZE - 2);
    };
    tBoard.forEach((row, y) => row.forEach((val, x) => drawCell(x, y, val)));
    if (tPiece) tPiece.matrix.forEach((row, y) => row.forEach((val, x) => drawCell(tPiece.x + x, tPiece.y + y, val)));
}

function openTetrisModal() {
    isModalOpen = true;
    resetTetris();
    drawTetris();
    clearInterval(tTimer);
    tTimer = setInterval(dropTetris, 550);
    document.getElementById('arcade-modal').classList.remove('hidden');
}

document.getElementById('btn-tetris-restart').addEventListener('click', () => { resetTetris(); drawTetris(); });
document.querySelectorAll('.t-btn').forEach(b => {
    b.addEventListener('click', () => {
        const act = b.dataset.t;
        if (act === 'left') moveTetris(-1);
        if (act === 'right') moveTetris(1);
        if (act === 'down') dropTetris();
        if (act === 'rotate') rotateTetris();
    });
});

// =========================================================
// PHOTO BOOTH (KAMERA SELFIE ASLI + FALLBACK AVATAR)
// =========================================================
const stripCanvas = document.getElementById('photostrip-canvas');
const stripCtx = stripCanvas.getContext('2d');
const boothVideo = document.getElementById('booth-video');
const boothCamStatus = document.getElementById('booth-cam-status');
let boothStream = null;
let boothFrameColor = '#fdf6e3';
let boothPose = 'happy';
let boothShots = []; // stores { imgCanvas, sticker }

async function startBoothCamera() {
    boothCamStatus.classList.remove('hidden');
    boothCamStatus.textContent = 'Menyalakan kamera depan...';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        boothCamStatus.textContent = 'Browser tidak mendukung kamera. Tetap bisa jepret pakai avatar!';
        return;
    }
    try {
        boothStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
            audio: false
        });
        boothVideo.srcObject = boothStream;
        await boothVideo.play();
        boothCamStatus.classList.add('hidden');
    } catch (err) {
        boothCamStatus.textContent = 'Izin kamera tidak aktif. Tetap bisa jepret pakai avatar Flowee!';
    }
}

function stopBoothCamera() {
    if (boothStream) {
        boothStream.getTracks().forEach(t => t.stop());
        boothStream = null;
    }
    boothVideo.srcObject = null;
}

function captureSelfieFrame(sticker) {
    const snap = document.createElement('canvas');
    snap.width = 140;
    snap.height = 98;
    const sCtx = snap.getContext('2d');

    if (boothStream && boothVideo.readyState >= 2) {
        const vw = boothVideo.videoWidth || 640;
        const vh = boothVideo.videoHeight || 480;
        const targetRatio = snap.width / snap.height;
        const videoRatio = vw / vh;
        let sx = 0, sy = 0, sw = vw, sh = vh;
        if (videoRatio > targetRatio) {
            sw = vh * targetRatio;
            sx = (vw - sw) / 2;
        } else {
            sh = vw / targetRatio;
            sy = (vh - sh) / 2;
        }
        sCtx.save();
        sCtx.translate(snap.width, 0);
        sCtx.scale(-1, 1);
        sCtx.drawImage(boothVideo, sx, sy, sw, sh, 0, 0, snap.width, snap.height);
        sCtx.restore();
    } else {
        // Fallback Flowee Avatar
        sCtx.fillStyle = '#ffe0ea';
        sCtx.fillRect(0, 0, 140, 98);
        sCtx.fillStyle = '#ff7597';
        sCtx.fillRect(42, 10, 56, 58);
        sCtx.fillStyle = '#ff9ebb';
        sCtx.fillRect(48, 14, 44, 14);
        sCtx.fillStyle = '#ffe0c8';
        sCtx.fillRect(48, 30, 44, 32);
        sCtx.fillStyle = '#ffb3c6';
        sCtx.fillRect(40, 66, 60, 32);
        sCtx.fillStyle = '#2b1d14';
        sCtx.fillRect(56, 40, 8, 8);
        sCtx.fillRect(76, 40, 8, 8);
        sCtx.fillStyle = '#d64d7a';
        sCtx.fillRect(65, 54, 10, 4);
    }

    return { imgCanvas: snap, sticker };
}

function renderPhotoStrip() {
    stripCtx.fillStyle = boothFrameColor;
    stripCtx.fillRect(0, 0, 180, 440);

    for (let i = 0; i < 3; i++) {
        const y = 16 + i * 124;
        stripCtx.fillStyle = '#e9d7b5';
        stripCtx.fillRect(14, y, 152, 110);

        if (boothShots[i]) {
            const shot = boothShots[i];
            stripCtx.drawImage(shot.imgCanvas, 20, y + 6, 140, 98);
            if (shot.sticker === 'love') {
                stripCtx.fillStyle = '#ff4d88';
                stripCtx.font = '18px sans-serif';
                stripCtx.fillText('❤', 136, y + 26);
            } else if (shot.sticker === 'sparkle') {
                stripCtx.fillStyle = '#ffd166';
                stripCtx.font = '18px sans-serif';
                stripCtx.fillText('✨', 134, y + 26);
            }
        } else {
            stripCtx.fillStyle = '#6e5742';
            stripCtx.font = '12px sans-serif';
            stripCtx.textAlign = 'center';
            stripCtx.fillText(`Selfie #${i + 1}`, 90, y + 60);
        }
    }

    stripCtx.fillStyle = (boothFrameColor === '#2d4a3e' || boothFrameColor === '#33261d') ? '#fdf6e3' : '#3a2a1e';
    stripCtx.font = 'bold 11px sans-serif';
    stripCtx.textAlign = 'center';
    stripCtx.fillText('FLOWEE 2026 ♥', 90, 416);
}

function openPhotoBoothModal() {
    isModalOpen = true;
    boothShots = [];
    document.getElementById('snap-count').textContent = '0';
    document.getElementById('btn-booth-save').classList.add('hidden');
    renderPhotoStrip();
    document.getElementById('photobooth-modal').classList.remove('hidden');
    startBoothCamera();
}

document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
        document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        boothFrameColor = dot.dataset.frame;
        renderPhotoStrip();
    });
});

document.querySelectorAll('.pose-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.pose-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        boothPose = btn.dataset.pose;
    });
});

document.getElementById('btn-snap').addEventListener('click', () => {
    if (boothShots.length >= 3) return;
    sfxSnap();
    boothShots.push(captureSelfieFrame(boothPose));
    document.getElementById('snap-count').textContent = boothShots.length;
    renderPhotoStrip();
    if (boothShots.length === 3) {
        sfxChime();
        document.getElementById('btn-booth-save').classList.remove('hidden');
        if (questPhase === 3) {
            hasMoney = false;
            photoboothDone = true;
            questPhase = 4;
            photoOrbSprites.forEach(o => { o.sprite.visible = true; });
            updateQuestUI();
        }
    }
});

document.getElementById('btn-booth-reset').addEventListener('click', () => {
    boothShots = [];
    document.getElementById('snap-count').textContent = '0';
    document.getElementById('btn-booth-save').classList.add('hidden');
    renderPhotoStrip();
});

document.getElementById('btn-booth-save').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'flowee-selfie-2026.png';
    link.href = stripCanvas.toDataURL('image/png');
    link.click();
});

// =========================================================
// MODAL & BUTTON WIRING
// =========================================================
document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.dataset.close;
        document.getElementById(id).classList.add('hidden');
        if (id === 'arcade-modal') clearInterval(tTimer);
        if (id === 'video-modal') document.getElementById('recap-video').pause();
        if (id === 'photobooth-modal') stopBoothCamera();
        if (id === 'wish-modal') stopWishMic();
        isModalOpen = false;
    });
});

document.getElementById('clue-ok').addEventListener('click', () => {
    document.getElementById('clue-modal').classList.add('hidden');
    isModalOpen = false;
});

document.getElementById('btn-play-abun-voice').addEventListener('click', () => {
    if (!abunVoiceAudio.paused && !abunVoiceAudio.ended) {
        stopAbunVoice();
    } else {
        playAbunVoice(activeHouseYear);
    }
});

document.getElementById('btn-to-wish').addEventListener('click', () => {
    document.getElementById('letter-modal').classList.add('hidden');
    document.getElementById('wish-modal').classList.remove('hidden');
});

document.getElementById('btn-to-video').addEventListener('click', () => {
    document.getElementById('letter-modal').classList.add('hidden');
    openVideoModal(activeHouseYear);
});

document.getElementById('btn-video-done').addEventListener('click', () => {
    document.getElementById('recap-video').pause();
    document.getElementById('video-modal').classList.add('hidden');
    openHubModal('album');
});

// =========================================================
// VN RECORDER & TIUP LILIN PAKAI SUARA (MICROPHONE)
// =========================================================
let vnStream = null;
let vnRecorder = null;
let vnChunks = [];
let blowStream = null;
let blowRaf = null;
let candleBlown = false;

function stopWishMic() {
    if (blowRaf) {
        cancelAnimationFrame(blowRaf);
        blowRaf = null;
    }
    if (blowStream) {
        blowStream.getTracks().forEach(t => t.stop());
        blowStream = null;
    }
    if (vnRecorder && vnRecorder.state === 'recording') {
        vnRecorder.stop();
    }
    if (vnStream) {
        vnStream.getTracks().forEach(t => t.stop());
        vnStream = null;
    }
    document.getElementById('blow-meter-wrap').classList.add('hidden');
}

function finishBlowCandle() {
    if (candleBlown) return;
    candleBlown = true;
    stopWishMic();
    const wishVal = document.getElementById('wish-input').value.trim();
    if (wishVal) document.getElementById('saved-wish-note').textContent = wishVal;
    document.getElementById('candle-flame').classList.add('blown');
    sfxChime();
    setTimeout(() => {
        document.getElementById('wish-modal').classList.add('hidden');
        document.getElementById('candle-flame').classList.remove('blown');
        candleBlown = false;
        openVideoModal(activeHouseYear);
    }, 650);
}

document.getElementById('btn-record-vn').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    if (vnRecorder && vnRecorder.state === 'recording') {
        vnRecorder.stop();
        btn.classList.remove('recording');
        btn.innerHTML = '&#127908; Rekam Ulang VN';
        return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Browser tidak mendukung rekaman mic.');
        return;
    }
    try {
        // Pause semua audio lain agar echo cancellation tidak memotong suara VN
        stopAbunVoice();
        stopHouseBgm();
        stopCozyBGM();

        vnStream = await navigator.mediaDevices.getUserMedia({
            audio: {
                echoCancellation: false,
                noiseSuppression: true,
                autoGainControl: true
            }
        });

        const mimeOptions = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'];
        const chosenMime = (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported)
            ? mimeOptions.find(m => MediaRecorder.isTypeSupported(m))
            : '';

        vnChunks = [];
        vnRecorder = chosenMime
            ? new MediaRecorder(vnStream, { mimeType: chosenMime, audioBitsPerSecond: 128000 })
            : new MediaRecorder(vnStream);

        vnRecorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) vnChunks.push(ev.data);
        };

        const actualType = vnRecorder.mimeType || chosenMime || 'audio/webm';
        const ext = actualType.includes('mp4') ? 'm4a' : (actualType.includes('ogg') ? 'ogg' : 'webm');

        let recSeconds = 0;
        const recTimer = setInterval(() => {
            recSeconds++;
            btn.innerHTML = `&#9209; Stop VN (${recSeconds}d)`;
        }, 1000);

        vnRecorder.onstop = () => {
            clearInterval(recTimer);
            const blob = new Blob(vnChunks, { type: actualType });
            const url = URL.createObjectURL(blob);
            const playback = document.getElementById('vn-playback');
            playback.src = url;
            playback.load();
            const dl = document.getElementById('vn-download');
            dl.href = url;
            dl.download = `vn-harapan-flowee.${ext}`;
            document.getElementById('vn-player-wrap').classList.remove('hidden');

            // Simpan ke dataset (localStorage + server lokal /api/save-vn jika aktif)
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result;
                const wishText = document.getElementById('wish-input').value.trim();
                const entry = {
                    year: activeHouseYear,
                    date: new Date().toLocaleString('id-ID'),
                    wish: wishText,
                    audio: base64
                };
                try {
                    const ds = JSON.parse(sessionStorage.getItem('rekap2026_vn_dataset') || '[]');
                    ds.push(entry);
                    sessionStorage.setItem('rekap2026_vn_dataset', JSON.stringify(ds));
                    renderVnDataset();
                } catch (_) {}

                fetch('/api/save-vn', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(entry)
                }).catch(() => {});
            };
            reader.readAsDataURL(blob);

            if (vnStream) {
                vnStream.getTracks().forEach(t => t.stop());
                vnStream = null;
            }
        };

        vnRecorder.start(250);
        btn.classList.add('recording');
        btn.innerHTML = '&#9209; Stop VN (0d)';
    } catch (_) {
        alert('Izin mikrofon belum aktif. Pastikan buka lewat HTTPS / localhost.');
    }
});

document.getElementById('btn-mic-blow').addEventListener('click', async () => {
    if (blowStream) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Browser tidak mendukung deteksi suara mic.');
        return;
    }
    try {
        ensureAudio();
        blowStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const source = audioCtx.createMediaStreamSource(blowStream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        const meterFill = document.getElementById('blow-meter-fill');
        const meterWrap = document.getElementById('blow-meter-wrap');
        meterWrap.classList.remove('hidden');

        let blowHold = 0;
        const checkBlow = () => {
            if (!blowStream || candleBlown) return;
            analyser.getByteFrequencyData(data);
            let sum = 0;
            for (let i = 0; i < data.length; i++) sum += data[i];
            const avg = sum / data.length;
            const pct = Math.min(100, Math.round((avg / 65) * 100));
            meterFill.style.width = `${pct}%`;

            if (avg > 38) {
                blowHold++;
                if (blowHold >= 6) {
                    finishBlowCandle();
                    return;
                }
            } else {
                blowHold = Math.max(0, blowHold - 1);
            }
            blowRaf = requestAnimationFrame(checkBlow);
        };
        checkBlow();
    } catch (_) {
        alert('Izin mikrofon belum aktif. Bisa pakai tombol Tiup Lilin langsung di bawah ya!');
    }
});

document.getElementById('btn-make-wish').addEventListener('click', finishBlowCandle);

let titleMusicUserOff = false;

document.getElementById('btn-start-game').addEventListener('click', () => {
    ensureAudio();
    sfxOpen();
    gameStarted = true;
    document.getElementById('title-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');
    if (!titleMusicUserOff && !musicEnabled && bgMusic.paused) {
        toggleMusic();
    }
    updateAudioButtons();
    updateQuestUI();
});

document.getElementById('btn-title-settings').addEventListener('click', () => {
    toggleSfx();
    openClueModal(
        'PENGATURAN & KONTROL',
        '&#9881;',
        'Cara Bermain',
        `Efek Suara (SFX): ${sfxEnabled ? 'AKTIF' : 'MATI'}.\n\nGunakan WASD / Panah untuk berjalan, Spasi / E untuk interaksi, dan H untuk membuka Album & Menu.`,
        'Tutup'
    );
});

document.getElementById('btn-title-music').addEventListener('click', () => {
    const wasPlaying = musicEnabled || (bgMusic && !bgMusic.paused);
    titleMusicUserOff = wasPlaying;
    toggleMusic();
});

// =========================================================
// NIGHT FIREWORKS CUTSCENE (ABUN & FLOWEE: 2026 -> 2027)
// =========================================================
let fwRaf = null;

function createAbunBackTexture() {
    return makePixelTexture(28, 36, (ctx) => {
        ctx.fillStyle = '#2c221e';
        ctx.fillRect(8, 2, 12, 12);
        ctx.fillStyle = '#ffe0c8';
        ctx.fillRect(9, 13, 10, 3);
        ctx.fillStyle = '#4a6b5d';
        ctx.fillRect(7, 16, 14, 11);
        ctx.fillStyle = '#3b574b';
        ctx.fillRect(8, 17, 12, 4);
        ctx.fillStyle = '#36454f';
        ctx.fillRect(8, 27, 12, 4);
    });
}

let noiseBuffer = null;
function getNoiseBuffer() {
    if (noiseBuffer || !audioCtx) return noiseBuffer;
    const len = audioCtx.sampleRate * 1.2;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
    }
    noiseBuffer = buf;
    return buf;
}

function sfxFireworkBloom() {
    if (!sfxEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const buf = getNoiseBuffer();

    // 1. Sub-bass firework thump
    const sub = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(125, now);
    sub.frequency.exponentialRampToValueAtTime(30, now + 0.45);
    subGain.gain.setValueAtTime(0.45, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    sub.connect(subGain);
    subGain.connect(audioCtx.destination);
    sub.start(now);
    sub.stop(now + 0.5);

    // 2. Main firework burst (lowpass-filtered noise sweep)
    if (buf) {
        const noise = audioCtx.createBufferSource();
        noise.buffer = buf;
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);
        filter.frequency.exponentialRampToValueAtTime(140, now + 0.85);
        const nGain = audioCtx.createGain();
        nGain.gain.setValueAtTime(0.55, now);
        nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
        noise.connect(filter);
        filter.connect(nGain);
        nGain.connect(audioCtx.destination);
        noise.start(now);
        noise.stop(now + 0.92);

        // 3. Sparkling crackle pops after bloom
        for (let i = 0; i < 7; i++) {
            const delay = 0.14 + Math.random() * 0.55;
            const pop = audioCtx.createBufferSource();
            pop.buffer = buf;
            const bp = audioCtx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.setValueAtTime(2600 + Math.random() * 3200, now + delay);
            bp.Q.value = 2.5;
            const pGain = audioCtx.createGain();
            pGain.gain.setValueAtTime(0.22, now + delay);
            pGain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.045);
            pop.connect(bp);
            bp.connect(pGain);
            pGain.connect(audioCtx.destination);
            pop.start(now + delay, Math.random() * 0.5, 0.05);
        }
    }
}

const CowoSprite = (() => {
    const W = 72, H = 64;
    const C = {
        line: '#1a1420',
        hair: '#3b2521', hairHi: '#5e3b2e', hairLo: '#271817',
        skin: '#d99a78',
        hood: '#2f5a4c', hoodHi: '#477a64', hoodLo: '#203f39',
        pants: '#2b2c44', pantsLo: '#1e1f33',
        shoe: '#4a3430'
    };
    const ellipse = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
    const poly = pts => (x, y) => {
        let inside = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const [xi, yi] = pts[i], [xj, yj] = pts[j];
            if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
        }
        return inside;
    };
    function build(breath) {
        const g = Array.from({ length: H }, () => Array(W).fill(null));
        function part(shape, color, dy = 0, outline = true) {
            const hit = (x, y) => shape(x + 0.5, y - dy + 0.5);
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                if (hit(x, y)) g[y][x] = color;
                else if (outline && (hit(x - 1, y) || hit(x + 1, y) || hit(x, y - 1) || hit(x, y + 1))) g[y][x] = C.line;
            }
        }
        const b = breath;
        part(poly([[32,48],[43,48],[42,59],[34,59]]), C.pants);
        part(poly([[45,48],[56,48],[55,59],[47,59]]), C.pants);
        part(ellipse(37.5, 60, 5, 2.8), C.shoe);
        part(ellipse(51.5, 60, 5, 2.8), C.shoe);
        part(poly([[31,45],[57,45],[58,52],[30,52]]), C.pantsLo);
        part(poly([[34,27],[41,25],[50,25],[58,29],[61,37],[58,49],[31,49],[29,37]]), C.hood, b);
        part(poly([[55,31],[60,37],[57,47],[53,47],[55,39]]), C.hoodLo, b, false);
        part(poly([[31,45],[58,45],[58,49],[31,49]]), C.hoodLo, b, false);
        part(poly([[44,36],[45,36],[45,45],[44,45]]), C.hoodLo, b, false);
        part(poly([[55,29],[61,33],[64,43],[60,47],[56,45],[55,36]]), C.hood, b);
        // lengan kiri (diam di samping, tidak merangkul)
        part(poly([[33,29],[27,33],[24,43],[28,47],[32,45],[33,36]]), C.hood, b);
        part(poly([[27,33],[25,42],[28,46],[31,45],[30,36]]), C.hoodLo, b, false);
        part(ellipse(45, 28, 10, 6), C.hoodHi, b);
        part(ellipse(45.5, 29.5, 8, 4), C.hood, b, false);
        part(poly([[40,20],[48,21],[48,26],[40,26]]), C.skin, b);
        part(ellipse(53, 17, 2.4, 3.2), C.skin, b);
        part(poly([[34,8],[36,2],[40,4],[44,1],[47,4],[52,4],[51,10],[42,8]]), C.hair, b);
        part(ellipse(42, 14, 11.5, 11), C.hair, b);
        part(poly([[31,14],[29,19],[35,21]]), C.hair, b, false);
        part(poly([[42,22],[45,27],[47,22],[50,24],[52,19],[46,20]]), C.hair, b, false);
        part(poly([[35,9],[39,5],[44,4],[41,7],[37,10],[34,15]]), C.hairHi, b, false);
        part(poly([[43,7],[48,6],[50,9],[46,8]]), C.hairHi, b, false);
        part(poly([[52,9],[53,16],[50,21],[45,23],[49,18]]), C.hairLo, b, false);
        return g;
    }
    const frames = [build(0), build(1)];
    function draw(ctx, x = 0, y = 0, scale = 1, time = 0) {
        const frame = frames[Math.abs(Math.floor(Math.max(0, time) / 900)) % 2];
        for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
            if (!frame[r][c]) continue;
            ctx.fillStyle = frame[r][c];
            ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
        }
    }
    return { width: W, height: H, draw };
})();

function startFireworksCutscene() {
    isModalOpen = true;
    const overlay = document.getElementById('fireworks-cutscene');
    const cv = document.getElementById('fireworks-canvas');
    const ctx = cv.getContext('2d');
    const isPortrait = window.innerHeight > window.innerWidth;
    const W = isPortrait ? 240 : 475;
    const H = isPortrait ? Math.max(360, Math.round(240 * (window.innerHeight / window.innerWidth))) : 235;
    const ox = isPortrait ? Math.round((W - 475) / 2) : 0;
    const oy = isPortrait ? H - 235 : 0;
    cv.width = W;
    cv.height = H;

    overlay.style.opacity = '0';
    overlay.classList.remove('hidden');
    void overlay.offsetWidth;
    overlay.style.opacity = '1';
    startHouseBgm();

    const creditsScroll = document.getElementById('credits-scroll');
    if (creditsScroll) {
        creditsScroll.style.animation = 'none';
        void creditsScroll.offsetWidth;
        creditsScroll.style.animation = '';
    }

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const R = (x, y, w, h, c, a = 1) => {
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = c;
        ctx.fillRect(Math.round(x), Math.round(y), w, h);
        ctx.globalAlpha = 1;
    };
    const E = (cx, cy, rx, ry, c, a) => {
        for (let y = -ry; y <= ry; y++) {
            const w = Math.round(rx * Math.sqrt(1 - (y / (ry + 0.5)) ** 2));
            R(cx - w, cy + y, w * 2 + 1, 1, c, a);
        }
    };

    const stars = Array.from({ length: 230 }, () => [rnd() * W, rnd() * (H - 55), rnd() * 6]);
    const city = Array.from({ length: 110 }, () => {
        const x = rnd() < 0.6 ? rnd() * 175 : 320 + rnd() * 155;
        return [x, 201 + rnd() * 14];
    });
    const flowers = Array.from({ length: 70 }, () => [
        140 + rnd() * 200,
        214 + rnd() * 19,
        ['#f2a0c0', '#fff1c9', '#b99cf0'][rnd() * 3 | 0]
    ]);
    const puffs = isPortrait
        ? [[195, 92, 22, 10], [218, 84, 18, 12], [28, 150, 22, 12], [214, 165, 22, 14]]
        : [
            [380, 86, 20, 9], [405, 76, 18, 13], [428, 88, 28, 10], [455, 82, 22, 12], [360, 91, 16, 4],
            [20, 170, 24, 15], [48, 182, 30, 9], [440, 165, 22, 18], [415, 180, 34, 9], [468, 178, 20, 14]
        ];
    const fw = isPortrait
        ? [[48, 118, 34, '#ff8fc0'], [190, 136, 26, '#ffd08a'], [74, 185, 24, '#f27ab8'], [172, 215, 20, '#e9a3d8']]
        : [
            [95, 75, 48, '#ff8fc0'], [57, 121, 28, '#f27ab8'], [130, 111, 27, '#ffd08a'],
            [55, 37, 18, '#e9a3d8'], [137, 29, 17, '#ffc0a0']
        ];
    const meteors = isPortrait
        ? [[185, 32], [115, 155], [215, 142]]
        : [[325, 37], [285, 147], [390, 132], [190, 17]];
    const digits = {
        2: ['11110', '00011', '00011', '01110', '11000', '11000', '11111'],
        0: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'],
        7: ['11111', '00011', '00110', '00110', '01100', '01100', '01100']
    };

    function title(t) {
        const tx = isPortrait ? 58 : 173, ty = isPortrait ? 20 : 26;
        [...'2027'].forEach((d, i) => digits[d].forEach((row, r) => [...row].forEach((v, c) => {
            if (v !== '1') return;
            const x = tx + i * 32 + c * 5, y = ty + r * 4;
            R(x - 2, y - 2, 9, 8, '#ff7fa8', 0.12);
            R(x + 1, y + 2, 5, 4, '#8d3b62');
            R(x, y, 5, 4, ['#fff0c4', '#ffe0b0', '#ffc7a6', '#ffadab', '#ff98ae', '#ff85ae', '#f4739f'][r]);
        })));
        [[tx + 3, ty], [tx + 119, ty - 2]].forEach(([x, y], i) => {
            const a = 0.5 + 0.5 * Math.sin(t / 300 + i * 2);
            R(x - 3, y, 7, 1, '#fff', a);
            R(x, y - 3, 1, 7, '#fff', a);
        });
    }

    function heart(x, y, c) {
        ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((r, j) =>
            [...r].forEach((v, i) => v === '1' && R(x + i * 2, y + j * 2, 2, 2, c))
        );
    }

    function girl(b) {
        const o = '#1a1420', gx = -18;
        E(225 + gx, 205, 5, 4, o); E(236 + gx, 205, 5, 4, o);
        E(225 + gx, 205, 4, 3, '#b9789c'); E(236 + gx, 205, 4, 3, '#b9789c');
        R(220 + gx, 192, 21, 11, '#3a3152');
        E(230 + gx, 187 + b, 13, 13, o); E(230 + gx, 187 + b, 12, 12, '#d9759a');
        R(220 + gx, 192 + b, 21, 5, '#b85a80');
        // Hijab pink Flowee (tampak belakang, menutup kepala sampai bahu)
        E(231 + gx, 168 + b, 13, 13, o);
        E(231 + gx, 168 + b, 12, 12, '#f48fb1');
        R(219 + gx, 172 + b, 24, 13, '#f48fb1');
        R(220 + gx, 182 + b, 22, 4, '#d9759a');
        E(228 + gx, 161 + b, 7, 3, '#ffb6ce');
        R(222 + gx, 177 + b, 18, 2, '#e27fa3');
    }

    function bench() {
        const o = '#24161a';
        [194, 280].forEach(x => { R(x - 1, 187, 6, 35, o); R(x, 188, 4, 33, '#6e432c'); });
        [[190, 6], [199, 6], [209, 7]].forEach(([y, h]) => {
            R(188, y - 1, 102, h + 2, o);
            R(189, y, 100, h, '#8a5636');
            R(189, y, 100, 2, '#b0764a');
        });
    }

    let lastFwSound = -1;
    function frame(t) {
        const bandH = Math.ceil(H / 8);
        ['#10112b', '#151534', '#1b1a3f', '#221f4b', '#2b2557', '#362b61', '#443368', '#564071']
            .forEach((c, i) => R(0, i * bandH, W, bandH, c));
        seed = 99;
        for (let i = 0; i < 500; i++) {
            const u = rnd();
            E(W * 0.42 + u * (W * 0.58), H * 0.78 - u * (H * 0.64) + (rnd() - 0.5) * 50, (3 + rnd() * 5) | 0, 2, '#8d5fb0', 0.035);
        }
        stars.forEach(([x, y, p], i) => {
            const a = 0.35 + 0.6 * Math.abs(Math.sin(t / 900 + p));
            R(x, y, 1, 1, '#fff', a);
            if (i % 23 < 1) { R(x - 2, y, 5, 1, '#ffe9b0', a); R(x, y - 2, 1, 5, '#ffe9b0', a); }
        });
        const cons = isPortrait
            ? [[202, 20], [219, 28], [210, 41], [193, 31]]
            : [[411, 22], [428, 30], [419, 43], [402, 33]];
        cons.forEach(([x, y], i, a) => {
            const [n, m] = a[(i + 1) % 4];
            for (let k = 0; k < 20; k++) R(x + (n - x) * k / 20, y + (m - y) * k / 20, 1, 1, '#cfd8ff', 0.35);
            R(x - 1, y - 1, 2, 2, '#fff');
        });
        const mx = isPortrait ? 198 : 378, my = isPortrait ? 56 : 51;
        E(mx, my, 19, 19, '#ffd98a', 0.08);
        for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) {
            if (x * x + y * y <= 144 && (x - 6) ** 2 + (y + 4) ** 2 > 110) {
                R(mx + x, my + y, 1, 1, x < -7 ? '#ffd57a' : '#ffeeb5');
            }
        }
        meteors.forEach(([x, y], i) => {
            const d = (t / 60 + i * 9) % 20;
            for (let k = 0; k < 30; k++) R(x + k - d, y - k * 0.55 + d * 0.55, 2, 1, i === 2 ? '#ff9f8a' : '#9fb8ff', 1 - k / 30);
            R(x - d - 1, y + d * 0.55 - 1, 3, 3, '#fff');
        });
        puffs.forEach(([x, y, rx, ry]) => {
            E(x, y, rx, ry, '#5d4c80', 0.75);
            E(x - 2, y - 2, rx - 5, Math.max(2, ry - 4), '#7a6598', 0.5);
        });
        fw.forEach(([x, y, r, c], i) => {
            const p = ((t / 2800) + i * 0.23) % 1;
            const g = Math.min(1, 0.45 + p * 1.3);
            const a = p < 0.65 ? 1 : (1 - p) / 0.35;
            E(x, y, (r / 2) | 0, (r / 2) | 0, c, 0.07 * a);
            for (let n = 0; n < 34; n++) {
                const q = n * Math.PI / 17, L = r * (n % 2 ? 1 : 0.72);
                for (let k = 0.25; k <= g; k += 0.07) {
                    R(x + Math.cos(q) * L * k, y + Math.sin(q) * L * k + k * k * 6 * p, 1, 1, k > g - 0.12 ? '#fff3d0' : c, a * (0.3 + k * 0.7));
                }
            }
        });
        const fwCycle = Math.floor(t / 2800);
        if (fwCycle !== lastFwSound) {
            lastFwSound = fwCycle;
            sfxFireworkBloom();
        }
        [[70, 188, 0.1], [105, 186, 0.3], [125, 183, -0.2]].forEach(([x, y, s]) => {
            for (let k = 0; k < 30; k++) R(x + k * s * 1.5, y - k, 1, 1, '#ffb3c8', k / 34);
        });
        heart(50, 33, '#ff8fb4');
        ctx.save();
        ctx.translate(ox, oy);
        for (let x = 0; x < 475; x++) {
            const a = 196 + Math.sin(x / 37) * 5 + Math.sin(x / 13) * 2;
            R(x, a, 1, 235 - a, '#2b2a57');
            const b = 208 + Math.sin(x / 51 + 2) * 4;
            R(x, b, 1, 235 - b, '#1c1d40');
        }
        city.forEach(([x, y], i) => R(x, y, 1, 1, '#ffca7a', 0.4 + 0.5 * Math.abs(Math.sin(t / 700 + i))));
        for (let x = 110; x < 370; x++) {
            const y = 236 - 24 * Math.max(0, 1 - ((x - 240) / 130) ** 2);
            R(x, y, 1, 235 - y, '#263f3a');
            R(x, y - (x * 7 % 4), 1, 3, '#4c7450');
        }
        flowers.forEach(([x, y, c]) => {
            if (y > 236 - 20 * Math.max(0, 1 - ((x - 240) / 130) ** 2)) {
                R(x - 1, y, 3, 1, c);
                R(x, y - 1, 1, 3, c);
            }
        });
        const b = Math.floor(t / 900) % 2;
        girl(b);
        CowoSprite.draw(ctx, 222, 150, 1, t);
        bench();
        E(299, 208, 17, 15, '#ffb858', 0.12);
        E(299, 210, 10, 9, '#ffc868', 0.2);
        R(294, 200, 11, 19, '#3a2620');
        R(296, 203, 7, 12, '#ffcf6b');
        R(298, 206, 3, 7, '#fff4c2');
        R(292, 199, 15, 3, '#8a5a38');
        R(293, 218, 13, 3, '#8a5a38');
        R(296, 195, 7, 2, '#8a5a38');
        R(296, 196, 1, 3, '#8a5a38');
        R(302, 196, 1, 3, '#8a5a38');
        [[181, 204], [300, 185], [188, 184], [315, 205], [268, 178]].forEach(([x, y], i) => {
            const dx = Math.sin(t / 800 + i) * 4, dy = Math.cos(t / 650 + i * 2) * 3;
            E(x + dx, y + dy, 2, 2, '#d8ff8a', 0.15);
            R(x + dx, y + dy, 1, 1, '#f3ffb0');
        });
        heart(229, 143 + Math.round(Math.sin(t / 450) * 2), '#ff7fa3');
        ctx.restore();
        title(t);
    }

    const startTime = performance.now();
    cancelAnimationFrame(fwRaf);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        frame(1400);
    } else {
        (function loop(now) {
            frame(Math.max(0, now - startTime));
            fwRaf = requestAnimationFrame(loop);
        })(startTime);
    }
}

document.getElementById('btn-album-2025').addEventListener('click', () => {
    selectedAlbumYear = 2025;
    renderAlbum(0);
});

document.getElementById('btn-album-2026').addEventListener('click', () => {
    selectedAlbumYear = 2026;
    renderAlbum(0);
});

document.getElementById('btn-play-ending-from-hub').addEventListener('click', () => {
    if (!completed2026Mission) return;
    document.getElementById('hub-modal').classList.add('hidden');
    startFireworksCutscene();
});

function openBouquetModal() {
    isModalOpen = true;
    const modal = document.getElementById('bouquet-modal');
    const stage = document.getElementById('bouquet-stage');
    if (modal && stage) {
        modal.classList.remove('hidden');
        if (window.BungaBouquet) window.BungaBouquet.mount(stage);
    }
}

function closeBouquetModal() {
    const modal = document.getElementById('bouquet-modal');
    if (window.BungaBouquet) window.BungaBouquet.unmount();
    if (modal) modal.classList.add('hidden');
    isModalOpen = !document.getElementById('letter-modal').classList.contains('hidden');
}

const btnOpenBouquet = document.getElementById('btn-open-bouquet');
if (btnOpenBouquet) btnOpenBouquet.addEventListener('click', openBouquetModal);

const btnHubBouquet = document.getElementById('btn-hub-bouquet');
if (btnHubBouquet) {
    btnHubBouquet.addEventListener('click', () => {
        document.getElementById('hub-modal').classList.add('hidden');
        openBouquetModal();
    });
}

const btnCloseBouquet = document.getElementById('btn-close-bouquet');
if (btnCloseBouquet) btnCloseBouquet.addEventListener('click', closeBouquetModal);

const btnCloseBouquetX = document.getElementById('btn-close-bouquet-x');
if (btnCloseBouquetX) btnCloseBouquetX.addEventListener('click', closeBouquetModal);

document.getElementById('btn-close-cutscene').addEventListener('click', () => {
    const overlay = document.getElementById('fireworks-cutscene');
    overlay.style.opacity = '0';
    setTimeout(() => {
        cancelAnimationFrame(fwRaf);
        stopHouseBgm();
        overlay.classList.add('hidden');
        overlay.style.opacity = '';
        isModalOpen = false;
    }, 850);
});

document.getElementById('btn-mobile-hud-toggle').addEventListener('click', () => {
    document.getElementById('hud-right-col').classList.toggle('open');
});

document.getElementById('btn-hub').addEventListener('click', () => {
    document.getElementById('hud-right-col').classList.remove('open');
    openHubModal('album');
});
document.getElementById('btn-scene-exit').addEventListener('click', exitHouse);
document.getElementById('btn-music').addEventListener('click', toggleMusic);
document.getElementById('btn-sfx').addEventListener('click', toggleSfx);
document.getElementById('dialog-close').addEventListener('click', triggerInteraction);

window.addEventListener('keydown', (e) => {
    keys[e.code] = true;

    if (!document.getElementById('arcade-modal').classList.contains('hidden')) {
        if (e.code === 'ArrowLeft') moveTetris(-1);
        if (e.code === 'ArrowRight') moveTetris(1);
        if (e.code === 'ArrowDown') dropTetris();
        if (e.code === 'ArrowUp') rotateTetris();
        return;
    }

    if ((e.code === 'Space' || e.code === 'KeyE') && gameStarted && !isModalOpen) {
        e.preventDefault();
        triggerInteraction();
    }
    if (e.code === 'KeyH' && gameStarted) {
        const hub = document.getElementById('hub-modal');
        if (hub.classList.contains('hidden') && !isModalOpen) {
            openHubModal('album');
        } else if (!hub.classList.contains('hidden')) {
            hub.classList.add('hidden');
            isModalOpen = false;
        }
    }
});

window.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

const analogBase = document.getElementById('analog-base');
const analogStick = document.getElementById('analog-stick');
let analogPointerId = null;

function updateAnalog(clientX, clientY) {
    const rect = analogBase.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxDist = rect.width * 0.34;
    let ox = clientX - cx;
    let oy = clientY - cy;
    const dist = Math.hypot(ox, oy);
    if (dist > maxDist) {
        ox = (ox / dist) * maxDist;
        oy = (oy / dist) * maxDist;
    }
    analogStick.style.transform = `translate(${ox}px, ${oy}px)`;
    const norm = Math.min(1, dist / maxDist);
    if (norm < 0.14) {
        analogVec.x = 0;
        analogVec.y = 0;
    } else {
        analogVec.x = ox / maxDist;
        analogVec.y = oy / maxDist;
    }
}

function resetAnalog() {
    analogPointerId = null;
    analogBase.classList.remove('active');
    analogStick.style.transform = 'translate(0px, 0px)';
    analogVec.x = 0;
    analogVec.y = 0;
}

if (analogBase) {
    analogBase.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        analogPointerId = e.pointerId;
        analogBase.setPointerCapture(e.pointerId);
        analogBase.classList.add('active');
        updateAnalog(e.clientX, e.clientY);
    });
    analogBase.addEventListener('pointermove', (e) => {
        if (e.pointerId !== analogPointerId) return;
        updateAnalog(e.clientX, e.clientY);
    });
    analogBase.addEventListener('pointerup', (e) => {
        if (e.pointerId === analogPointerId) resetAnalog();
    });
    analogBase.addEventListener('pointercancel', (e) => {
        if (e.pointerId === analogPointerId) resetAnalog();
    });
}

interactPrompt.addEventListener('click', (e) => {
    e.stopPropagation();
    triggerInteraction();
});
