// LIVE SPECTATOR BRIDGE (PLAYER SIDE) — aktif hanya jika URL punya ?live=<room>
(() => {
    const params = new URLSearchParams(window.location.search);
    const rawRoom = (params.get('live') || '').trim();
    if (!rawRoom || typeof Peer === 'undefined') return;

    const room = rawRoom.replace(/[^a-zA-Z0-9_-]/g, '') || 'flowee2026';
    const playerId = `flowee-player-${room}`;
    const specId = `flowee-spec-${room}`;

    let peer = null;
    let camStream = null;
    let mirror = null;
    let mctx = null;
    let dataConn = null;
    let startedLive = false;

    function getOpenModalInfo() {
        const modals = [
            ['letter-modal', 'Membaca Surat Utama'],
            ['video-modal', 'Menonton Video Rekap'],
            ['wish-modal', 'Kue Ultah & Harapan'],
            ['hub-modal', 'Membuka Album / Hub Flowee'],
            ['bouquet-modal', 'Melihat Hadiah Buket 3D'],
            ['clue-modal', 'Membaca Petunjuk'],
            ['photobooth-modal', 'Di Photobooth'],
            ['fireworks-cutscene', 'Ending Cutscene 2027']
        ];
        for (const [id, label] of modals) {
            const el = document.getElementById(id);
            if (el && !el.classList.contains('hidden')) return label;
        }
        return '';
    }

    function collectState() {
        const questEl = document.getElementById('quest-text');
        const dialogBox = document.getElementById('dialog-box');
        const dialogText = document.getElementById('dialog-text');
        const abunBubble = document.getElementById('abun-bubble');
        const abunText = document.getElementById('abun-bubble-text');
        const albumImg = document.getElementById('album-main-img');
        const albumTitle = document.getElementById('album-main-title');
        const hubOpen = !document.getElementById('hub-modal')?.classList.contains('hidden');

        return {
            ts: Date.now(),
            quest: questEl ? questEl.textContent : '',
            modal: getOpenModalInfo(),
            dialog: dialogBox && !dialogBox.classList.contains('hidden') && dialogText ? dialogText.textContent : '',
            abun: abunBubble && !abunBubble.classList.contains('hidden') && abunText ? abunText.textContent : '',
            albumTitle: hubOpen && albumTitle ? albumTitle.textContent : '',
            albumImg: hubOpen && albumImg && !albumImg.classList.contains('hidden') ? albumImg.getAttribute('src') : ''
        };
    }

    function pushStreamsToSpectator() {
        if (!peer || peer.destroyed) return;
        if (camStream) {
            try { peer.call(specId, camStream, { metadata: { kind: 'cam' } }); } catch (_) {}
        }
        if (!dataConn || !dataConn.open) {
            try {
                dataConn = peer.connect(specId, { reliable: false });
            } catch (_) {}
        }
    }

    async function initLive() {
        if (startedLive) return;
        startedLive = true;

        try {
            camStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 }, frameRate: { ideal: 18 } },
                audio: true
            });
        } catch (_) {
            camStream = null;
        }

        const gameCanvas = document.querySelector('#game-container canvas');
        if (gameCanvas) {
            mirror = document.createElement('canvas');
            const aspect = (gameCanvas.height || 720) / (gameCanvas.width || 1280);
            mirror.width = 480;
            mirror.height = Math.max(270, Math.round(480 * aspect));
            mctx = mirror.getContext('2d');
        }

        peer = new Peer(playerId, { debug: 0 });
        peer.on('open', () => {
            pushStreamsToSpectator();
        });
        peer.on('connection', (conn) => {
            conn.on('data', (msg) => {
                if (msg && msg.type === 'spectator-ready') {
                    pushStreamsToSpectator();
                }
            });
        });

        setInterval(() => {
            if (!dataConn || !dataConn.open) return;
            if (mirror && mctx && gameCanvas && gameCanvas.width && gameCanvas.height) {
                try {
                    const fwCanvas = document.getElementById('fireworks-canvas');
                    const fwVisible = fwCanvas && !document.getElementById('fireworks-cutscene')?.classList.contains('hidden');
                    mctx.drawImage(fwVisible ? fwCanvas : gameCanvas, 0, 0, mirror.width, mirror.height);
                    dataConn.send({ type: 'frame', img: mirror.toDataURL('image/jpeg', 0.55) });
                } catch (_) {}
            }
        }, 100);

        setInterval(() => {
            if (dataConn && dataConn.open) {
                try { dataConn.send({ type: 'state', data: collectState() }); } catch (_) {}
            }
        }, 250);
    }

    const startBtn = document.getElementById('btn-start-game');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            initLive();
        });
    }
})();
