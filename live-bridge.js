// LIVE SPECTATOR BRIDGE (FACECAM + NAVIGATION PROGRESS) — aktif hanya jika URL punya ?live=<room>
(() => {
    const params = new URLSearchParams(window.location.search);
    const rawRoom = (params.get('live') || '').trim();
    if (!rawRoom || typeof Peer === 'undefined') return;

    const room = rawRoom.replace(/[^a-zA-Z0-9_-]/g, '') || 'flowee2026';
    const specId = `flowee-spec-${room}`;

    let peer = null;
    let camStream = null;
    let mediaCall = null;
    let dataConn = null;
    let startedLive = false;
    let sentVnCount = 0;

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
        const invPhotos = document.getElementById('inv-photos');
        const invMoney = document.getElementById('inv-money');
        const invKey = document.getElementById('inv-key');
        const exitBtn = document.getElementById('btn-exit-house');
        const dialogBox = document.getElementById('dialog-box');
        const dialogText = document.getElementById('dialog-text');
        const abunBubble = document.getElementById('abun-bubble');
        const abunText = document.getElementById('abun-bubble-text');
        const albumTitle = document.getElementById('album-main-title');
        const hubOpen = !document.getElementById('hub-modal')?.classList.contains('hidden');
        const fwOpen = !document.getElementById('fireworks-cutscene')?.classList.contains('hidden');
        const inHouse = exitBtn && !exitBtn.classList.contains('hidden');

        let minimap = '';
        const mm = document.getElementById('minimap-canvas');
        if (mm && mm.width > 0 && !inHouse && !fwOpen) {
            try { minimap = mm.toDataURL('image/png'); } catch (_) {}
        }

        return {
            ts: Date.now(),
            location: fwOpen ? 'Ending Cutscene 2027' : (inHouse ? 'Di Dalam Rumah' : 'Di Taman Kecil'),
            quest: questEl ? questEl.textContent : '',
            photos: invPhotos ? invPhotos.textContent : '',
            money: invMoney ? invMoney.textContent : '',
            key: invKey ? invKey.textContent : '',
            modal: getOpenModalInfo(),
            dialog: dialogBox && !dialogBox.classList.contains('hidden') && dialogText ? dialogText.textContent : '',
            abun: abunBubble && !abunBubble.classList.contains('hidden') && abunText ? abunText.textContent : '',
            albumTitle: hubOpen && albumTitle ? albumTitle.textContent : '',
            minimap
        };
    }

    function flushUnsentVns() {
        if (!dataConn || !dataConn.open) return;
        try {
            const ds = JSON.parse(sessionStorage.getItem('rekap2026_vn_dataset') || '[]');
            while (sentVnCount < ds.length) {
                const idx = sentVnCount;
                const entry = ds[idx];
                const audioStr = String(entry.audio || '');
                const CHUNK = 16000;
                dataConn.send({
                    type: 'vn-start',
                    index: idx,
                    year: entry.year,
                    date: entry.date,
                    wish: entry.wish
                });
                for (let off = 0; off < audioStr.length; off += CHUNK) {
                    dataConn.send({
                        type: 'vn-chunk',
                        index: idx,
                        part: audioStr.slice(off, off + CHUNK)
                    });
                }
                dataConn.send({ type: 'vn-end', index: idx });
                sentVnCount++;
            }
        } catch (_) {}
    }

    function pushToSpectator() {
        if (!peer || peer.destroyed) return;
        if (camStream && (!mediaCall || !mediaCall.open)) {
            try {
                mediaCall = peer.call(specId, camStream, { metadata: { kind: 'cam' } });
                mediaCall.on('close', () => { mediaCall = null; });
                mediaCall.on('error', () => { mediaCall = null; });
            } catch (_) { mediaCall = null; }
        }
        if (!dataConn || !dataConn.open) {
            try {
                dataConn = peer.connect(specId, { reliable: true });
                dataConn.on('open', flushUnsentVns);
                dataConn.on('close', () => { dataConn = null; });
                dataConn.on('error', () => { dataConn = null; });
            } catch (_) { dataConn = null; }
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

        peer = new Peer({ debug: 0 });
        peer.on('open', () => {
            pushToSpectator();
            setInterval(() => {
                if (!dataConn || !dataConn.open || (camStream && (!mediaCall || !mediaCall.open))) {
                    pushToSpectator();
                }
            }, 3000);
        });
        peer.on('error', () => {});
        window.addEventListener('beforeunload', () => {
            if (peer && !peer.destroyed) { try { peer.destroy(); } catch (_) {} }
        });

        setInterval(() => {
            if (dataConn && dataConn.open) {
                try { dataConn.send({ type: 'state', data: collectState() }); } catch (_) {}
                flushUnsentVns();
            }
        }, 400);
    }

    const startBtn = document.getElementById('btn-start-game');
    if (startBtn) {
        startBtn.addEventListener('click', initLive);
    }
})();
