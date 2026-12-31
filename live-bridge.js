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
    let gameStream = null;
    let combinedStream = null;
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
        const tracks = [];
        if (gameStream) tracks.push(...gameStream.getVideoTracks());
        if (camStream) tracks.push(...camStream.getVideoTracks(), ...camStream.getAudioTracks());
        if (tracks.length > 0) {
            combinedStream = new MediaStream(tracks);
            try {
                peer.call(specId, combinedStream, {
                    metadata: {
                        hasGame: !!(gameStream && gameStream.getVideoTracks().length),
                        hasCam: !!(camStream && camStream.getVideoTracks().length)
                    }
                });
            } catch (_) {}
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
            try {
                const mirror = document.createElement('canvas');
                const aspect = (gameCanvas.height || 720) / (gameCanvas.width || 1280);
                mirror.width = 640;
                mirror.height = Math.max(360, Math.round(640 * aspect));
                mirror.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;pointer-events:none;opacity:0.01;';
                document.body.appendChild(mirror);
                const mctx = mirror.getContext('2d');
                gameStream = mirror.captureStream(15);
                const gTrack = gameStream.getVideoTracks()[0];
                setInterval(() => {
                    if (!gameCanvas.width || !gameCanvas.height) return;
                    const fwCanvas = document.getElementById('fireworks-canvas');
                    const fwVisible = fwCanvas && !document.getElementById('fireworks-cutscene')?.classList.contains('hidden');
                    mctx.drawImage(fwVisible ? fwCanvas : gameCanvas, 0, 0, mirror.width, mirror.height);
                    if (gTrack && typeof gTrack.requestFrame === 'function') gTrack.requestFrame();
                }, 66);
            } catch (_) {
                gameStream = null;
            }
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
