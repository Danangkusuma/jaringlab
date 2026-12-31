(() => {
    const svg = document.getElementById('canvas');
    const linksLayer = document.getElementById('linksLayer');
    const packetsLayer = document.getElementById('packetsLayer');
    const nodesLayer = document.getElementById('nodesLayer');
    const notesLayer = document.getElementById('notesLayer');
    const logOutput = document.getElementById('logOutput');
    const contextMenu = document.getElementById('contextMenu');

    const btnModeSelect = document.getElementById('btnModeSelect');
    const btnModeNote = document.getElementById('btnModeNote');
    const btnModeDelete = document.getElementById('btnModeDelete');
    const cableBtns = document.querySelectorAll('.cable-btn');
    const cableTypeEl = document.getElementById('cableType');
    const pingFromEl = document.getElementById('pingFrom');
    const pingToEl = document.getElementById('pingTo');

    const nodeModal = document.getElementById('nodeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalForm = document.getElementById('modalForm');
    const nodeNameEl = document.getElementById('nodeName');
    const nodeIpEl = document.getElementById('nodeIp');
    const nodeCidrEl = document.getElementById('nodeCidr');
    const nodeGwEl = document.getElementById('nodeGw');
    const subnetInfoEl = document.getElementById('subnetInfo');

    const SVG_ICONS = {
        router: '<ellipse cx="24" cy="31" rx="18" ry="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.6"/><rect x="6" y="18" width="36" height="13" fill="#2563eb"/><line x1="6" y1="18" x2="6" y2="31" stroke="#1e3a8a" stroke-width="1.6"/><line x1="42" y1="18" x2="42" y2="31" stroke="#1e3a8a" stroke-width="1.6"/><ellipse cx="24" cy="18" rx="18" ry="8" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.6"/><path d="M13 15l5 0-2-2.2m2 2.2-2 2.2M35 15l-5 0 2-2.2m-2 2.2 2 2.2M24 12.2v4.6M24 23.8v-4.6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M16 20.5l4-2.5m12 2.5l-4-2.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>',

        switch: '<polygon points="4,22 14,14 44,14 34,22" fill="#14b8a6" stroke="#0f766e" stroke-width="1.6" stroke-linejoin="round"/><rect x="4" y="22" width="30" height="11" rx="1" fill="#0d9488" stroke="#0f766e" stroke-width="1.6"/><polygon points="34,22 44,14 44,25 34,33" fill="#0f766e" stroke="#115e59" stroke-width="1.5" stroke-linejoin="round"/><path d="M15 17.2h12m0 0-2.5-1.8m2.5 1.8-2.5 1.8M31 19.6H19m0 0 2.5-1.6M19 19.6l2.5 1.6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',

        hub: '<polygon points="6,23 14,15 42,15 34,23" fill="#22d3ee" stroke="#0e7490" stroke-width="1.6" stroke-linejoin="round"/><rect x="6" y="23" width="28" height="10" fill="#0891b2" stroke="#0e7490" stroke-width="1.6"/><polygon points="34,23 42,15 42,25 34,33" fill="#0e7490" stroke="#155e75" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 19h20M14 19l3-2m-3 2 3 2M34 19l-3-2m3 2-3 2" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',

        ap: '<rect x="10" y="26" width="28" height="9" rx="2" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.6"/><circle cx="16" cy="30.5" r="1.4" fill="#ddd6fe"/><circle cx="21" cy="30.5" r="1.4" fill="#a7f3d0"/><line x1="24" y1="26" x2="24" y2="17" stroke="#4c1d95" stroke-width="2.2" stroke-linecap="round"/><circle cx="24" cy="16" r="2.2" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.4"/><path d="M17.5 12.5a9.5 9.5 0 0 1 13 0M13 8.5a15.5 15.5 0 0 1 22 0" fill="none" stroke="#6d28d9" stroke-width="2" stroke-linecap="round"/>',

        firewall: '<rect x="6" y="10" width="36" height="28" rx="1.5" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/><line x1="6" y1="19.3" x2="42" y2="19.3" stroke="#fecaca" stroke-width="1.4"/><line x1="6" y1="28.6" x2="42" y2="28.6" stroke="#fecaca" stroke-width="1.4"/><line x1="18" y1="10" x2="18" y2="19.3" stroke="#fecaca" stroke-width="1.4"/><line x1="30" y1="10" x2="30" y2="19.3" stroke="#fecaca" stroke-width="1.4"/><line x1="12" y1="19.3" x2="12" y2="28.6" stroke="#fecaca" stroke-width="1.4"/><line x1="24" y1="19.3" x2="24" y2="28.6" stroke="#fecaca" stroke-width="1.4"/><line x1="36" y1="19.3" x2="36" y2="28.6" stroke="#fecaca" stroke-width="1.4"/><line x1="18" y1="28.6" x2="18" y2="38" stroke="#fecaca" stroke-width="1.4"/><line x1="30" y1="28.6" x2="30" y2="38" stroke="#fecaca" stroke-width="1.4"/>',

        modem: '<rect x="6" y="25" width="36" height="11" rx="2" fill="#4f46e5" stroke="#312e81" stroke-width="1.6"/><circle cx="12" cy="30.5" r="1.4" fill="#a7f3d0"/><circle cx="17" cy="30.5" r="1.4" fill="#e0e7ff"/><circle cx="22" cy="30.5" r="1.4" fill="#e0e7ff"/><rect x="30" y="28.5" width="7" height="4" rx="0.8" fill="#312e81"/><line x1="13" y1="25" x2="11" y2="11" stroke="#312e81" stroke-width="2.2" stroke-linecap="round"/><line x1="35" y1="25" x2="37" y2="11" stroke="#312e81" stroke-width="2.2" stroke-linecap="round"/>',

        cloud: '<path d="M13 35h22a8 8 0 0 0 1.4-15.9A10.5 10.5 0 0 0 16.5 14a8.5 8.5 0 0 0-3.5 21z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2" stroke-linejoin="round"/>',

        server: '<rect x="11" y="6" width="26" height="36" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.8"/><rect x="14" y="10" width="20" height="7" rx="1" fill="#475569" stroke="#1e293b" stroke-width="1"/><rect x="14" y="20.5" width="20" height="7" rx="1" fill="#475569" stroke="#1e293b" stroke-width="1"/><rect x="14" y="31" width="20" height="7" rx="1" fill="#475569" stroke="#1e293b" stroke-width="1"/><circle cx="17.5" cy="13.5" r="1.3" fill="#22c55e"/><circle cx="17.5" cy="24" r="1.3" fill="#22c55e"/><circle cx="17.5" cy="34.5" r="1.3" fill="#f59e0b"/><line x1="22" y1="13.5" x2="31" y2="13.5" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round"/><line x1="22" y1="24" x2="31" y2="24" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round"/><line x1="22" y1="34.5" x2="31" y2="34.5" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round"/>',

        pc: '<rect x="7" y="8" width="34" height="23" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/><rect x="10" y="11" width="28" height="17" rx="0.8" fill="#cbd5e1"/><polygon points="20,31 28,31 30,37 18,37" fill="#64748b" stroke="#334155" stroke-width="1.3"/><rect x="14" y="37" width="20" height="3" rx="1" fill="#475569" stroke="#1e293b" stroke-width="1"/>',

        laptop: '<rect x="9" y="10" width="30" height="21" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/><rect x="12" y="13" width="24" height="15" rx="0.8" fill="#cbd5e1"/><polygon points="4,35 9,31 39,31 44,35 44,37 4,37" fill="#64748b" stroke="#334155" stroke-width="1.4" stroke-linejoin="round"/>',

        phone: '<rect x="15" y="5" width="18" height="38" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/><rect x="17.5" y="9" width="13" height="27" rx="0.8" fill="#e2e8f0"/><line x1="21.5" y1="7" x2="26.5" y2="7" stroke="#64748b" stroke-width="1.3" stroke-linecap="round"/><circle cx="24" cy="39.5" r="1.3" fill="#94a3b8"/>',

        printer: '<rect x="13" y="6" width="22" height="10" rx="1" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/><rect x="7" y="16" width="34" height="17" rx="2.5" fill="#64748b" stroke="#1e293b" stroke-width="1.6"/><circle cx="35" cy="21.5" r="1.5" fill="#22c55e"/><rect x="13" y="26" width="22" height="15" rx="1" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/><line x1="17" y1="31" x2="31" y2="31" stroke="#94a3b8" stroke-width="1.5"/><line x1="17" y1="35.5" x2="27" y2="35.5" stroke="#94a3b8" stroke-width="1.5"/>',

        iot: '<polygon points="7,17 31,11 35,23 11,29" fill="#f59e0b" stroke="#78350f" stroke-width="1.6" stroke-linejoin="round"/><rect x="33" y="13.5" width="5" height="9" transform="rotate(-14 35.5 18)" fill="#1e293b"/><circle cx="37" cy="18" r="2.2" fill="#38bdf8" stroke="#0f172a" stroke-width="1"/><path d="M16 27.5v10.5H9" fill="none" stroke="#334155" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'
    };

    const COLORS = {
        router: '#2563eb',
        switch: '#0d9488',
        hub: '#0891b2',
        ap: '#7c3aed',
        firewall: '#dc2626',
        modem: '#4f46e5',
        cloud: '#0284c7',
        server: '#d97706',
        pc: '#475569',
        laptop: '#334155',
        phone: '#059669',
        printer: '#64748b',
        iot: '#b45309'
    };

    const CODES = {
        router: 'R',
        switch: 'SW',
        hub: 'HB',
        ap: 'AP',
        firewall: 'FW',
        modem: 'MD',
        cloud: 'CL',
        server: 'SV',
        pc: 'PC',
        laptop: 'LP',
        phone: 'HP',
        printer: 'PR',
        iot: 'CT'
    };

    const LABELS = {
        router: 'Router',
        switch: 'Switch',
        hub: 'Hub',
        ap: 'Access Point',
        firewall: 'Firewall',
        modem: 'Modem',
        cloud: 'Cloud / ISP',
        server: 'Server',
        pc: 'PC',
        laptop: 'Laptop',
        phone: 'Smartphone',
        printer: 'Printer',
        iot: 'CCTV / IoT'
    };

    const CABLE_LABELS = {
        lan: 'Ethernet (Eth)',
        fastethernet: 'FastEthernet (Fa)',
        gigabit: 'GigabitEthernet (Gi)',
        fiber: 'Fiber / SFP',
        coaxial: 'Coaxial (Coax)',
        serial: 'Serial (Se)',
        wireless: 'Wireless (Wlan)'
    };

    const LINK_SPECS = {
        lan: { mbps: 10, latencyMs: 2.5, label: '10 Mbps' },
        fastethernet: { mbps: 100, latencyMs: 1.0, label: '100 Mbps' },
        gigabit: { mbps: 1000, latencyMs: 0.4, label: '1 Gbps' },
        fiber: { mbps: 10000, latencyMs: 0.2, label: '10 Gbps' },
        coaxial: { mbps: 40, latencyMs: 3.5, label: '40 Mbps' },
        serial: { mbps: 1.544, latencyMs: 8.0, label: '1.54 Mbps' },
        wireless: { mbps: 150, latencyMs: 5.0, label: '150 Mbps' }
    };

    const btnRuntime = document.getElementById('btnRuntime');
    const btnDiag = document.getElementById('btnDiag');
    const diagBadge = document.getElementById('diagBadge');
    const diagModal = document.getElementById('diagModal');
    const diagSummary = document.getElementById('diagSummary');
    const diagList = document.getElementById('diagList');
    let runtimeOn = false;
    let runtimeTimer = null;

    function formatSpeed(mbps) {
        if (mbps >= 1000) return `${(mbps / 1000).toFixed(mbps % 1000 === 0 ? 0 : 1)} Gbps`;
        if (mbps < 10) return `${mbps.toFixed(2)} Mbps`;
        return `${Math.round(mbps)} Mbps`;
    }

    function getPathMetrics(path) {
        let minMbps = Infinity;
        let totalLatency = 0;
        let bottleneckLink = null;
        for (let i = 0; i < path.length - 1; i++) {
            const u = path[i];
            const v = path[i + 1];
            const link = links.find(l => (l.from === u && l.to === v) || (l.from === v && l.to === u));
            if (!link) continue;
            const spec = LINK_SPECS[link.type] || LINK_SPECS.lan;
            totalLatency += spec.latencyMs;
            if (spec.mbps < minMbps) {
                minMbps = spec.mbps;
                bottleneckLink = link;
            }
        }
        return {
            minMbps: minMbps === Infinity ? 10 : minMbps,
            totalLatency: totalLatency || 0.5,
            hops: Math.max(1, path.length - 1),
            bottleneckLink
        };
    }

    function runDiagnostics() {
        const issues = [];
        const ipMap = new Map();

        nodes.forEach(node => {
            const rawIp = (node.ip || '').trim();
            const isEndpoint = ['pc', 'laptop', 'phone', 'server', 'printer', 'iot'].includes(node.type);

            // 1. Cek node terisolasi (tidak punya kabel)
            const hasLink = links.some(l => l.from === node.id || l.to === node.id);
            if (!hasLink) {
                issues.push({
                    level: 'warn',
                    code: 'NO_LINK',
                    title: `${node.name} belum terhubung ke kabel mana pun`,
                    desc: 'Perangkat ini tidak memiliki jalur ke perangkat lain sehingga tidak bisa bertukar data atau di-ping.',
                    fix: `Klik kanan ${node.name} → "Hubungkan Kabel dari sini" lalu pilih Switch/Router terdekat.`
                });
            }

            // 2. Cek format IP salah
            if (rawIp) {
                if (ipToInt(rawIp) === null) {
                    issues.push({
                        level: 'error',
                        code: 'INVALID_IP',
                        title: `Format IP salah pada ${node.name} (${rawIp})`,
                        desc: 'Alamat IPv4 harus terdiri dari 4 angka antara 0 sampai 255 yang dipisahkan titik.',
                        fix: `Klik ganda ${node.name} lalu perbaiki IP (contoh: 192.168.10.10).`
                    });
                } else {
                    if (!ipMap.has(rawIp)) ipMap.set(rawIp, []);
                    ipMap.get(rawIp).push(node);
                }
            } else if (isEndpoint) {
                issues.push({
                    level: 'warn',
                    code: 'NO_IP',
                    title: `${node.name} belum memiliki Alamat IP`,
                    desc: 'Perangkat akhir (PC/Laptop/Server/IoT) membutuhkan IP agar bisa diidentifikasi di jaringan.',
                    fix: `Klik kanan ${node.name} → "Atur IP & Nama" lalu isi IP satu subnet dengan gateway-nya.`
                });
            }

            // 3. Cek Default Gateway salah / beda subnet
            const rawGw = (node.gw || '').trim();
            if (rawGw) {
                if (ipToInt(rawGw) === null) {
                    issues.push({
                        level: 'error',
                        code: 'INVALID_GW',
                        title: `Format Gateway salah pada ${node.name} (${rawGw})`,
                        desc: 'Default gateway bukan format IPv4 yang valid.',
                        fix: `Klik ganda ${node.name} dan perbaiki kolom Default Gateway.`
                    });
                } else if (rawIp && ipToInt(rawIp) !== null) {
                    const subNode = calcSubnet(rawIp, node.cidr);
                    const subGw = calcSubnet(rawGw, node.cidr);
                    if (subNode && subGw && subNode.network !== subGw.network) {
                        issues.push({
                            level: 'error',
                            code: 'GW_MISMATCH',
                            title: `Gateway beda subnet pada ${node.name}`,
                            desc: `IP ${rawIp}/${node.cidr} ada di network ${subNode.network}, sedangkan Gateway ${rawGw} ada di network ${subGw.network}.`,
                            fix: `Ubah Default Gateway ${node.name} agar berada di network ${subNode.network} (misalnya ${subNode.first}).`
                        });
                    }
                }
            }
        });

        // 4. Cek IP duplikat
        ipMap.forEach((list, ip) => {
            if (list.length > 1) {
                const names = list.map(n => n.name).join(', ');
                issues.push({
                    level: 'error',
                    code: 'DUPLICATE_IP',
                    title: `Konflik IP duplikat: ${ip}`,
                    desc: `IP ${ip} dipakai bersamaan oleh: ${names}. Ini menyebabkan koneksi putus-putus atau packet loss.`,
                    fix: `Ganti IP salah satu perangkat (${names}) menjadi IP unik yang belum terpakai di subnet yang sama.`
                });
            }
        });

        // 5. Cek kabel berkecepatan rendah (bottleneck)
        links.forEach(l => {
            const spec = LINK_SPECS[l.type];
            if (!spec) return;
            if (spec.mbps <= 10) {
                const a = nodes.find(n => n.id === l.from);
                const b = nodes.find(n => n.id === l.to);
                if (!a || !b) return;
                issues.push({
                    level: 'warn',
                    code: 'BOTTLENECK',
                    title: `Bottleneck kecepatan di ${a.name} <-> ${b.name} (${formatSpeed(spec.mbps)})`,
                    desc: `Link memakai ${CABLE_LABELS[l.type] || l.type} dengan latensi dasar ${spec.latencyMs} ms yang bisa memperlambat lalu lintas data.`,
                    fix: `Jika bukan link WAN/legacy, klik kanan kabel tersebut lalu ubah ke FastEthernet (100 Mbps), Gigabit (1 Gbps), atau Fiber (10 Gbps).`
                });
            }
        });

        // Update badge
        const errCount = issues.filter(i => i.level === 'error').length;
        diagBadge.textContent = String(issues.length);
        diagBadge.classList.remove('hidden', 'ok');
        if (issues.length === 0) {
            diagBadge.textContent = 'OK';
            diagBadge.classList.add('ok');
        }
        return { issues, errCount };
    }

    function openDiagModal() {
        const { issues, errCount } = runDiagnostics();
        const warnCount = issues.length - errCount;
        diagSummary.textContent = `Total node: ${nodes.length} | Link: ${links.length} | Error: ${errCount} | Peringatan: ${warnCount}`;
        diagList.innerHTML = '';

        if (issues.length === 0) {
            const ok = document.createElement('div');
            ok.className = 'diag-item ok';
            ok.innerHTML = '<div class="diag-title">Semua konfigurasi sehat</div><div class="diag-desc">Tidak ditemukan IP salah, IP duplikat, gateway beda subnet, atau perangkat terisolasi.</div>';
            diagList.appendChild(ok);
        } else {
            issues.forEach(item => {
                const el = document.createElement('div');
                el.className = `diag-item${item.level === 'warn' ? ' warn' : ''}`;
                el.innerHTML =
                    `<div class="diag-title"><span>${item.title}</span><span class="diag-tag">${item.code}</span></div>` +
                    `<div class="diag-desc">${item.desc}</div>` +
                    `<div class="diag-fix"><b>Cara menangani:</b> ${item.fix}</div>`;
                diagList.appendChild(el);
            });
        }
        diagModal.classList.remove('hidden');
    }

    function closeDiagModal() {
        diagModal.classList.add('hidden');
    }

    function animateSinglePacket(a, b, color, speedStep) {
        const dot = createEl('circle', { r: 4.5, fill: color, stroke: '#fff', 'stroke-width': 1 });
        packetsLayer.appendChild(dot);
        let t = 0;
        function tick() {
            if (!runtimeOn) { dot.remove(); return; }
            dot.setAttribute('cx', a.x + (b.x - a.x) * t);
            dot.setAttribute('cy', a.y + (b.y - a.y) * t);
            t += speedStep;
            if (t >= 1) { dot.remove(); return; }
            requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    function toggleRuntime() {
        runtimeOn = !runtimeOn;
        btnRuntime.textContent = runtimeOn ? 'Runtime: ON' : 'Runtime: OFF';
        btnRuntime.classList.toggle('active', runtimeOn);
        if (runtimeTimer) { clearInterval(runtimeTimer); runtimeTimer = null; }
        if (runtimeOn) {
            log('Mode Runtime aktif: simulasi aliran data sesuai kecepatan masing-masing kabel.');
            runtimeTimer = setInterval(() => {
                if (!links.length) return;
                const sampleCount = Math.min(links.length, 3);
                for (let i = 0; i < sampleCount; i++) {
                    const link = links[Math.floor(Math.random() * links.length)];
                    const a = nodes.find(n => n.id === link.from);
                    const b = nodes.find(n => n.id === link.to);
                    if (!a || !b) continue;
                    const spec = LINK_SPECS[link.type] || LINK_SPECS.lan;
                    const step = Math.max(0.015, Math.min(0.075, 0.02 + Math.log10(spec.mbps + 1) * 0.013));
                    const color = spec.mbps >= 1000 ? '#10b981' : (spec.mbps >= 100 ? '#38bdf8' : '#f59e0b');
                    if (Math.random() > 0.5) animateSinglePacket(a, b, color, step);
                    else animateSinglePacket(b, a, color, step);
                }
            }, 650);
        } else {
            packetsLayer.innerHTML = '';
            log('Mode Runtime dimatikan.');
        }
        render();
    }

    const BASE_PORTS = {
        pc: 1,
        laptop: 1,
        phone: 1,
        printer: 1,
        iot: 1,
        modem: 2,
        ap: 2,
        router: 3,
        firewall: 4,
        server: 4,
        cloud: 4,
        hub: 8,
        switch: 16
    };

    const portStatusInfo = document.getElementById('portStatusInfo');
    const routerExtraSection = document.getElementById('routerExtraSection');
    const installedModulesList = document.getElementById('installedModulesList');
    const manualRouteBox = document.getElementById('manualRouteBox');
    const routeNetInput = document.getElementById('routeNetInput');
    const routeHopInput = document.getElementById('routeHopInput');
    const staticRouteList = document.getElementById('staticRouteList');

    function getNodeMaxPorts(node) {
        if (!node) return 1;
        const base = BASE_PORTS[node.type] ?? 2;
        const mods = node.modules || [];
        const extra = mods.reduce((sum, m) => sum + (m.ports || 0), 0);
        return base + extra;
    }

    function getNodeUsedPorts(nodeId) {
        return links.filter(l => l.from === nodeId || l.to === nodeId).length;
    }

    function isNodePortFull(node) {
        return getNodeUsedPorts(node.id) >= getNodeMaxPorts(node);
    }

    function ensureNodeProps(node) {
        if (!node.modules) node.modules = [];
        if (!node.routingMode) node.routingMode = 'rip';
        if (!node.staticRoutes) node.staticRoutes = [];
        if (typeof node.dns !== 'string') node.dns = '';
        if (!node.dnsRecords) node.dnsRecords = [];
        if (typeof node.httpTitle !== 'string') node.httpTitle = '';
        if (typeof node.httpBody !== 'string') node.httpBody = '';
        if (!node.os) node.os = 'linux';
        if (!node.ipMode) node.ipMode = 'static';
        if (!node.vlan) node.vlan = 1;
        if (!node.dhcp) node.dhcp = { enabled: false, startIp: '', maxUsers: 20, gw: '', dns: '', leases: {} };
        if (!node.files) {
            node.files = node.type === 'server'
                ? [
                    { name: 'index.html', content: '<h1>Welcome</h1>' },
                    { name: 'config.txt', content: 'host=' + node.name }
                  ]
                : [{ name: 'catatan.txt', content: 'File lokal ' + node.name }];
        }
    }

    function renderConnectedPorts(node) {
        const listEl = document.getElementById('connectedPortsList');
        if (!listEl || !node) return;
        listEl.innerHTML = '';
        const attached = links.filter(l => l.from === node.id || l.to === node.id);
        if (attached.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:10.5px;color:var(--muted);';
            empty.textContent = 'Belum ada kabel terhubung ke perangkat ini.';
            listEl.appendChild(empty);
            return;
        }
        attached.forEach(l => {
            const isFrom = l.from === node.id;
            const localPort = (isFrom ? l.fromPort : l.toPort) || 'LAN';
            const peerId = isFrom ? l.to : l.from;
            const peerPort = (isFrom ? l.toPort : l.fromPort) || 'LAN';
            const peer = nodes.find(n => n.id === peerId);
            const peerName = peer ? peer.name : peerId;
            const cable = (typeof CABLE_LABELS !== 'undefined' && CABLE_LABELS[l.type]) ? CABLE_LABELS[l.type] : (l.type || 'link');

            const row = document.createElement('div');
            row.className = 'port-row';
            row.innerHTML = `<span><b>${escapeHtml(localPort)}</b> &harr; ${escapeHtml(peerName)} (${escapeHtml(peerPort)}) &middot; ${escapeHtml(cable)}</span><button type="button" title="Putus kabel">&times;</button>`;
            row.querySelector('button').addEventListener('click', () => {
                if (typeof pushUndo === 'function') pushUndo();
                links = links.filter(x => x !== l);
                render();
                renderPortStatus(node);
                log(`Kabel ${localPort} (${node.name}) <-> ${peerPort} (${peerName}) diputus.`);
            });
            listEl.appendChild(row);
        });
    }

    function renderPortStatus(node) {
        if (!portStatusInfo || !node) return;
        const used = getNodeUsedPorts(node.id);
        const max = getNodeMaxPorts(node);
        portStatusInfo.textContent = `Ports terpakai: ${used} / ${max}${used >= max ? ' (PENUH)' : ''}`;
        portStatusInfo.classList.toggle('full', used >= max);
        renderConnectedPorts(node);
    }

    function renderRouterExtras(node) {
        if (!routerExtraSection) return;
        const isL3 = node.type === 'router' || node.type === 'firewall';
        routerExtraSection.classList.toggle('hidden', !isL3);
        if (!isL3) return;
        ensureNodeProps(node);

        // Modules (maks 4 slot)
        const slotEl = document.getElementById('moduleSlotInfo');
        const modFull = node.modules.length >= MAX_MODULES;
        if (slotEl) {
            slotEl.textContent = `Slot: ${node.modules.length}/${MAX_MODULES}${modFull ? ' (PENUH)' : ''}`;
            slotEl.style.color = modFull ? 'var(--danger)' : 'var(--accent)';
        }
        ['btnAddLanMod', 'btnAddSerMod', 'btnAddSfpMod'].forEach(bid => {
            const b = document.getElementById(bid);
            if (b) b.disabled = modFull;
        });
        installedModulesList.innerHTML = '';
        if (node.modules.length === 0) {
            const empty = document.createElement('span');
            empty.style.cssText = 'font-size:10.5px;color:var(--muted);';
            empty.textContent = 'Belum ada modul tambahan.';
            installedModulesList.appendChild(empty);
        } else {
            node.modules.forEach((mod, idx) => {
                const tag = document.createElement('span');
                tag.className = 'mod-tag';
                tag.innerHTML = `${mod.label} <button type="button" title="Lepas modul">&times;</button>`;
                tag.querySelector('button').addEventListener('click', () => {
                    const needed = getNodeUsedPorts(node.id);
                    const nextMax = getNodeMaxPorts(node) - mod.ports;
                    if (needed > nextMax) {
                        log(`[ERROR] Tidak bisa lepas ${mod.label}: ${needed} port sedang dipakai (tersisa ${nextMax}).`);
                        return;
                    }
                    node.modules.splice(idx, 1);
                    renderRouterExtras(node);
        renderServerDnsExtras(node);
        updateNodeToolVisibility(node);
        renderDhcpExtras(node);
                    renderPortStatus(node);
                    log(`Modul ${mod.label} dilepas dari ${node.name}.`);
                });
                installedModulesList.appendChild(tag);
            });
        }

        // Routing radio
        document.querySelectorAll('input[name="routingMode"]').forEach(r => {
            r.checked = r.value === node.routingMode;
        });
        manualRouteBox.classList.toggle('hidden', node.routingMode !== 'manual');

        // Static routes list
        staticRouteList.innerHTML = '';
        if (node.staticRoutes.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:10.5px;color:var(--muted);';
            empty.textContent = 'Belum ada static route.';
            staticRouteList.appendChild(empty);
        } else {
            node.staticRoutes.forEach((rt, idx) => {
                const row = document.createElement('div');
                row.className = 'route-item';
                row.innerHTML = `<span>${rt.network} &rarr; ${rt.nextHop}</span><button type="button" title="Hapus route">&times;</button>`;
                row.querySelector('button').addEventListener('click', () => {
                    node.staticRoutes.splice(idx, 1);
                    renderRouterExtras(node);
                    log(`Static route ${rt.network} dihapus dari ${node.name}.`);
                });
                staticRouteList.appendChild(row);
            });
        }
    }

    const MAX_MODULES = 4;

    function addExpansionModule(label, ports, kind) {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        ensureNodeProps(node);
        if (node.modules.length >= MAX_MODULES) {
            log(`[ERROR] Slot modul ${node.name} sudah penuh (${MAX_MODULES}/${MAX_MODULES}). Lepas salah satu modul terlebih dahulu.`);
            return;
        }
        node.modules.push({ label, ports, kind });
        renderRouterExtras(node);
        renderPortStatus(node);
        log(`Modul ${label} dipasang di ${node.name} (total ${getNodeMaxPorts(node)} port).`);
    }

    function checkRoutingAllowed(path, destSub) {
        const routersOnPath = path
            .map(id => nodes.find(n => n.id === id))
            .filter(n => n && (n.type === 'router' || n.type === 'firewall'));
        if (routersOnPath.length === 0) return { ok: false, reason: 'tidak ada Router/Firewall di jalur' };

        for (const r of routersOnPath) {
            ensureNodeProps(r);
            if (r.routingMode === 'rip') continue;
            // Mode manual: wajib ada static route yang cocok ke network tujuan atau 0.0.0.0/0
            if (!destSub) continue;
            const matched = r.staticRoutes.some(rt => {
                if (rt.network === '0.0.0.0/0') return true;
                const [rIp, rCidr] = rt.network.split('/');
                const sub = calcSubnet(rIp, Number(rCidr));
                return sub && sub.network === destSub.network;
            });
            if (!matched) {
                return {
                    ok: false,
                    reason: `Router ${r.name} memakai mode Manual dan belum punya static route ke ${destSub.network}/${destSub.cidr || 24}`
                };
            }
        }
        const usesRip = routersOnPath.every(r => (r.routingMode || 'rip') === 'rip');
        return { ok: true, mode: usesRip ? 'RIP' : 'Static/Manual' };
    }

    const PORT_PREFIX = {
        lan: 'Eth0/',
        fastethernet: 'Fa0/',
        gigabit: 'Gi0/',
        fiber: 'SFP0/',
        coaxial: 'Coax0/',
        serial: 'Se0/0/',
        wireless: 'Wlan'
    };

    const linkModal = document.getElementById('linkModal');
    const linkModalTitle = document.getElementById('linkModalTitle');
    const linkModalForm = document.getElementById('linkModalForm');
    const linkTypeInput = document.getElementById('linkTypeInput');
    const linkFromLabel = document.getElementById('linkFromLabel');
    const linkToLabel = document.getElementById('linkToLabel');
    const linkFromPort = document.getElementById('linkFromPort');
    const linkToPort = document.getElementById('linkToPort');
    let editingLinkId = null;

    function nextPortName(nodeId, type) {
        const prefix = PORT_PREFIX[type] || 'Eth0/';
        const used = new Set();
        links.forEach(l => {
            if (l.from === nodeId && l.fromPort) used.add(l.fromPort);
            if (l.to === nodeId && l.toPort) used.add(l.toPort);
        });
        let idx = 0;
        while (used.has(`${prefix}${idx}`)) idx++;
        return `${prefix}${idx}`;
    }

    function openLinkModal(link, a, b) {
        editingLinkId = link.id;
        linkModalTitle.textContent = `Interface: ${a.name} <-> ${b.name}`;
        linkTypeInput.value = link.type;
        linkFromLabel.textContent = `Port ${a.name}`;
        linkToLabel.textContent = `Port ${b.name}`;
        linkFromPort.value = link.fromPort || nextPortName(a.id, link.type);
        linkToPort.value = link.toPort || nextPortName(b.id, link.type);
        linkModal.classList.remove('hidden');
        setTimeout(() => { linkFromPort.focus(); linkFromPort.select(); }, 30);
    }

    function closeLinkModal() {
        linkModal.classList.add('hidden');
        editingLinkId = null;
    }

    let nodes = [];
    let links = [];
    let notes = [];
    let draggingNote = null;
    let cableDragging = false;
    let tempCableLine = null;
    let nextId = 1;
    let mode = 'select';
    let selectedNodeId = null;
    let editingNodeId = null;
    let connectSourceId = null;
    let draggingNode = null;
    let dragOffset = { x: 0, y: 0 };
    let lastClickNodeId = null;
    let lastClickTime = 0;

    function log(msg) {
        const t = new Date().toLocaleTimeString('id-ID', { hour12: false });
        logOutput.textContent += `\n[${t}] ${msg}`;
        logOutput.scrollTop = logOutput.scrollHeight;
    }

    function setMode(newMode, cableKey) {
        mode = newMode;
        connectSourceId = null;
        clearTempCable();
        if (cableKey) cableTypeEl.value = cableKey;
        btnModeSelect?.classList.toggle('active', mode === 'select');
        btnModeNote?.classList.toggle('active', mode === 'note');
        btnModeDelete?.classList.toggle('active', mode === 'delete');
        cableBtns.forEach(b => {
            b.classList.toggle('active', mode === 'connect' && b.dataset.cable === cableTypeEl.value);
        });
        svg.style.cursor = mode === 'note' ? 'crosshair' : (mode === 'delete' ? 'not-allowed' : (mode === 'connect' ? 'cell' : 'default'));
        if (mode === 'connect') log(`Connect [${(CABLE_LABELS[cableTypeEl.value] || cableTypeEl.value)}]: click source node, then target node.`);
        if (mode === 'note') log('Note mode: click anywhere on the canvas to place a label.');
        if (mode === 'delete') log('Delete mode: click any device, cable, or note to remove it.');
        render();
    }

    const CABLE_PREVIEW_COLORS = {
        lan: '#64748b',
        fastethernet: '#38bdf8',
        gigabit: '#22c55e',
        fiber: '#f59e0b',
        coaxial: '#14b8a6',
        serial: '#ef4444',
        wireless: '#8b5cf6'
    };

    function clearTempCable() {
        if (tempCableLine) {
            tempCableLine.remove();
            tempCableLine = null;
        }
        cableDragging = false;
    }

    function updateTempCable(fromNode, x2, y2) {
        if (!tempCableLine) {
            tempCableLine = createEl('line', {
                class: 'temp-cable',
                stroke: CABLE_PREVIEW_COLORS[cableTypeEl.value] || '#10b981',
                'stroke-linecap': 'round'
            });
            packetsLayer.appendChild(tempCableLine);
        }
        tempCableLine.setAttribute('x1', fromNode.x);
        tempCableLine.setAttribute('y1', fromNode.y);
        tempCableLine.setAttribute('x2', x2);
        tempCableLine.setAttribute('y2', y2);
    }

    function findNodeAtPoint(x, y, excludeId) {
        return nodes.find(n =>
            n.id !== excludeId &&
            Math.abs(x - n.x) <= 34 &&
            Math.abs(y - n.y) <= 32
        ) || null;
    }

    function svgPoint(evt) {
        const pt = svg.createSVGPoint();
        pt.x = evt.clientX;
        pt.y = evt.clientY;
        return pt.matrixTransform(svg.getScreenCTM().inverse());
    }

    function ipToInt(ip) {
        const parts = (ip || '').trim().split('.').map(Number);
        if (parts.length !== 4 || parts.some(n => Number.isNaN(n) || n < 0 || n > 255)) return null;
        return (((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3]) >>> 0;
    }

    function intToIp(num) {
        return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
    }

    function calcSubnet(ip, cidr) {
        const ipInt = ipToInt(ip);
        const prefix = Number(cidr);
        if (ipInt === null || Number.isNaN(prefix) || prefix < 8 || prefix > 30) return null;
        const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
        const net = (ipInt & mask) >>> 0;
        const bcast = (net | (~mask >>> 0)) >>> 0;
        const hosts = Math.max(0, bcast - net - 1);
        return {
            mask: intToIp(mask),
            network: intToIp(net),
            broadcast: intToIp(bcast),
            first: intToIp(net + 1),
            last: intToIp(bcast - 1),
            hosts
        };
    }

    function updateModalSubnetPreview() {
        const info = calcSubnet(nodeIpEl.value, nodeCidrEl.value);
        if (info) {
            subnetInfoEl.innerHTML =
                `Mask: <b>${info.mask}</b><br>` +
                `Network: <b>${info.network}/${nodeCidrEl.value}</b><br>` +
                `Broadcast: <b>${info.broadcast}</b><br>` +
                `Range: <b>${info.first} - ${info.last}</b><br>` +
                `Host valid: <b>${info.hosts}</b>`;
        } else {
            subnetInfoEl.textContent = 'Isi IP valid & prefix (8–30) untuk hitung subnet otomatis.';
        }
    }

    function canUseBrowser(node) {
        return !!node && ['pc', 'laptop', 'phone'].includes(node.type);
    }

    function canUseDesktop(node) {
        return !!node && ['pc', 'laptop', 'phone', 'server'].includes(node.type);
    }

    function canUseSpeedtest(node) {
        return !!node && ['pc', 'laptop', 'phone', 'server', 'router', 'firewall'].includes(node.type);
    }

    function updateNodeToolVisibility(node) {
        const bar = document.getElementById('nodeQuickTools');
        const btnSpd = document.getElementById('btnOpenSpeedtestFromNode');
        const btnBrw = document.getElementById('btnOpenBrowserFromNode');
        const btnDsk = document.getElementById('btnOpenDesktopFromNode');
        const showSpd = canUseSpeedtest(node);
        const showBrw = canUseBrowser(node);
        const showDsk = canUseDesktop(node);
        if (btnSpd) btnSpd.classList.toggle('hidden', !showSpd);
        if (btnBrw) btnBrw.classList.toggle('hidden', !showBrw);
        if (btnDsk) btnDsk.classList.toggle('hidden', !showDsk);
        if (bar) bar.classList.toggle('hidden', !showSpd && !showBrw && !showDsk);
    }

    function openNodeModal(node) {
        if (!node) return;
        editingNodeId = node.id;
        selectedNodeId = node.id;
        modalTitle.textContent = `Atur ${LABELS[node.type] || 'Perangkat'} — ${node.name}`;
        nodeNameEl.value = node.name;
        nodeIpEl.value = node.ip;
        nodeCidrEl.value = node.cidr;
        nodeGwEl.value = node.gw;
        updateModalSubnetPreview();
        renderPortStatus(node);
        renderRouterExtras(node);
        nodeModal.classList.remove('hidden');
        render();
        setTimeout(() => { nodeIpEl.focus(); nodeIpEl.select(); }, 30);
    }

    function closeNodeModal() {
        nodeModal.classList.add('hidden');
        editingNodeId = null;
    }

    function addNode(type, x, y, preset = {}) {
        const id = `n${nextId++}`;
        const count = nodes.filter(n => n.type === type).length + 1;
        const node = {
            id,
            type,
            name: preset.name || `${CODES[type] || 'ND'}${count}`,
            x: x ?? (180 + ((nodes.length * 95) % 760)),
            y: y ?? (130 + ((Math.floor(nodes.length / 8) * 120) % 380)),
            ip: preset.ip || '',
            cidr: preset.cidr || 24,
            gw: preset.gw || ''
        };
        nodes.push(node);
        selectedNodeId = id;
        render();
        log(`Tambah ${node.name} (${LABELS[type] || type}).`);
        return node;
    }

    function addLink(a, b, type, fromPortOverride, toPortOverride) {
        if (a === b) return;
        const exists = links.some(l => (l.from === a && l.to === b) || (l.from === b && l.to === a));
        if (exists) {
            log('Kabel di antara kedua perangkat sudah ada.');
            return;
        }
        const nodeA = nodes.find(n => n.id === a);
        const nodeB = nodes.find(n => n.id === b);
        if (nodeA && isNodePortFull(nodeA)) {
            log(`[ERROR] Port ${nodeA.name} sudah penuh (${getNodeUsedPorts(nodeA.id)}/${getNodeMaxPorts(nodeA)}).${(nodeA.type === 'router' || nodeA.type === 'firewall') ? ' Tambah modul ekspansi lewat klik ganda.' : ''}`);
            return;
        }
        if (nodeB && isNodePortFull(nodeB)) {
            log(`[ERROR] Port ${nodeB.name} sudah penuh (${getNodeUsedPorts(nodeB.id)}/${getNodeMaxPorts(nodeB)}).${(nodeB.type === 'router' || nodeB.type === 'firewall') ? ' Tambah modul ekspansi lewat klik ganda.' : ''}`);
            return;
        }
        const t = type || cableTypeEl.value;
        const fp = fromPortOverride || nextPortName(a, t);
        const tp = toPortOverride || nextPortName(b, t);
        links.push({ id: `l${nextId++}`, from: a, to: b, type: t, fromPort: fp, toPort: tp });
        render();
        const na = nodes.find(n => n.id === a);
        const nb = nodes.find(n => n.id === b);
        log(`Terhubung: ${na?.name} [${fp}] <-> ${nb?.name} [${tp}] (${CABLE_LABELS[t] || t.toUpperCase()}).`);
    }

    function syncDropdowns() {
        const prevFrom = pingFromEl.value;
        const prevTo = pingToEl.value;
        const opts = nodes.map(n => `<option value="${n.id}">${n.name}${n.ip ? ` (${n.ip})` : ''}</option>`).join('');
        pingFromEl.innerHTML = opts;
        pingToEl.innerHTML = opts;
        if (nodes.some(n => n.id === prevFrom)) pingFromEl.value = prevFrom;
        if (nodes.some(n => n.id === prevTo)) pingToEl.value = prevTo;
        else if (nodes.length > 1) pingToEl.value = nodes[nodes.length - 1].id;
    }

    function createEl(tag, attrs = {}) {
        const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
        return el;
    }

    function render() {
        linksLayer.innerHTML = '';
        nodesLayer.innerHTML = '';

        links.forEach(link => {
            const a = nodes.find(n => n.id === link.from);
            const b = nodes.find(n => n.id === link.to);
            if (!a || !b) return;
            const line = createEl('line', {
                x1: a.x, y1: a.y, x2: b.x, y2: b.y,
                class: `link-line link-${link.type}`
            });
            line.addEventListener('pointerdown', (e) => {
                if (e.button === 0 && mode === 'delete') {
                    e.stopPropagation();
                    links = links.filter(l => l.id !== link.id);
                    log(`Deleted cable: ${a.name} <-> ${b.name}.`);
                    render();
                }
            });
            line.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openLinkMenu(e.clientX, e.clientY, link, a, b);
            });
            const title = createEl('title');
            title.textContent = `${CABLE_LABELS[link.type] || link.type.toUpperCase()} (${link.fromPort || '-'} <-> ${link.toPort || '-'}) — klik kanan untuk opsi`;
            line.appendChild(title);
            linksLayer.appendChild(line);
            if (runtimeOn) {
                const spec = LINK_SPECS[link.type] || LINK_SPECS.lan;
                const sp = createEl('text', {
                    x: (a.x + b.x) / 2,
                    y: (a.y + b.y) / 2 - 8,
                    class: 'speed-pill'
                });
                sp.textContent = formatSpeed(spec.mbps);
                linksLayer.appendChild(sp);
            }

            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const len = Math.hypot(dx, dy);
            if (len > 85) {
                const off = Math.min(46, len * 0.27);
                const ux = dx / len;
                const uy = dy / len;
                if (link.fromPort) {
                    const p1 = createEl('text', {
                        x: a.x + ux * off,
                        y: a.y + uy * off,
                        class: 'port-label'
                    });
                    p1.textContent = link.fromPort;
                    linksLayer.appendChild(p1);
                }
                if (link.toPort) {
                    const p2 = createEl('text', {
                        x: b.x - ux * off,
                        y: b.y - uy * off,
                        class: 'port-label'
                    });
                    p2.textContent = link.toPort;
                    linksLayer.appendChild(p2);
                }
            }
        });

        nodes.forEach(node => {
            const g = createEl('g', {
                class: `node-group${node.id === selectedNodeId || node.id === connectSourceId ? ' selected' : ''}`,
                transform: `translate(${node.x}, ${node.y})`
            });

            const selectRing = createEl('rect', {
                x: -30, y: -30, width: 60, height: 60, rx: 10,
                class: 'node-select-ring'
            });
            const iconSvg = createEl('svg', {
                x: -24, y: -24, width: 48, height: 48,
                viewBox: '0 0 48 48',
                class: 'node-icon-svg'
            });
            iconSvg.innerHTML = SVG_ICONS[node.type] || SVG_ICONS.pc;

            const label = createEl('text', { x: 0, y: 36, class: 'node-label' });
            label.textContent = node.name;

            g.append(selectRing, iconSvg, label);

            if (node.ip) {
                const ipStr = `${node.ip}/${node.cidr}`;
                const pillW = Math.max(66, ipStr.length * 6.1 + 10);
                const ipBg = createEl('rect', {
                    x: -pillW / 2, y: 44, width: pillW, height: 16, rx: 4,
                    class: 'node-ip-bg'
                });
                const ipText = createEl('text', { x: 0, y: 52, class: 'node-ip' });
                ipText.textContent = ipStr;
                g.append(ipBg, ipText);
            }

            g.addEventListener('dblclick', (e) => {
                e.preventDefault();
                e.stopPropagation();
                draggingNode = null;
                clearTempCable();
                connectSourceId = null;
                openNodeModal(node);
            });

            g.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                e.stopPropagation();
                selectedNodeId = node.id;
                render();
                openNodeMenu(e.clientX, e.clientY, node);
            });

            g.addEventListener('pointerdown', (e) => {
                if (e.button !== 0) return;
                e.stopPropagation();
                if (mode === 'delete') {
                    nodes = nodes.filter(n => n.id !== node.id);
                    links = links.filter(l => l.from !== node.id && l.to !== node.id);
                    if (selectedNodeId === node.id) selectedNodeId = null;
                    log(`Deleted device: ${node.name}.`);
                    render();
                    return;
                }
                if (mode === 'connect') {
                    const pt = svgPoint(e);
                    connectSourceId = node.id;
                    cableDragging = true;
                    updateTempCable(node, pt.x, pt.y);
                    render();
                    return;
                }
                const now = Date.now();
                if (mode === 'select' && lastClickNodeId === node.id && (now - lastClickTime) <= 420) {
                    lastClickNodeId = null;
                    lastClickTime = 0;
                    draggingNode = null;
                    clearTempCable();
                    connectSourceId = null;
                    openNodeModal(node);
                    return;
                }
                lastClickNodeId = node.id;
                lastClickTime = now;

                selectedNodeId = node.id;
                draggingNode = node;
                const pt = svgPoint(e);
                dragOffset = { x: node.x - pt.x, y: node.y - pt.y };
                render();
            });

            nodesLayer.appendChild(g);
        });

        notesLayer.innerHTML = '';
        notes.forEach(note => {
            const g = createEl('g', {
                class: 'note-group',
                transform: `translate(${note.x}, ${note.y})`
            });
            const w = Math.max(62, note.text.length * 6.8 + 16);
            const rect = createEl('rect', { x: 0, y: -12, width: w, height: 24, rx: 5, class: 'note-box' });
            const txt = createEl('text', { x: 8, y: 0, class: 'note-text' });
            txt.textContent = note.text;
            g.append(rect, txt);

            g.addEventListener('pointerdown', (e) => {
                if (e.button !== 0) return;
                e.stopPropagation();
                if (mode === 'delete') {
                    notes = notes.filter(n => n.id !== note.id);
                    log(`Deleted note: "${note.text}".`);
                    render();
                    return;
                }
                draggingNote = note;
                const pt = svgPoint(e);
                dragOffset = { x: note.x - pt.x, y: note.y - pt.y };
            });

            g.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                const updated = prompt('Edit note (leave empty to delete):', note.text);
                if (updated === null) return;
                if (updated.trim() === '') {
                    notes = notes.filter(n => n.id !== note.id);
                } else {
                    note.text = updated.trim();
                }
                render();
            });

            notesLayer.appendChild(g);
        });

        syncDropdowns();
        runDiagnostics();
    }

    svg.addEventListener('pointermove', (e) => {
        if (cableDragging && connectSourceId) {
            const src = nodes.find(n => n.id === connectSourceId);
            if (src) {
                const pt = svgPoint(e);
                updateTempCable(src, pt.x, pt.y);
            }
            return;
        }
        if (draggingNote) {
            const pt = svgPoint(e);
            draggingNote.x = Math.max(12, Math.min(1040, pt.x + dragOffset.x));
            draggingNote.y = Math.max(18, Math.min(620, pt.y + dragOffset.y));
            render();
            return;
        }
        if (!draggingNode) return;
        const pt = svgPoint(e);
        draggingNode.x = Math.max(36, Math.min(1084, pt.x + dragOffset.x));
        draggingNode.y = Math.max(36, Math.min(584, pt.y + dragOffset.y));
        render();
    });

    window.addEventListener('pointerup', (e) => {
        if (cableDragging && connectSourceId) {
            const pt = svgPoint(e);
            const target = findNodeAtPoint(pt.x, pt.y, connectSourceId);
            if (target) {
                addLink(connectSourceId, target.id, cableTypeEl.value);
            } else {
                log('Kabel dibatalkan (dilepas di area kosong).');
            }
            clearTempCable();
            connectSourceId = null;
            render();
        }
        draggingNode = null;
        draggingNote = null;
    });

    function findPath(startId, endId) {
        const queue = [[startId]];
        const visited = new Set([startId]);
        while (queue.length) {
            const path = queue.shift();
            const last = path[path.length - 1];
            if (last === endId) return path;
            links.forEach(l => {
                const next = l.from === last ? l.to : (l.to === last ? l.from : null);
                if (next && !visited.has(next)) {
                    visited.add(next);
                    queue.push([...path, next]);
                }
            });
        }
        return null;
    }

    function animatePacket(path, isFail = false) {
        if (path.length < 2) return;
        const metrics = getPathMetrics(path);
        const speedStep = Math.max(0.018, Math.min(0.085, 0.02 + Math.log10(metrics.minMbps + 1) * 0.015));
        const dot = createEl('circle', {
            r: 6,
            fill: isFail ? '#ef4444' : '#10b981',
            stroke: '#fff',
            'stroke-width': 1.5
        });
        packetsLayer.appendChild(dot);
        let seg = 0;
        let t = 0;
        function step() {
            const a = nodes.find(n => n.id === path[seg]);
            const b = nodes.find(n => n.id === path[seg + 1]);
            if (!a || !b) { dot.remove(); return; }
            dot.setAttribute('cx', a.x + (b.x - a.x) * t);
            dot.setAttribute('cy', a.y + (b.y - a.y) * t);
            t += speedStep;
            if (t >= 1) {
                t = 0;
                seg++;
                if (seg >= path.length - 1) {
                    setTimeout(() => dot.remove(), 220);
                    return;
                }
            }
            requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    document.getElementById('btnPing').addEventListener('click', () => {
        const fromId = pingFromEl.value;
        const toId = pingToEl.value;
        const a = nodes.find(n => n.id === fromId);
        const b = nodes.find(n => n.id === toId);
        if (!a || !b || fromId === toId) {
            log('Pilih dua perangkat berbeda untuk Tes Ping.');
            return;
        }
        if (a.ip && ipToInt(a.ip) === null) {
            log(`[ERROR] Format IP asal salah (${a.name}: ${a.ip}). Solusi: klik ganda ${a.name} dan perbaiki format IPv4.`);
            return;
        }
        if (b.ip && ipToInt(b.ip) === null) {
            log(`[ERROR] Format IP tujuan salah (${b.name}: ${b.ip}). Solusi: klik ganda ${b.name} dan perbaiki format IPv4.`);
            return;
        }
        if (a.ip && b.ip && a.ip === b.ip) {
            log(`[ERROR] Konflik IP duplikat (${a.ip}) antara ${a.name} dan ${b.name}. Solusi: ganti IP salah satu perangkat.`);
            return;
        }

        const path = findPath(fromId, toId);
        if (!path) {
            log(`[ERROR] PING ${a.name} -> ${b.name}: Destination host unreachable. Solusi: hubungkan jalur kabel di antara keduanya.`);
            return;
        }
        const hops = path.map(id => nodes.find(n => n.id === id)?.name).join(' -> ');
        const metrics = getPathMetrics(path);
        const speedStr = formatSpeed(metrics.minMbps);
        const rttStr = `${metrics.totalLatency.toFixed(1)} ms`;
        const subA = calcSubnet(a.ip, a.cidr);
        const subB = calcSubnet(b.ip, b.cidr);

        if (subA && subB && subA.network !== subB.network) {
            const routeCheck = checkRoutingAllowed(path, { ...subB, cidr: b.cidr });
            if (!routeCheck.ok) {
                animatePacket(path, true);
                log(`[ERROR] PING ${a.ip} -> ${b.ip}: Request timed out (${routeCheck.reason}). Solusi: aktifkan mode RIP atau tambahkan static route ke ${subB.network}/${b.cidr}.`);
                return;
            }
            animatePacket(path, false);
            log(`Reply from ${b.ip} [via ${routeCheck.mode}]: speed=${speedStr} RTT=${rttStr} hop=${metrics.hops} TTL=63 | jalur: ${hops}`);
            return;
        }
        animatePacket(path, false);
        const targetLabel = b.ip || b.name;
        log(`Reply from ${targetLabel}: speed=${speedStr} RTT=${rttStr} hop=${metrics.hops} TTL=64 | jalur: ${hops}`);
    });

    document.querySelectorAll('.device-btn').forEach(btn => {
        btn.addEventListener('click', () => addNode(btn.dataset.type));
    });

    nodeIpEl.addEventListener('input', updateModalSubnetPreview);
    nodeCidrEl.addEventListener('input', updateModalSubnetPreview);

    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        node.name = nodeNameEl.value.trim() || node.name;
        node.ip = nodeIpEl.value.trim();
        node.cidr = Math.min(30, Math.max(8, Number(nodeCidrEl.value) || 24));
        node.gw = nodeGwEl.value.trim();
        closeNodeModal();
        render();
        log(`Perangkat ${node.name} diperbarui.`);
    });

    document.getElementById('btnDeleteNode').addEventListener('click', () => {
        if (!editingNodeId) return;
        const target = nodes.find(n => n.id === editingNodeId);
        nodes = nodes.filter(n => n.id !== editingNodeId);
        links = links.filter(l => l.from !== editingNodeId && l.to !== editingNodeId);
        if (selectedNodeId === editingNodeId) selectedNodeId = null;
        closeNodeModal();
        render();
        log(`Perangkat ${target?.name || ''} dihapus.`);
    });

    document.getElementById('btnCloseModal').addEventListener('click', closeNodeModal);
    document.getElementById('btnCancelModal').addEventListener('click', closeNodeModal);
    nodeModal.addEventListener('click', (e) => {
        if (e.target === nodeModal) closeNodeModal();
    });

    btnModeSelect.addEventListener('click', () => setMode('select'));


    document.getElementById('btnPreset').addEventListener('click', () => {
        pushUndo();
        nodes = [];
        links = [];
        notes = [];
        nextId = 1;
        const r1 = addNode('router', 560, 170, { name: 'R1', ip: '192.168.10.1', cidr: 24 });
        const sw1 = addNode('switch', 560, 320, { name: 'SW-1' });
        const pc1 = addNode('pc', 390, 470, { name: 'PC-1', ip: '192.168.10.10', cidr: 24, gw: '192.168.10.1' });
        const pc2 = addNode('pc', 730, 470, { name: 'PC-2', ip: '192.168.10.11', cidr: 24, gw: '192.168.10.1' });
        addLink(r1.id, sw1.id, 'gigabit', 'Gi0/0', 'Gi0/1');
        addLink(sw1.id, pc1.id, 'fastethernet', 'Fa0/1', 'Fa0');
        addLink(sw1.id, pc2.id, 'fastethernet', 'Fa0/2', 'Fa0');
        selectedNodeId = r1.id;
        render();
        log('Sample topology loaded (R1, SW-1, PC-1, PC-2).');
    });

    document.getElementById('btnExport').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify({ nodes, links }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'jaringlab-topologi.json';
        a.click();
        URL.revokeObjectURL(a.href);
        log('Topologi diekspor ke jaringlab-topologi.json.');
    });

    document.getElementById('btnClear').addEventListener('click', () => {
        nodes = [];
        links = [];
        notes = [];
        selectedNodeId = null;
        closeNodeModal();
        render();
        log('Kanvas dibersihkan.');
    });

    document.getElementById('btnClearLog').addEventListener('click', () => {
        logOutput.textContent = '[SIAP] Log dibersihkan.';
    });

    document.getElementById('btnDeleteLinkModal').addEventListener('click', () => {
        if (!editingLinkId) return;
        links = links.filter(l => l.id !== editingLinkId);
        closeLinkModal();
        render();
        log('Kabel dihapus.');
    });

    document.getElementById('btnCloseLinkModal').addEventListener('click', closeLinkModal);
    document.getElementById('btnCancelLinkModal').addEventListener('click', closeLinkModal);
    linkModal.addEventListener('click', (e) => {
        if (e.target === linkModal) closeLinkModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLinkModal();
    });

    document.querySelectorAll('.device-btn').forEach(btn => {
        const badge = btn.querySelector('.badge');
        const t = btn.dataset.type;
        if (badge && SVG_ICONS[t]) {
            badge.innerHTML = `<svg viewBox="0 0 48 48">${SVG_ICONS[t]}</svg>`;
        }
    });

    btnRuntime.addEventListener('click', toggleRuntime);
    btnDiag.addEventListener('click', openDiagModal);
    document.getElementById('btnCloseDiagModal').addEventListener('click', closeDiagModal);
    document.getElementById('btnRescanDiag').addEventListener('click', openDiagModal);
    diagModal.addEventListener('click', (e) => {
        if (e.target === diagModal) closeDiagModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDiagModal();
    });

    btnModeNote?.addEventListener('click', () => setMode('note'));
    btnModeDelete?.addEventListener('click', () => setMode('delete'));
    cableBtns.forEach(btn => {
        btn.addEventListener('click', () => setMode('connect', btn.dataset.cable));
    });

    svg.addEventListener('click', (e) => {
        if (mode !== 'note') return;
        const pt = svgPoint(e);
        const text = prompt('Enter canvas note (e.g. VLAN 10 - Office):');
        if (!text || !text.trim()) return;
        notes.push({
            id: `note${nextId++}`,
            x: Math.max(16, Math.min(1020, pt.x)),
            y: Math.max(20, Math.min(610, pt.y)),
            text: text.trim()
        });
        log(`Added note: "${text.trim()}".`);
        render();
    });

    window.addEventListener('keydown', (e) => {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
        const k = e.key.toLowerCase();
        if (k === 'v') setMode('select');
        else if (k === 'n') setMode('note');
        else if (k === 'd') setMode('delete');
    });

    function hideContextMenu() {
        contextMenu.classList.add('hidden');
        contextMenu.innerHTML = '';
    }

    function showContextMenu(x, y, title, items) {
        contextMenu.innerHTML = '';
        if (title) {
            const head = document.createElement('div');
            head.className = 'ctx-title';
            head.textContent = title;
            contextMenu.appendChild(head);
        }
        items.forEach(item => {
            if (item.sep) {
                const sep = document.createElement('div');
                sep.className = 'ctx-sep';
                contextMenu.appendChild(sep);
                return;
            }
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `ctx-item${item.danger ? ' danger' : ''}`;
            btn.textContent = item.label;
            btn.addEventListener('click', () => {
                hideContextMenu();
                item.action();
            });
            contextMenu.appendChild(btn);
        });
        contextMenu.classList.remove('hidden');
        const rect = contextMenu.getBoundingClientRect();
        const posX = Math.min(x, window.innerWidth - rect.width - 8);
        const posY = Math.min(y, window.innerHeight - rect.height - 8);
        contextMenu.style.left = `${Math.max(8, posX)}px`;
        contextMenu.style.top = `${Math.max(8, posY)}px`;
    }

    function openNodeMenu(x, y, node) {
        const label = node.ip ? `${node.name} (${node.ip})` : node.name;
        showContextMenu(x, y, label, [
            { label: 'Atur IP & Nama', action: () => openNodeModal(node) },
            {
                label: 'Hubungkan Kabel dari sini',
                action: () => {
                    setMode('connect');
                    connectSourceId = node.id;
                    log(`Sumber kabel: ${node.name}. Klik node tujuan.`);
                    render();
                }
            },
            { sep: true },
            ...(canUseDesktop(node) ? [{
                label: 'Open Desktop (Terminal / FTP)',
                action: () => openDesktopModal(node)
            }] : []),
            ...(canUseBrowser(node) ? [{
                label: 'Web Browser',
                action: () => openBrowserModal(node)
            }] : []),
            ...(canUseSpeedtest(node) ? [{
                label: 'Speedtest / Ping dari sini',
                action: () => openSpeedtestModal(node)
            }] : []),
            {
                label: 'Jadikan Asal Ping',
                action: () => {
                    pingFromEl.value = node.id;
                    log(`Asal Ping diatur ke ${node.name}.`);
                }
            },
            {
                label: 'Jadikan Tujuan Ping',
                action: () => {
                    pingToEl.value = node.id;
                    log(`Tujuan Ping diatur ke ${node.name}.`);
                }
            },
            { sep: true },
            {
                label: 'Duplikat Perangkat',
                action: () => {
                    addNode(node.type, Math.min(1060, node.x + 70), Math.min(560, node.y + 50), {
                        name: `${node.name}-copy`,
                        ip: '',
                        cidr: node.cidr,
                        gw: node.gw
                    });
                }
            },
            {
                label: 'Putus Semua Kabel',
                action: () => {
                    const before = links.length;
                    links = links.filter(l => l.from !== node.id && l.to !== node.id);
                    const removed = before - links.length;
                    render();
                    log(removed > 0 ? `${removed} kabel dari ${node.name} diputus.` : `${node.name} tidak memiliki kabel.`);
                }
            },
            { sep: true },
            {
                label: 'Hapus Perangkat',
                danger: true,
                action: () => {
                    nodes = nodes.filter(n => n.id !== node.id);
                    links = links.filter(l => l.from !== node.id && l.to !== node.id);
                    if (selectedNodeId === node.id) selectedNodeId = null;
                    render();
                    log(`Perangkat ${node.name} dihapus.`);
                }
            }
        ]);
    }

    function openLinkMenu(x, y, link, a, b) {
        const items = [
            { label: 'Atur Port / Interface', action: () => openLinkModal(link, a, b) },
            { sep: true },
            ...Object.entries(CABLE_LABELS).map(([key, label]) => ({
                label: `Ubah ke ${label}${link.type === key ? ' ✓' : ''}`,
                action: () => {
                    link.type = key;
                    link.fromPort = nextPortName(a.id, key);
                    link.toPort = nextPortName(b.id, key);
                    render();
                    log(`Kabel ${a.name} <-> ${b.name} diubah ke ${label} (${link.fromPort} <-> ${link.toPort}).`);
                }
            }))
        ];
        items.push({ sep: true });
        items.push({
            label: 'Hapus Kabel',
            danger: true,
            action: () => {
                links = links.filter(l => l.id !== link.id);
                render();
                log(`Kabel ${a.name} <-> ${b.name} dihapus.`);
            }
        });
        showContextMenu(x, y, `Kabel: ${a.name} <-> ${b.name}`, items);
    }

    svg.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const pt = svgPoint(e);
        const px = Math.max(40, Math.min(1080, pt.x));
        const py = Math.max(40, Math.min(580, pt.y));
        const items = Object.entries(LABELS).map(([type, label]) => ({
            label: `Tambah ${label}`,
            action: () => addNode(type, px, py)
        }));
        showContextMenu(e.clientX, e.clientY, 'Tambah Perangkat', items);
    });

    document.addEventListener('click', (e) => {
        if (!contextMenu.contains(e.target)) hideContextMenu();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideContextMenu();
            closeNodeModal();
        }
    });
    window.addEventListener('resize', hideContextMenu);
    document.getElementById('btnAddLanMod')?.addEventListener('click', () => addExpansionModule('HWIC-2FE (+2 LAN)', 2, 'lan'));
    document.getElementById('btnAddSerMod')?.addEventListener('click', () => addExpansionModule('HWIC-2T (+2 Serial)', 2, 'serial'));
    document.getElementById('btnAddSfpMod')?.addEventListener('click', () => addExpansionModule('NIM-1SFP (+1 Fiber)', 1, 'fiber'));

    document.querySelectorAll('input[name="routingMode"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const node = nodes.find(n => n.id === editingNodeId);
            if (!node) return;
            ensureNodeProps(node);
            node.routingMode = radio.value;
            manualRouteBox.classList.toggle('hidden', node.routingMode !== 'manual');
            log(`Routing ${node.name} diubah ke ${radio.value === 'rip' ? 'RIP (Auto)' : 'Manual (Static)'}.`);
        });
    });

    document.getElementById('btnAddRoute')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        ensureNodeProps(node);
        const net = routeNetInput.value.trim();
        const hop = routeHopInput.value.trim();
        if (!net || !hop) {
            log('[ERROR] Isi Target Network/CIDR dan Next-Hop IP terlebih dahulu.');
            return;
        }
        if (net !== '0.0.0.0/0') {
            const parts = net.split('/');
            if (parts.length !== 2 || !calcSubnet(parts[0], Number(parts[1]))) {
                log(`[ERROR] Format network salah (${net}). Contoh: 192.168.20.0/24`);
                return;
            }
        }
        if (ipToInt(hop) === null) {
            log(`[ERROR] Format Next-Hop IP salah (${hop}).`);
            return;
        }
        node.staticRoutes.push({ network: net, nextHop: hop });
        routeNetInput.value = '';
        routeHopInput.value = '';
        renderRouterExtras(node);
        log(`Static route ditambahkan di ${node.name}: ${net} -> ${hop}`);
    });

    const speedtestModal = document.getElementById('speedtestModal');
    const stFromLabel = document.getElementById('stFromLabel');
    const stTargetSelect = document.getElementById('stTargetSelect');
    const stGaugeArc = document.getElementById('stGaugeArc');
    const stSpeedVal = document.getElementById('stSpeedVal');
    const stSpeedUnit = document.getElementById('stSpeedUnit');
    const stPhaseLabel = document.getElementById('stPhaseLabel');
    const stPingVal = document.getElementById('stPingVal');
    const stJitterVal = document.getElementById('stJitterVal');
    const stLossVal = document.getElementById('stLossVal');
    const stDownVal = document.getElementById('stDownVal');
    const stUpVal = document.getElementById('stUpVal');
    const stHopVal = document.getElementById('stHopVal');
    const stStatusMsg = document.getElementById('stStatusMsg');
    const btnStartSpeedtest = document.getElementById('btnStartSpeedtest');

    let stSourceNodeId = null;
    let stRunning = false;
    let stTimer = null;
    const ST_ARC_LEN = 270;

    function setGauge(mbps, color) {
        const clamped = Math.max(0, mbps);
        // Skala logaritmik agar 1.5 Mbps hingga 10 Gbps sama-sama enak dilihat
        const ratio = clamped <= 0 ? 0 : Math.min(1, Math.log10(clamped + 1) / Math.log10(10001));
        stGaugeArc.style.strokeDashoffset = String(ST_ARC_LEN * (1 - ratio));
        stGaugeArc.style.stroke = color || '#047857';
        if (clamped >= 1000) {
            stSpeedVal.textContent = (clamped / 1000).toFixed(2);
            stSpeedUnit.textContent = 'Gbps';
        } else {
            stSpeedVal.textContent = clamped.toFixed(clamped < 10 ? 2 : 1);
            stSpeedUnit.textContent = 'Mbps';
        }
    }

    function resetSpeedtestUI() {
        if (stTimer) { clearInterval(stTimer); stTimer = null; }
        stRunning = false;
        btnStartSpeedtest.disabled = false;
        btnStartSpeedtest.textContent = 'Mulai Tes';
        setGauge(0, '#047857');
        stPhaseLabel.textContent = 'Siap diuji';
        stPingVal.textContent = '- ms';
        stJitterVal.textContent = '- ms';
        stLossVal.textContent = '- %';
        stDownVal.textContent = '-';
        stUpVal.textContent = '-';
        stHopVal.textContent = '-';
        stStatusMsg.className = 'st-status';
        stStatusMsg.textContent = 'Pilih tujuan lalu klik Mulai Tes.';
    }

    function openSpeedtestModal(node) {
        if (!node || !speedtestModal) return;
        stSourceNodeId = node.id;
        stFromLabel.value = node.ip ? `${node.name} (${node.ip})` : node.name;
        const others = nodes.filter(n => n.id !== node.id);
        stTargetSelect.innerHTML = others
            .map(n => `<option value="${n.id}">${n.name}${n.ip ? ` (${n.ip})` : ''}</option>`)
            .join('');
        // Prioritaskan node lain yang punya IP sebagai default target
        const preferred = others.find(n => n.type === 'server' || n.type === 'cloud') || others.find(n => n.ip) || others[0];
        if (preferred) stTargetSelect.value = preferred.id;
        resetSpeedtestUI();
        speedtestModal.classList.remove('hidden');
    }

    function closeSpeedtestModal() {
        if (stTimer) { clearInterval(stTimer); stTimer = null; }
        stRunning = false;
        speedtestModal?.classList.add('hidden');
    }

    function runSpeedtest() {
        if (stRunning) return;
        const a = nodes.find(n => n.id === stSourceNodeId);
        const b = nodes.find(n => n.id === stTargetSelect.value);
        if (!a || !b) {
            stStatusMsg.className = 'st-status err';
            stStatusMsg.textContent = 'Pilih perangkat tujuan yang valid.';
            return;
        }
        resetSpeedtestUI();

        if (a.ip && ipToInt(a.ip) === null) {
            stStatusMsg.className = 'st-status err';
            stStatusMsg.textContent = `Format IP ${a.name} salah (${a.ip}). Perbaiki dulu lewat klik ganda.`;
            return;
        }
        if (b.ip && ipToInt(b.ip) === null) {
            stStatusMsg.className = 'st-status err';
            stStatusMsg.textContent = `Format IP ${b.name} salah (${b.ip}). Perbaiki dulu lewat klik ganda.`;
            return;
        }
        if (a.ip && b.ip && a.ip === b.ip) {
            stStatusMsg.className = 'st-status err';
            stStatusMsg.textContent = `Konflik IP duplikat (${a.ip}) antara ${a.name} dan ${b.name}.`;
            return;
        }

        const path = findPath(a.id, b.id);
        if (!path) {
            stStatusMsg.className = 'st-status err';
            stStatusMsg.textContent = `Tidak ada jalur kabel dari ${a.name} ke ${b.name}.`;
            return;
        }

        const subA = calcSubnet(a.ip, a.cidr);
        const subB = calcSubnet(b.ip, b.cidr);
        let routeMode = 'LAN';
        if (subA && subB && subA.network !== subB.network) {
            const routeCheck = checkRoutingAllowed(path, { ...subB, cidr: b.cidr });
            if (!routeCheck.ok) {
                animatePacket(path, true);
                stStatusMsg.className = 'st-status err';
                stStatusMsg.textContent = `Gagal: ${routeCheck.reason}.`;
                return;
            }
            routeMode = routeCheck.mode;
        }

        const metrics = getPathMetrics(path);
        const hasCloud = path.some(id => nodes.find(n => n.id === id)?.type === 'cloud');
        const linkType = metrics.bottleneckLink?.type || 'lan';

        // Simulasi kondisi beban jaringan / ISP yang berubah tiap tes
        const ispProfiles = [
            { name: 'Optimal / Sepi', factor: 0.90 + Math.random() * 0.08, pingMul: 0.95, jitterBase: 0.4, loss: 0 },
            { name: 'Normal', factor: 0.76 + Math.random() * 0.14, pingMul: 1.15, jitterBase: 1.2, loss: 0 },
            { name: 'Ramai / Padat', factor: 0.52 + Math.random() * 0.20, pingMul: 1.65, jitterBase: 3.5, loss: hasCloud ? (Math.random() > 0.5 ? 1 : 2) : 0 },
            { name: 'Fluktuatif', factor: 0.40 + Math.random() * 0.35, pingMul: 2.10, jitterBase: 6.0, loss: hasCloud ? Math.floor(Math.random() * 4) + 1 : 0 }
        ];
        // Di LAN lokal tanpa ISP/Cloud, dominan Optimal/Normal
        const isp = hasCloud
            ? ispProfiles[Math.floor(Math.random() * ispProfiles.length)]
            : ispProfiles[Math.floor(Math.random() * 2)];

        // Faktor efisiensi fisik tiap jenis kabel
        const cableEff = {
            fiber: 0.96,
            gigabit: 0.93,
            fastethernet: 0.89,
            lan: 0.85,
            coaxial: 0.74,
            wireless: 0.62,
            serial: 0.82
        }[linkType] || 0.85;

        const basePing = metrics.totalLatency * isp.pingMul;
        const maxDown = Math.max(0.2, metrics.minMbps * cableEff * isp.factor);
        // Upload biasanya lebih rendah pada Wi-Fi / Coaxial / jalur ISP
        const upRatio = (linkType === 'coaxial' || hasCloud) ? (0.45 + Math.random() * 0.30) : (0.78 + Math.random() * 0.16);
        const maxUp = Math.max(0.15, maxDown * upRatio);
        const hopsStr = path.map(id => nodes.find(n => n.id === id)?.name).join(' -> ');

        stRunning = true;
        btnStartSpeedtest.disabled = true;
        btnStartSpeedtest.textContent = 'Menguji...';
        stHopVal.textContent = String(metrics.hops);
        stLossVal.textContent = `${isp.loss} %`;
        stStatusMsg.className = 'st-status';
        stStatusMsg.textContent = `Jalur: ${hopsStr} (${routeMode})`;
        animatePacket(path, false);

        let tick = 0;
        stTimer = setInterval(() => {
            tick++;
            if (tick <= 6) {
                // Fase Ping & Jitter
                stPhaseLabel.textContent = 'Menguji Ping...';
                const sample = basePing + Math.random() * 1.4;
                stPingVal.textContent = `${sample.toFixed(1)} ms`;
                stJitterVal.textContent = `${(isp.jitterBase * (0.6 + Math.random() * 0.8)).toFixed(1)} ms`;
            } else if (tick <= 22) {
                // Fase Download
                stPhaseLabel.textContent = 'Menguji Download...';
                const p = (tick - 6) / 16;
                const val = maxDown * (0.35 + 0.65 * Math.sin(p * Math.PI * 0.5)) * (0.94 + Math.random() * 0.08);
                setGauge(val, '#047857');
                stDownVal.textContent = formatSpeed(val);
            } else if (tick <= 38) {
                // Fase Upload
                stPhaseLabel.textContent = 'Menguji Upload...';
                const p = (tick - 22) / 16;
                const val = maxUp * (0.35 + 0.65 * Math.sin(p * Math.PI * 0.5)) * (0.94 + Math.random() * 0.08);
                setGauge(val, '#2563eb');
                stUpVal.textContent = formatSpeed(val);
            } else {
                clearInterval(stTimer);
                stTimer = null;
                stRunning = false;
                btnStartSpeedtest.disabled = false;
                btnStartSpeedtest.textContent = 'Tes Ulang';
                stPhaseLabel.textContent = 'Selesai';
                stDownVal.textContent = formatSpeed(maxDown);
                stUpVal.textContent = formatSpeed(maxUp);
                setGauge(maxDown, '#047857');
                stStatusMsg.className = 'st-status ok';
                stStatusMsg.textContent = `Selesai [${routeMode}] • ${CABLE_LABELS[linkType] || linkType} • Jaringan: ${isp.name}`;
                log(`SPEEDTEST ${a.name} -> ${b.name} [${routeMode}]: Down=${formatSpeed(maxDown)} Up=${formatSpeed(maxUp)} Ping=${stPingVal.textContent} Jitter=${stJitterVal.textContent}`);
            }
        }, 70);
    }

    document.getElementById('btnOpenSpeedtestFromNode')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        closeNodeModal();
        openSpeedtestModal(node);
    });
    document.getElementById('btnCloseSpeedtest')?.addEventListener('click', closeSpeedtestModal);
    btnStartSpeedtest?.addEventListener('click', runSpeedtest);
    speedtestModal?.addEventListener('click', (e) => {
        if (e.target === speedtestModal) closeSpeedtestModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSpeedtestModal();
    });

    const nodeDnsInput = document.getElementById('nodeDns');
    const serverDnsSection = document.getElementById('serverDnsSection');
    const dnsDomainInput = document.getElementById('dnsDomainInput');
    const dnsIpInput = document.getElementById('dnsIpInput');
    const dnsRecordList = document.getElementById('dnsRecordList');
    const httpTitleInput = document.getElementById('httpTitleInput');
    const httpBodyInput = document.getElementById('httpBodyInput');

    const browserModal = document.getElementById('browserModal');
    const browserModalTitle = document.getElementById('browserModalTitle');
    const browserForm = document.getElementById('browserForm');
    const browserUrlInput = document.getElementById('browserUrlInput');
    const browserStatus = document.getElementById('browserStatus');
    const browserViewport = document.getElementById('browserViewport');
    let browserSourceNodeId = null;

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderServerDnsExtras(node) {
        if (!node) return;
        ensureNodeProps(node);
        if (nodeDnsInput) nodeDnsInput.value = node.dns || '';
        const _vlanIn = document.getElementById('nodeVlan');
        if (_vlanIn) _vlanIn.value = node.vlan || 1;
        if (!serverDnsSection) return;
        const isServer = node.type === 'server';
        serverDnsSection.classList.toggle('hidden', !isServer);
        if (!isServer) return;

        if (httpTitleInput) httpTitleInput.value = node.httpTitle || '';
        if (httpBodyInput) httpBodyInput.value = node.httpBody || '';

        dnsRecordList.innerHTML = '';
        if (node.dnsRecords.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:10.5px;color:var(--muted);';
            empty.textContent = 'Belum ada DNS record.';
            dnsRecordList.appendChild(empty);
        } else {
            node.dnsRecords.forEach((rec, idx) => {
                const row = document.createElement('div');
                row.className = 'route-item';
                row.innerHTML = `<span>${escapeHtml(rec.domain)} &rarr; ${escapeHtml(rec.ip)}</span><button type="button" title="Hapus record">&times;</button>`;
                row.querySelector('button').addEventListener('click', () => {
                    node.dnsRecords.splice(idx, 1);
                    renderServerDnsExtras(node);
                    log(`DNS record ${rec.domain} dihapus dari ${node.name}.`);
                });
                dnsRecordList.appendChild(row);
            });
        }
        renderFtpServerFiles(node);
    }

    function openBrowserModal(node) {
        if (!node || !browserModal) return;
        ensureNodeProps(node);
        browserSourceNodeId = node.id;
        browserModalTitle.textContent = `Web Browser — ${node.name}${node.ip ? ' (' + node.ip + ')' : ''}`;
        browserStatus.className = 'browser-status';
        browserStatus.textContent = node.dns
            ? `DNS Server: ${node.dns} | Siap browsing.`
            : 'DNS Server kosong — domain tidak bisa di-resolve (pakai IP langsung).';
        browserViewport.innerHTML = '<div class="bv-empty">Masukkan URL (mis. <code>lab.local</code>) atau IP tujuan lalu tekan <b>Go</b>.</div>';
        browserModal.classList.remove('hidden');
        setTimeout(() => { browserUrlInput?.focus(); browserUrlInput?.select(); }, 30);
    }

    function closeBrowserModal() {
        browserModal?.classList.add('hidden');
    }


    function checkVlanMismatch(src, dst, path) {
        if (!src || !dst) return null;
        const vA = Number(src.vlan) || 1;
        const vB = Number(dst.vlan) || 1;
        if (vA === vB) return null;
        const hasRouter = (path || []).some(id => ['router', 'firewall'].includes(nodes.find(n => n.id === id)?.type));
        if (!hasRouter) {
            return `Beda VLAN (VLAN ${vA} vs VLAN ${vB}) tanpa Router (Inter-VLAN)`;
        }
        return null;
    }

    function evaluatePingOutcome(src, dst, path) {
        const subA = calcSubnet(src.ip, src.cidr);
        const subB = calcSubnet(dst.ip, dst.cidr);
        if (!path) {
            return { status: 'rto', msg: `Request timed out (tidak ada jalur kabel ke ${dst.ip || dst.name})` };
        }
        const vlanErr = checkVlanMismatch(src, dst, path);
        if (vlanErr) {
            return { status: 'rto', msg: `Request timed out (${vlanErr})` };
        }
        if (subA && subB && subA.network !== subB.network) {
            if (!src.gw) {
                return { status: 'unreachable', msg: `Destination host unreachable (Default Gateway ${src.name} belum diset)` };
            }
            const rc = checkRoutingAllowed(path, { ...subB, cidr: dst.cidr });
            if (!rc.ok) {
                return { status: 'unreachable', msg: `Destination host unreachable (${rc.reason})` };
            }
        }
        const metrics = getPathMetrics(path);
        const slowTypes = ['serial', 'coaxial', 'wireless'];
        const hasSlow = metrics.bottleneckLink && slowTypes.includes(metrics.bottleneckLink.type);
        const highHop = metrics.hops >= 4;
        const rtt = metrics.totalLatency + (hasSlow ? 45 + Math.random() * 140 : 0) + (highHop ? 25 + Math.random() * 40 : Math.random() * 2.5);
        const slow = rtt >= 40 || metrics.minMbps <= 10;
        // Simulasi packet loss kecil di jalur sangat lambat
        if (hasSlow && Math.random() < 0.15) {
            return { status: 'rto', msg: `Request timed out (packet drop pada jalur ${metrics.bottleneckLink.type})` };
        }
        return { status: slow ? 'slow' : 'ok', rtt, metrics, slow };
    }

    function canReachNode(src, dst) {
        if (!src || !dst) return { ok: false, reason: 'Perangkat tidak ditemukan.' };
        if (src.ip && ipToInt(src.ip) === null) return { ok: false, reason: `Format IP ${src.name} salah (${src.ip}).` };
        if (dst.ip && ipToInt(dst.ip) === null) return { ok: false, reason: `Format IP ${dst.name} salah (${dst.ip}).` };
        if (src.id === dst.id) return { ok: true, path: [src.id], mode: 'LOCAL' };
        if (src.ip && dst.ip && src.ip === dst.ip) return { ok: false, reason: `Konflik IP duplikat (${src.ip}).` };
        const path = findPath(src.id, dst.id);
        if (!path) return { ok: false, reason: `Tidak ada jalur kabel ke ${dst.name} (${dst.ip || '-'}).` };
        const subA = calcSubnet(src.ip, src.cidr);
        const subB = calcSubnet(dst.ip, dst.cidr);
        if (subA && subB && subA.network !== subB.network) {
            const rc = checkRoutingAllowed(path, { ...subB, cidr: dst.cidr });
            if (!rc.ok) return { ok: false, reason: rc.reason, path };
            return { ok: true, path, mode: rc.mode };
        }
        return { ok: true, path, mode: 'LAN' };
    }

    function navigateBrowser(rawUrl) {
        const src = nodes.find(n => n.id === browserSourceNodeId);
        if (!src) return;
        ensureNodeProps(src);

        const cleaned = (rawUrl || '').trim().replace(/^https?:\/\//i, '').split('/')[0].toLowerCase();
        if (!cleaned) {
            browserStatus.className = 'browser-status err';
            browserStatus.textContent = 'URL tidak boleh kosong.';
            return;
        }

        let targetIp = cleaned;
        let dnsInfo = 'Direct IP';

        if (ipToInt(cleaned) === null) {
            // Lakukan DNS Lookup (STRICT: wajib isi IP DNS Server)
            if (!src.dns) {
                browserStatus.className = 'browser-status err';
                browserStatus.textContent = 'Host Name Unresolved: DNS Server belum diset pada perangkat ini.';
                browserViewport.innerHTML = `<div class="bv-error"><h3>Host Name Unresolved</h3><p>Kolom <b>DNS Server</b> di <b>${escapeHtml(src.name)}</b> masih kosong. Isi IP DNS Server terlebih dahulu, atau akses langsung menggunakan IP.</p></div>`;
                log(`[ERROR] Browser ${src.name}: gagal resolve ${cleaned} (DNS Server kosong).`);
                return;
            }
            const dnsServer = nodes.find(n => n.ip === src.dns) || null;
            if (!dnsServer) {
                browserStatus.className = 'browser-status err';
                browserStatus.textContent = `DNS Server ${src.dns} tidak ditemukan di topologi.`;
                browserViewport.innerHTML = `<div class="bv-error"><h3>Host Name Unresolved</h3><p>Server DNS dengan IP <code>${escapeHtml(src.dns)}</code> tidak ada.</p></div>`;
                log(`[ERROR] Browser ${src.name}: DNS ${src.dns} tidak ditemukan.`);
                return;
            }

            if (!dnsServer) {
                browserStatus.className = 'browser-status err';
                browserStatus.textContent = 'Host Name Unresolved: tidak ada DNS Server yang aktif/terjangkau.';
                browserViewport.innerHTML = `<div class="bv-error"><h3>Host Name Unresolved</h3><p>Tidak dapat me-resolve <code>${escapeHtml(cleaned)}</code>. Tambahkan DNS Record di Server lalu isi IP DNS di perangkat ini.</p></div>`;
                log(`[ERROR] Browser ${src.name}: gagal resolve ${cleaned} (tidak ada DNS Server).`);
                return;
            }

            const dnsReach = canReachNode(src, dnsServer);
            if (!dnsReach.ok) {
                if (dnsReach.path) animatePacket(dnsReach.path, true);
                browserStatus.className = 'browser-status err';
                browserStatus.textContent = `Gagal menghubungi DNS ${dnsServer.name}: ${dnsReach.reason}`;
                browserViewport.innerHTML = `<div class="bv-error"><h3>DNS Server Unreachable</h3><p>${escapeHtml(dnsReach.reason)}</p></div>`;
                log(`[ERROR] Browser ${src.name}: DNS ${dnsServer.name} gagal (${dnsReach.reason}).`);
                return;
            }

            ensureNodeProps(dnsServer);
            const record = dnsServer.dnsRecords.find(r => r.domain.toLowerCase() === cleaned);
            if (!record) {
                browserStatus.className = 'browser-status err';
                browserStatus.textContent = `DNS ${dnsServer.name} (${dnsServer.ip}): record "${cleaned}" tidak ditemukan.`;
                browserViewport.innerHTML = `<div class="bv-error"><h3>404 Domain Not Found</h3><p>Domain <code>${escapeHtml(cleaned)}</code> belum terdaftar di DNS Server <b>${escapeHtml(dnsServer.name)}</b>.</p></div>`;
                log(`[ERROR] DNS ${dnsServer.name}: ${cleaned} tidak ditemukan.`);
                return;
            }
            targetIp = record.ip;
            dnsInfo = `DNS ${dnsServer.name}: ${cleaned} -> ${targetIp}`;
        }

        const targetNode = nodes.find(n => n.ip === targetIp);
        if (!targetNode) {
            browserStatus.className = 'browser-status err';
            browserStatus.textContent = `${dnsInfo} | Host ${targetIp} tidak ditemukan.`;
            browserViewport.innerHTML = `<div class="bv-error"><h3>Server Not Found</h3><p>Tidak ada perangkat dengan IP <code>${escapeHtml(targetIp)}</code>.</p></div>`;
            return;
        }

        const reach = canReachNode(src, targetNode);
        if (!reach.ok) {
            if (reach.path) animatePacket(reach.path, true);
            browserStatus.className = 'browser-status err';
            browserStatus.textContent = `${dnsInfo} | Gagal: ${reach.reason}`;
            browserViewport.innerHTML = `<div class="bv-error"><h3>Request Timeout</h3><p>${escapeHtml(reach.reason)}</p></div>`;
            log(`[ERROR] Browser ${src.name} -> ${cleaned}: ${reach.reason}`);
            return;
        }

        if (reach.path && reach.path.length > 1) animatePacket(reach.path, false);
        ensureNodeProps(targetNode);
        const title = targetNode.httpTitle || `Welcome to ${targetNode.name}`;
        const body = targetNode.httpBody || `Koneksi HTTP berhasil dari ${src.name} ke ${targetNode.name} (${targetIp}).`;

        browserStatus.className = 'browser-status ok';
        browserStatus.textContent = `200 OK | ${dnsInfo} [${reach.mode}]`;
        browserViewport.innerHTML =
            `<div class="bv-page">` +
            `<h2>${escapeHtml(title)}</h2>` +
            `<p>${escapeHtml(body)}</p>` +
            `<div class="bv-meta">Host: ${escapeHtml(targetNode.name)} (${escapeHtml(targetIp)}) | Mode: ${escapeHtml(reach.mode)} | Via: ${escapeHtml(cleaned)}</div>` +
            `</div>`;
        log(`HTTP 200 OK: ${src.name} -> ${cleaned} (${targetIp}) [${reach.mode}]`);
    }

    document.getElementById('btnAddDns')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        ensureNodeProps(node);
        const domain = (dnsDomainInput?.value || '').trim().toLowerCase();
        const ip = (dnsIpInput?.value || '').trim();
        if (!domain || !ip) {
            log('[ERROR] Isi nama domain dan IP tujuan untuk DNS record.');
            return;
        }
        if (ipToInt(ip) === null) {
            log(`[ERROR] Format IP DNS record salah (${ip}).`);
            return;
        }
        const existing = node.dnsRecords.find(r => r.domain.toLowerCase() === domain);
        if (existing) existing.ip = ip;
        else node.dnsRecords.push({ domain, ip });
        dnsDomainInput.value = '';
        dnsIpInput.value = '';
        renderServerDnsExtras(node);
        log(`DNS record ditambahkan di ${node.name}: ${domain} -> ${ip}`);
    });

    document.getElementById('btnOpenBrowserFromNode')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        closeNodeModal();
        openBrowserModal(node);
    });
    document.getElementById('btnCloseBrowser')?.addEventListener('click', closeBrowserModal);
    browserForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        navigateBrowser(browserUrlInput?.value || '');
    });
    browserModal?.addEventListener('click', (e) => {
        if (e.target === browserModal) closeBrowserModal();
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeBrowserModal();
    });

    const desktopModal = document.getElementById('desktopModal');
    const desktopCard = document.getElementById('desktopCard');
    const desktopTitle = document.getElementById('desktopTitle');
    const desktopOsSelect = document.getElementById('desktopOsSelect');
    const termOutput = document.getElementById('termOutput');
    const termForm = document.getElementById('termForm');
    const termPrompt = document.getElementById('termPrompt');
    const termInput = document.getElementById('termInput');
    const fmLocalList = document.getElementById('fmLocalList');
    const fmLocalNewName = document.getElementById('fmLocalNewName');
    const fmFtpHost = document.getElementById('fmFtpHost');
    const fmFtpStatus = document.getElementById('fmFtpStatus');
    const fmFtpList = document.getElementById('fmFtpList');
    const ftpServerFileList = document.getElementById('ftpServerFileList');
    const ftpNewFileName = document.getElementById('ftpNewFileName');
    const ftpNewFileContent = document.getElementById('ftpNewFileContent');

    let desktopNodeId = null;
    let activeFtpServerId = null;

    function renderFtpServerFiles(node) {
        if (!ftpServerFileList || !node || node.type !== 'server') return;
        ensureNodeProps(node);
        ftpServerFileList.innerHTML = '';
        if (node.files.length === 0) {
            const empty = document.createElement('div');
            empty.style.cssText = 'font-size:10.5px;color:var(--muted);';
            empty.textContent = 'Belum ada file FTP.';
            ftpServerFileList.appendChild(empty);
            return;
        }
        node.files.forEach((f, idx) => {
            const row = document.createElement('div');
            row.className = 'route-item';
            row.innerHTML = `<span>${escapeHtml(f.name)}</span><button type="button" title="Hapus file">&times;</button>`;
            row.querySelector('button').addEventListener('click', () => {
                node.files.splice(idx, 1);
                renderFtpServerFiles(node);
                log(`FTP file ${f.name} dihapus dari ${node.name}.`);
            });
            ftpServerFileList.appendChild(row);
        });
    }

    function applyDesktopOs(node) {
        if (!node) return;
        ensureNodeProps(node);
        const os = node.os === 'windows' ? 'windows' : 'linux';
        desktopCard.classList.toggle('os-linux', os === 'linux');
        desktopCard.classList.toggle('os-windows', os === 'windows');
        desktopOsSelect.value = os;
        const safeName = (node.name || 'pc').toLowerCase().replace(/[^a-z0-9_-]/g, '');
        termPrompt.textContent = os === 'windows' ? 'C:\\>' : `user@${safeName}:~$`;
    }

    function termPrint(text) {
        if (!termOutput) return;
        termOutput.textContent += text + '\n';
        termOutput.scrollTop = termOutput.scrollHeight;
    }

    function resolveTargetByHost(src, host) {
        const cleaned = (host || '').trim().replace(/^https?:\/\//i, '').split('/')[0].toLowerCase();
        if (!cleaned) return { ok: false, reason: 'Host tidak boleh kosong.' };
        if (ipToInt(cleaned) !== null) {
            const node = nodes.find(n => n.ip === cleaned);
            if (!node) return { ok: false, reason: `Host ${cleaned} tidak ditemukan.` };
            return { ok: true, node, ip: cleaned, info: `Direct IP ${cleaned}` };
        }
        if (!src.dns) {
            return { ok: false, reason: `Host Name Unresolved: DNS Server di ${src.name} kosong.` };
        }
        const dnsSrv = nodes.find(n => n.ip === src.dns);
        if (!dnsSrv) return { ok: false, reason: `DNS Server ${src.dns} tidak ditemukan.` };
        const dReach = canReachNode(src, dnsSrv);
        if (!dReach.ok) return { ok: false, reason: `DNS unreachable: ${dReach.reason}` };
        ensureNodeProps(dnsSrv);
        const rec = dnsSrv.dnsRecords.find(r => r.domain.toLowerCase() === cleaned);
        if (!rec) return { ok: false, reason: `Domain ${cleaned} tidak ada di DNS ${dnsSrv.name}.` };
        const node = nodes.find(n => n.ip === rec.ip);
        if (!node) return { ok: false, reason: `IP hasil DNS (${rec.ip}) tidak ditemukan.` };
        return { ok: true, node, ip: rec.ip, info: `${cleaned} -> ${rec.ip}` };
    }

    function renderDesktopFiles() {
        const node = nodes.find(n => n.id === desktopNodeId);
        if (!node || !fmLocalList) return;
        ensureNodeProps(node);
        fmLocalList.innerHTML = '';
        if (node.files.length === 0) {
            fmLocalList.innerHTML = '<div style="font-size:10.5px;color:var(--muted);">Folder kosong.</div>';
        } else {
            node.files.forEach((f, idx) => {
                const row = document.createElement('div');
                row.className = 'fm-item';
                const actions = document.createElement('div');
                actions.className = 'fm-actions';
                if (activeFtpServerId) {
                    const upBtn = document.createElement('button');
                    upBtn.type = 'button';
                    upBtn.className = 'fm-mini-btn';
                    upBtn.textContent = 'Upload';
                    upBtn.addEventListener('click', () => ftpUploadFile(f));
                    actions.appendChild(upBtn);
                }
                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'fm-mini-btn danger';
                delBtn.textContent = 'x';
                delBtn.addEventListener('click', () => {
                    node.files.splice(idx, 1);
                    renderDesktopFiles();
                });
                actions.appendChild(delBtn);
                row.innerHTML = `<span>${escapeHtml(f.name)}</span>`;
                row.appendChild(actions);
                fmLocalList.appendChild(row);
            });
        }

        fmFtpList.innerHTML = '';
        if (!activeFtpServerId) return;
        const srv = nodes.find(n => n.id === activeFtpServerId);
        if (!srv) return;
        ensureNodeProps(srv);
        if (srv.files.length === 0) {
            fmFtpList.innerHTML = '<div style="font-size:10.5px;color:var(--muted);">Server FTP kosong.</div>';
            return;
        }
        srv.files.forEach(f => {
            const row = document.createElement('div');
            row.className = 'fm-item';
            const dlBtn = document.createElement('button');
            dlBtn.type = 'button';
            dlBtn.className = 'fm-mini-btn';
            dlBtn.textContent = 'Get';
            dlBtn.addEventListener('click', () => ftpDownloadFile(f));
            row.innerHTML = `<span>${escapeHtml(f.name)}</span>`;
            row.appendChild(dlBtn);
            fmFtpList.appendChild(row);
        });
    }

    function connectFtpFromDesktop(host) {
        const src = nodes.find(n => n.id === desktopNodeId);
        if (!src) return { ok: false, reason: 'Perangkat tidak ditemukan.' };
        const res = resolveTargetByHost(src, host);
        if (!res.ok) {
            activeFtpServerId = null;
            fmFtpStatus.className = 'fm-status err';
            fmFtpStatus.textContent = res.reason;
            renderDesktopFiles();
            return res;
        }
        if (res.node.type !== 'server') {
            activeFtpServerId = null;
            const reason = `${res.node.name} bukan Server FTP.`;
            fmFtpStatus.className = 'fm-status err';
            fmFtpStatus.textContent = reason;
            renderDesktopFiles();
            return { ok: false, reason };
        }
        const reach = canReachNode(src, res.node);
        if (!reach.ok) {
            activeFtpServerId = null;
            if (reach.path) animatePacket(reach.path, true);
            fmFtpStatus.className = 'fm-status err';
            fmFtpStatus.textContent = reach.reason;
            renderDesktopFiles();
            return reach;
        }
        if (reach.path && reach.path.length > 1) animatePacket(reach.path, false);
        activeFtpServerId = res.node.id;
        fmFtpStatus.className = 'fm-status ok';
        fmFtpStatus.textContent = `220 Connected to FTP ${res.node.name} (${res.ip}) [${reach.mode}]`;
        log(`FTP 220: ${src.name} terhubung ke ${res.node.name} (${res.ip}).`);
        renderDesktopFiles();
        return { ok: true, server: res.node };
    }

    function ftpDownloadFile(fileObj) {
        const src = nodes.find(n => n.id === desktopNodeId);
        const srv = nodes.find(n => n.id === activeFtpServerId);
        if (!src || !srv) return;
        ensureNodeProps(src);
        const existing = src.files.find(x => x.name === fileObj.name);
        if (existing) existing.content = fileObj.content;
        else src.files.push({ name: fileObj.name, content: fileObj.content });
        fmFtpStatus.className = 'fm-status ok';
        fmFtpStatus.textContent = `226 Downloaded "${fileObj.name}" from ${srv.name}.`;
        renderDesktopFiles();
    }

    function ftpUploadFile(fileObj) {
        const src = nodes.find(n => n.id === desktopNodeId);
        const srv = nodes.find(n => n.id === activeFtpServerId);
        if (!src || !srv) return;
        ensureNodeProps(srv);
        const existing = srv.files.find(x => x.name === fileObj.name);
        if (existing) existing.content = fileObj.content;
        else srv.files.push({ name: fileObj.name, content: fileObj.content });
        fmFtpStatus.className = 'fm-status ok';
        fmFtpStatus.textContent = `226 Uploaded "${fileObj.name}" to ${srv.name}.`;
        renderDesktopFiles();
    }

    function execTerminalCommand(raw) {
        const src = nodes.find(n => n.id === desktopNodeId);
        if (!src) return;
        ensureNodeProps(src);
        const cmdLine = (raw || '').trim();
        termPrint(`${termPrompt.textContent} ${cmdLine}`);
        if (!cmdLine) return;

        const parts = cmdLine.split(/\s+/);
        const cmd = parts[0].toLowerCase();

        if (cmd === 'clear' || cmd === 'cls') {
            termOutput.textContent = '';
            return;
        }
        if (cmd === 'help') {
            termPrint(
                'Commands: help, ' + (src.os === 'windows' ? 'ipconfig' : 'ifconfig') +
                ', ping <ip|domain>, ' + (src.os === 'windows' ? 'tracert' : 'traceroute') +
                ' <ip|domain>, curl <url>, ls/dir, ftp <host> ls|get|put [file], clear'
            );
            return;
        }
        if (cmd === 'ipconfig' || cmd === 'ifconfig') {
            const sub = calcSubnet(src.ip, src.cidr);
            termPrint(
                `Host    : ${src.name}\n` +
                `IP Addr : ${src.ip || '(not set)'}/${src.cidr || 24}\n` +
                `Mask    : ${sub ? sub.mask : '-'}\n` +
                `Gateway : ${src.gw || '(not set)'}\n` +
                `DNS     : ${src.dns || '(not set)'}`
            );
            return;
        }
        if (cmd === 'ls' || cmd === 'dir') {
            termPrint(src.files.length ? src.files.map(f => f.name).join('  ') : '(empty)');
            return;
        }
        if (cmd === 'ping') {
            const res = resolveTargetByHost(src, parts[1]);
            if (!res.ok) { termPrint(`Ping request could not find host ${parts[1] || ''}: ${res.reason}`); return; }
            const path = findPath(src.id, res.node.id);
            const out = evaluatePingOutcome(src, res.node, path);
            if (out.status === 'rto' || out.status === 'unreachable') {
                if (path) animatePacket(path, true);
                termPrint(out.msg);
                log(`[ERROR] PING ${src.name} -> ${res.node.name}: ${out.msg}`);
                return;
            }
            if (path && path.length > 1) animatePacket(path, false);
            const label = out.slow ? ' [LAMBAT / high latency]' : '';
            termPrint(`Reply from ${res.ip}: bytes=32 time=${out.rtt.toFixed(1)}ms hops=${out.metrics.hops} speed=${formatSpeed(out.metrics.minMbps)}${label}`);
            log(`PING ${src.name} -> ${res.node.name}: ${out.rtt.toFixed(1)}ms${label}`);
            return;
        }
        if (cmd === 'traceroute' || cmd === 'tracert') {
            const res = resolveTargetByHost(src, parts[1]);
            if (!res.ok) { termPrint(`Trace error: ${res.reason}`); return; }
            const reach = canReachNode(src, res.node);
            if (!reach.ok) { termPrint(`Trace failed: ${reach.reason}`); return; }
            reach.path.forEach((id, i) => {
                const n = nodes.find(x => x.id === id);
                termPrint(` ${i + 1}  ${n ? n.name : id} (${n && n.ip ? n.ip : 'L2'})`);
            });
            return;
        }
        if (cmd === 'curl') {
            const res = resolveTargetByHost(src, parts[1]);
            if (!res.ok) { termPrint(`curl: ${res.reason}`); return; }
            const reach = canReachNode(src, res.node);
            if (!reach.ok) { termPrint(`curl: ${reach.reason}`); return; }
            ensureNodeProps(res.node);
            termPrint(`HTTP/1.1 200 OK [${reach.mode}]\n${res.node.httpTitle || res.node.name}: ${res.node.httpBody || 'OK'}`);
            return;
        }
        if (cmd === 'ftp') {
            const host = parts[1];
            const action = (parts[2] || 'ls').toLowerCase();
            const fName = parts[3];
            const conn = connectFtpFromDesktop(host);
            if (!conn.ok) { termPrint(`ftp: ${conn.reason}`); return; }
            const srv = conn.server;
            ensureNodeProps(srv);
            if (action === 'ls' || action === 'dir') {
                termPrint(`220 ${srv.name} FTP ready\n` + (srv.files.length ? srv.files.map(f => f.name).join('  ') : '(empty)'));
            } else if (action === 'get' && fName) {
                const f = srv.files.find(x => x.name === fName);
                if (!f) termPrint(`550 File "${fName}" not found on ${srv.name}.`);
                else { ftpDownloadFile(f); termPrint(`226 Transfer complete: ${f.name} downloaded.`); }
            } else if (action === 'put' && fName) {
                const f = src.files.find(x => x.name === fName);
                if (!f) termPrint(`Local file "${fName}" not found.`);
                else { ftpUploadFile(f); termPrint(`226 Transfer complete: ${f.name} uploaded.`); }
            } else {
                termPrint('Usage: ftp <host> ls | get <file> | put <file>');
            }
            return;
        }
        termPrint(`Unknown command: ${cmd}. Type "help".`);
    }

    function openDesktopModal(node) {
        if (!node || !desktopModal) return;
        ensureNodeProps(node);
        desktopNodeId = node.id;
        activeFtpServerId = null;
        desktopTitle.textContent = `Desktop — ${node.name}${node.ip ? ' (' + node.ip + ')' : ''}`;
        applyDesktopOs(node);
        termOutput.textContent = '';
        termPrint(`${node.os === 'windows' ? 'Microsoft Windows Shell' : 'Ubuntu 24.04 LTS Terminal'} — ${node.name}`);
        termPrint('Type "help" for available commands.');
        fmFtpStatus.className = 'fm-status';
        fmFtpStatus.textContent = 'Belum terhubung ke server FTP.';
        renderDesktopFiles();
        desktopModal.classList.remove('hidden');
        setTimeout(() => termInput?.focus(), 30);
    }

    function closeDesktopModal() {
        desktopModal?.classList.add('hidden');
    }

    document.getElementById('btnAddFtpServerFile')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node || node.type !== 'server') return;
        ensureNodeProps(node);
        const name = (ftpNewFileName?.value || '').trim();
        if (!name) return;
        const content = (ftpNewFileContent?.value || '').trim() || `Data ${name}`;
        const existing = node.files.find(f => f.name === name);
        if (existing) existing.content = content;
        else node.files.push({ name, content });
        ftpNewFileName.value = '';
        ftpNewFileContent.value = '';
        renderFtpServerFiles(node);
        log(`FTP file ${name} ditambahkan ke ${node.name}.`);
    });

    document.getElementById('btnOpenDesktopFromNode')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (!node) return;
        closeNodeModal();
        openDesktopModal(node);
    });
    document.getElementById('btnCloseDesktop')?.addEventListener('click', closeDesktopModal);
    desktopModal?.addEventListener('click', (e) => {
        if (e.target === desktopModal) closeDesktopModal();
    });
    desktopOsSelect?.addEventListener('change', () => {
        const node = nodes.find(n => n.id === desktopNodeId);
        if (!node) return;
        node.os = desktopOsSelect.value;
        applyDesktopOs(node);
        termOutput.textContent = '';
        termPrint(node.os === 'windows'
            ? `Microsoft Windows [Version 10.0.22631] — ${node.name}`
            : `Ubuntu 24.04.1 LTS — ${node.name}`);
        termPrint(node.os === 'windows'
            ? 'Type "help" (ipconfig, dir, tracert, ping, ftp).'
            : 'Type "help" (ifconfig, ls, traceroute, ping, ftp).');
        log(`OS ${node.name} diubah ke ${node.os === 'windows' ? 'Windows' : 'Ubuntu Linux'}.`);
    });
    document.querySelectorAll('.dt-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.dt-tab').forEach(b => b.classList.toggle('active', b === btn));
            const t = btn.dataset.tab;
            document.getElementById('dtPaneTerminal')?.classList.toggle('hidden', t !== 'terminal');
            document.getElementById('dtPaneFiles')?.classList.toggle('hidden', t !== 'files');
            document.getElementById('dtPaneApps')?.classList.toggle('hidden', t !== 'apps');
            if (t === 'files') renderDesktopFiles();
            if (t === 'terminal') setTimeout(() => termInput?.focus(), 20);
        });
    });
    termForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        execTerminalCommand(termInput.value);
        termInput.value = '';
    });
    document.getElementById('btnFmCreateLocal')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === desktopNodeId);
        if (!node) return;
        ensureNodeProps(node);
        const name = (fmLocalNewName?.value || '').trim();
        if (!name) return;
        if (!node.files.some(f => f.name === name)) {
            node.files.push({ name, content: `File lokal ${name}` });
        }
        fmLocalNewName.value = '';
        renderDesktopFiles();
    });
    document.getElementById('btnFmFtpConnect')?.addEventListener('click', () => {
        connectFtpFromDesktop(fmFtpHost?.value || '');
    });
    document.getElementById('btnDtOpenBrowser')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === desktopNodeId);
        if (!node) return;
        closeDesktopModal();
        openBrowserModal(node);
    });
    document.getElementById('btnDtOpenSpeedtest')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === desktopNodeId);
        if (!node) return;
        closeDesktopModal();
        openSpeedtestModal(node);
    });
    document.getElementById('btnDtOpenIpConfig')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === desktopNodeId);
        if (!node) return;
        closeDesktopModal();
        openNodeModal(node);
    });
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDesktopModal();
    });

    // --- Auto-Save, Export/Import JSON, Undo & DHCP ---
    const JARINGLAB_STORAGE_KEY = 'jaringlab_topology_v1';
    const undoStack = [];
    const MAX_UNDO = 25;

    function snapshotState() {
        return JSON.stringify({ nodes, links, notes, nextId });
    }

    function pushUndo() {
        try {
            undoStack.push(snapshotState());
            if (undoStack.length > MAX_UNDO) undoStack.shift();
        } catch (err) { /* ignore */ }
    }

    function saveToLocal() {
        try {
            localStorage.setItem(JARINGLAB_STORAGE_KEY, snapshotState());
        } catch (err) { /* quota ignore */ }
    }

    function applyStateJson(raw) {
        const data = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (!data || !Array.isArray(data.nodes) || !Array.isArray(data.links)) {
            throw new Error('Format file topologi tidak valid.');
        }
        nodes = data.nodes;
        links = data.links;
        notes = Array.isArray(data.notes) ? data.notes : [];
        nextId = Number(data.nextId) || (nodes.length + 1);
        nodes.forEach(n => ensureNodeProps(n));
        selectedNodeId = nodes[0]?.id || null;
        render();
    }

    function performUndo() {
        if (undoStack.length === 0) {
            log('Tidak ada perubahan untuk di-undo.');
            return;
        }
        try {
            applyStateJson(undoStack.pop());
            saveToLocal();
            log('Undo berhasil.');
        } catch (err) {
            log(`[ERROR] Undo gagal: ${err.message}`);
        }
    }

    // Hook render() agar otomatis menyimpan ke localStorage (debounced ringan)
    let _saveTimer = null;
    const _origRender = render;
    render = function() {
        _origRender();
        if (_saveTimer) clearTimeout(_saveTimer);
        _saveTimer = setTimeout(saveToLocal, 250);
    };

    // DHCP helpers & UI
    const dhcpClientBox = document.getElementById('dhcpClientBox');
    const dhcpServerSection = document.getElementById('dhcpServerSection');
    const dhcpEnabledEl = document.getElementById('dhcpEnabled');
    const dhcpPoolFields = document.getElementById('dhcpPoolFields');
    const dhcpStartIpEl = document.getElementById('dhcpStartIp');
    const dhcpMaxUsersEl = document.getElementById('dhcpMaxUsers');
    const dhcpGatewayEl = document.getElementById('dhcpGateway');
    const dhcpDnsEl = document.getElementById('dhcpDns');

    function intToIp(num) {
        return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
    }

    function isDhcpClientType(node) {
        return !!node && ['pc', 'laptop', 'phone', 'printer', 'iot'].includes(node.type);
    }

    function isDhcpServerType(node) {
        return !!node && ['router', 'server'].includes(node.type);
    }

    function renderDhcpExtras(node) {
        if (!node) return;
        ensureNodeProps(node);
        if (dhcpClientBox) {
            const showC = isDhcpClientType(node);
            dhcpClientBox.classList.toggle('hidden', !showC);
            if (showC) {
                document.querySelectorAll('input[name="ipMode"]').forEach(r => {
                    r.checked = r.value === (node.ipMode || 'static');
                });
            }
        }
        if (dhcpServerSection) {
            const showS = isDhcpServerType(node);
            dhcpServerSection.classList.toggle('hidden', !showS);
            if (showS) {
                const d = node.dhcp;
                dhcpEnabledEl.checked = !!d.enabled;
                dhcpPoolFields.classList.toggle('hidden', !d.enabled);
                dhcpStartIpEl.value = d.startIp || (node.ip ? node.ip.replace(/\.\d+$/, '.100') : '192.168.10.100');
                dhcpMaxUsersEl.value = d.maxUsers || 20;
                dhcpGatewayEl.value = d.gw || node.ip || '';
                dhcpDnsEl.value = d.dns || '';
            }
        }
    }

    function requestDhcpForNode(client) {
        if (!client) return;
        ensureNodeProps(client);
        const srv = nodes.find(n =>
            n.id !== client.id &&
            isDhcpServerType(n) &&
            n.dhcp?.enabled &&
            findPath(client.id, n.id)
        );
        if (!srv) {
            log(`[ERROR] DHCP Discover gagal dari ${client.name}: tidak ada DHCP Server aktif yang terhubung.`);
            return;
        }
        const d = srv.dhcp;
        if (!d.leases) d.leases = {};
        const startInt = ipToInt(d.startIp);
        if (startInt === null) {
            log(`[ERROR] Start IP DHCP di ${srv.name} tidak valid (${d.startIp}).`);
            return;
        }
        let assigned = d.leases[client.id] || null;
        if (!assigned) {
            const usedIps = new Set(nodes.map(n => n.ip).filter(Boolean));
            const max = Math.max(1, Number(d.maxUsers) || 20);
            for (let i = 0; i < max; i++) {
                const cand = intToIp(startInt + i);
                if (!usedIps.has(cand)) { assigned = cand; break; }
            }
        }
        if (!assigned) {
            log(`[ERROR] Pool DHCP di ${srv.name} sudah penuh.`);
            return;
        }
        pushUndo();
        d.leases[client.id] = assigned;
        client.ipMode = 'dhcp';
        client.ip = assigned;
        client.cidr = srv.cidr || 24;
        client.gw = d.gw || srv.ip || '';
        client.dns = d.dns || '';
        const ipIn = document.getElementById('nodeIp');
        const cidrIn = document.getElementById('nodeCidr');
        const gwIn = document.getElementById('nodeGw');
        const dnsIn = document.getElementById('nodeDns');
        if (ipIn) ipIn.value = client.ip;
        if (cidrIn) cidrIn.value = client.cidr;
        if (gwIn) gwIn.value = client.gw;
        if (dnsIn) dnsIn.value = client.dns;
        render();
        log(`DHCP ACK: ${client.name} mendapat IP ${assigned}/${client.cidr} dari ${srv.name} (GW ${client.gw || '-'}, DNS ${client.dns || '-'}).`);
    }

    // Event listeners DHCP
    dhcpEnabledEl?.addEventListener('change', () => {
        dhcpPoolFields?.classList.toggle('hidden', !dhcpEnabledEl.checked);
    });
    document.querySelectorAll('input[name="ipMode"]').forEach(r => {
        r.addEventListener('change', () => {
            const node = nodes.find(n => n.id === editingNodeId);
            if (!node) return;
            ensureNodeProps(node);
            node.ipMode = r.value;
        });
    });
    document.getElementById('btnRequestDhcp')?.addEventListener('click', () => {
        const node = nodes.find(n => n.id === editingNodeId);
        if (node) requestDhcpForNode(node);
    });

    // Event listeners Undo / Export / Import
    document.getElementById('btnUndo')?.addEventListener('click', performUndo);
    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
            e.preventDefault();
            performUndo();
        }
    });

    document.getElementById('btnExportJson')?.addEventListener('click', () => {
        const blob = new Blob([snapshotState()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'jaringlab-topology.json';
        a.click();
        URL.revokeObjectURL(url);
        log('Topologi diekspor ke jaringlab-topology.json');
    });

    const importInput = document.getElementById('importJsonFile');
    document.getElementById('btnImportJson')?.addEventListener('click', () => importInput?.click());
    importInput?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                pushUndo();
                applyStateJson(String(reader.result || ''));
                saveToLocal();
                log(`Topologi dimuat dari ${file.name}.`);
            } catch (err) {
                log(`[ERROR] Gagal memuat JSON: ${err.message}`);
            }
        };
        reader.readAsText(file);
        importInput.value = '';
    });

    setMode('select');
    try {
        const savedTopo = localStorage.getItem(JARINGLAB_STORAGE_KEY);
        if (savedTopo) {
            applyStateJson(savedTopo);
            log('Topologi terakhir dipulihkan dari penyimpanan lokal.');
        } else {
            document.getElementById('btnPreset').click();
        }
    } catch (e) {
        document.getElementById('btnPreset').click();
    }

    // --- Beranda Sederhana, Drag & Drop Perangkat, dan Analisis Topologi ---
    const homeScreen = document.getElementById('homeScreen');
    const btnHomeContinue = document.getElementById('btnHomeContinue');
    const btnHomeSample = document.getElementById('btnHomeSample');
    const btnHomeNew = document.getElementById('btnHomeNew');
    const btnOpenHome = document.getElementById('btnOpenHome');

    function hideHome() {
        homeScreen?.classList.add('hidden');
    }
    function showHome() {
        if (btnHomeContinue) {
            const hasSaved = !!localStorage.getItem(JARINGLAB_STORAGE_KEY);
            btnHomeContinue.disabled = !hasSaved;
            btnHomeContinue.style.opacity = hasSaved ? '1' : '0.5';
            btnHomeContinue.textContent = hasSaved ? 'Lanjutkan Sesi Terakhir' : 'Belum Ada Sesi Tersimpan';
        }
        homeScreen?.classList.remove('hidden');
    }

    btnHomeContinue?.addEventListener('click', () => {
        try {
            const saved = localStorage.getItem(JARINGLAB_STORAGE_KEY);
            if (saved) applyStateJson(saved);
        } catch (err) {
            log(`[ERROR] Gagal memuat sesi: ${err.message}`);
        }
        hideHome();
    });
    btnHomeSample?.addEventListener('click', () => {
        document.getElementById('btnPreset')?.click();
        hideHome();
    });
    btnHomeNew?.addEventListener('click', () => {
        pushUndo();
        nodes = [];
        links = [];
        notes = [];
        nextId = 1;
        selectedNodeId = null;
        render();
        saveToLocal();
        log('Kanvas kosong baru dimulai.');
        hideHome();
    });
    btnOpenHome?.addEventListener('click', showHome);
    document.getElementById('btnLpNavStart')?.addEventListener('click', hideHome);
    document.getElementById('btnLpBottomSample')?.addEventListener('click', () => {
        document.getElementById('btnPreset')?.click();
        hideHome();
    });
    document.getElementById('btnLpBottomNew')?.addEventListener('click', () => {
        document.getElementById('btnHomeNew')?.click();
    });


    // Posisikan kartu Analisis Topologi ke panel kanan jika ada, atau melayang rapi di kanan atas
    const topoCard = document.getElementById('topoDetectorCard');
    const topoBadge = document.getElementById('topoBadge');
    const topoTypeName = document.getElementById('topoTypeName');
    const topoTypeDesc = document.getElementById('topoTypeDesc');
    const topoNodeCount = document.getElementById('topoNodeCount');
    const topoLinkCount = document.getElementById('topoLinkCount');
    const topoCompCount = document.getElementById('topoCompCount');

    (function mountTopoCardRight() {
        if (!topoCard) return;
        const rightPanel = document.querySelector('.sidebar-right, #rightPanel, .inspector, aside:last-of-type');
        if (rightPanel && rightPanel !== document.querySelector('.sidebar')) {
            rightPanel.prepend(topoCard);
        } else {
            topoCard.classList.add('floating-right');
        }
    })();

    function detectTopologyType() {
        const n = nodes.length;
        const e = links.length;
        if (n === 0) {
            return {
                name: 'Kosong',
                badge: 'EMPTY',
                desc: 'Tambahkan atau drag perangkat ke kanvas untuk mendeteksi jenis topologi.',
                comps: 0
            };
        }

        const adj = new Map(nodes.map(nd => [nd.id, []]));
        links.forEach(l => {
            if (adj.has(l.from) && adj.has(l.to)) {
                adj.get(l.from).push(l.to);
                adj.get(l.to).push(l.from);
            }
        });

        // Hitung jumlah komponen terhubung (segmen)
        const visited = new Set();
        let comps = 0;
        for (const nd of nodes) {
            if (visited.has(nd.id)) continue;
            comps++;
            const stack = [nd.id];
            visited.add(nd.id);
            while (stack.length) {
                const cur = stack.pop();
                for (const nb of (adj.get(cur) || [])) {
                    if (!visited.has(nb)) {
                        visited.add(nb);
                        stack.push(nb);
                    }
                }
            }
        }

        const degrees = nodes.map(nd => (adj.get(nd.id) || []).length);
        const maxDeg = Math.max(...degrees);
        const leaves = degrees.filter(d => d === 1).length;
        const centers = degrees.filter(d => d >= 3).length;

        if (e === 0) {
            return {
                name: n === 1 ? 'Single Node' : 'Belum Terhubung',
                badge: 'ISOLATED',
                desc: n === 1 ? 'Baru ada 1 perangkat di kanvas.' : `${n} perangkat belum dihubungkan kabel.`,
                comps
            };
        }
        if (comps > 1) {
            return {
                name: 'Multi-Segmen / Terputus',
                badge: 'SPLIT',
                desc: `Ada ${comps} kelompok perangkat yang belum saling terhubung.`,
                comps
            };
        }
        if (n === 2 && e === 1) {
            return {
                name: 'Point-to-Point',
                badge: 'P2P',
                desc: 'Dua perangkat terhubung langsung dengan satu jalur kabel.',
                comps
            };
        }
        if (n >= 3 && e === (n * (n - 1)) / 2) {
            return {
                name: 'Full Mesh',
                badge: 'MESH',
                desc: 'Setiap perangkat terhubung langsung ke semua perangkat lain (redundansi penuh).',
                comps
            };
        }
        if (e === n && degrees.every(d => d === 2)) {
            return {
                name: 'Ring',
                badge: 'RING',
                desc: 'Semua perangkat membentuk satu lingkaran tertutup (masing-masing 2 link).',
                comps
            };
        }
        if (e === n - 1) {
            if (maxDeg === 2 && leaves === 2) {
                return {
                    name: 'Bus / Linear',
                    badge: 'LINE',
                    desc: 'Perangkat tersusun memanjang berantai seperti garis lurus.',
                    comps
                };
            }
            if (maxDeg === n - 1 && centers === 1) {
                return {
                    name: 'Star',
                    badge: 'STAR',
                    desc: 'Semua perangkat terpusat pada satu simpul utama (Switch/Hub/Router).',
                    comps
                };
            }
            return {
                name: 'Tree / Hierarki',
                badge: 'TREE',
                desc: 'Gabungan bertingkat tanpa siklus (mis. Router ke Switch lalu ke PC).',
                comps
            };
        }
        if (e >= n) {
            return {
                name: 'Hybrid / Partial Mesh',
                badge: 'HYBRID',
                desc: 'Memiliki jalur cadangan / siklus kombinasi antar beberapa perangkat.',
                comps
            };
        }
        return { name: 'Custom', badge: 'NET', desc: 'Struktur jaringan kustom.', comps };
    }

    function updateTopologyCard() {
        if (!topoCard) return;
        const info = detectTopologyType();
        if (topoTypeName) topoTypeName.textContent = info.name;
        if (topoBadge) topoBadge.textContent = info.badge;
        if (topoTypeDesc) topoTypeDesc.textContent = info.desc;
        if (topoNodeCount) topoNodeCount.textContent = String(nodes.length);
        if (topoLinkCount) topoLinkCount.textContent = String(links.length);
        if (topoCompCount) topoCompCount.textContent = String(info.comps);
    }

    // Hook render agar kartu topologi ikut diperbarui otomatis
    const _origRenderForTopo = render;
    render = function() {
        _origRenderForTopo();
        updateTopologyCard();
    };
    updateTopologyCard();

    // Aktifkan Drag & Drop dari tombol perangkat di sidebar kiri ke kanvas SVG
    function setupPaletteDragAndDrop() {
        const dropTarget = document.getElementById('canvas') || document.querySelector('svg#workspace, main svg, .canvas-wrap');
        if (!dropTarget) return;

        document.querySelectorAll('[data-type], .device-btn, .palette-item').forEach(btn => {
            const devType = btn.dataset.type || btn.getAttribute('data-device');
            if (!devType) return;
            btn.setAttribute('draggable', 'true');
            btn.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', devType);
                e.dataTransfer.effectAllowed = 'copy';
            });
        });

        dropTarget.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            dropTarget.classList.add('dnd-active');
        });
        dropTarget.addEventListener('dragleave', () => {
            dropTarget.classList.remove('dnd-active');
        });
        dropTarget.addEventListener('drop', (e) => {
            e.preventDefault();
            dropTarget.classList.remove('dnd-active');
            const devType = e.dataTransfer.getData('text/plain');
            if (!devType) return;

            let x, y;
            if (dropTarget instanceof SVGSVGElement && dropTarget.createSVGPoint && dropTarget.getScreenCTM) {
                const pt = dropTarget.createSVGPoint();
                pt.x = e.clientX;
                pt.y = e.clientY;
                const ctm = dropTarget.getScreenCTM();
                const svgPt = ctm ? pt.matrixTransform(ctm.inverse()) : pt;
                x = Math.round(svgPt.x);
                y = Math.round(svgPt.y);
            } else {
                const rect = dropTarget.getBoundingClientRect();
                x = Math.round(e.clientX - rect.left + (dropTarget.scrollLeft || 0));
                y = Math.round(e.clientY - rect.top + (dropTarget.scrollTop || 0));
            }
            x = Math.max(24, x);
            y = Math.max(24, y);
            if (typeof addNode === 'function') {
                pushUndo();
                const node = addNode(devType, x, y);
                if (node) {
                    selectedNodeId = node.id;
                    render();
                    log(`Perangkat ${node.name} ditambahkan via drag & drop (${x}, ${y}).`);
                }
            }
        });
    }
    setupPaletteDragAndDrop();

    // Tampilkan beranda di awal
    showHome();


    // --- Efek Ketikan di Landing Page ---
    (function setupLandingTypewriter() {
        const el = document.getElementById('lpTypewriter');
        if (!el) return;
        const phrases = [
            'ping 192.168.10.10 -> 0.4ms',
            'connect R1:Gi0/0 <-> SW-1:Gi0/1',
            'ftp 192.168.10.50 get config.txt',
            'dhcp lease 192.168.10.101/24'
        ];
        let pIdx = 0, cIdx = 0, deleting = false;
        function tick() {
            const screen = document.getElementById('homeScreen');
            if (screen && screen.classList.contains('hidden')) {
                setTimeout(tick, 900);
                return;
            }
            const word = phrases[pIdx];
            if (!deleting) {
                cIdx++;
                el.textContent = word.slice(0, cIdx);
                if (cIdx >= word.length) {
                    deleting = true;
                    setTimeout(tick, 1400);
                    return;
                }
                setTimeout(tick, 42);
            } else {
                cIdx--;
                el.textContent = word.slice(0, cIdx);
                if (cIdx <= 0) {
                    deleting = false;
                    pIdx = (pIdx + 1) % phrases.length;
                    setTimeout(tick, 300);
                    return;
                }
                setTimeout(tick, 22);
            }
        }
        tick();
    })();

    // --- Modal Pilih Port Sebelum Pasang Kabel ---
    const portPickerModal = document.getElementById('portPickerModal');
    const ppCableSelect = document.getElementById('ppCableSelect');
    const ppLabelA = document.getElementById('ppLabelA');
    const ppLabelB = document.getElementById('ppLabelB');
    const ppPortA = document.getElementById('ppPortA');
    const ppPortB = document.getElementById('ppPortB');
    const ppHint = document.getElementById('ppHint');
    let ppPending = null;

    function getPortPrefixForCable(node, cableType) {
        if (cableType === 'serial') return 'Se0/';
        if (cableType === 'coaxial') return 'Coax0/';
        if (cableType === 'fiber') return 'SFP0/';
        if (cableType === 'wireless') return 'WLAN';
        if (cableType === 'gigabit') return 'Gi0/';
        if (cableType === 'fastethernet') return 'Fa0/';
        if (node.type === 'router' || node.type === 'firewall') return 'Gi0/';
        if (node.type === 'switch') return 'Fa0/';
        return 'Eth';
    }

    function getUsedPortSet(nodeId) {
        const used = new Set();
        links.forEach(l => {
            if (l.from === nodeId && l.fromPort) used.add(l.fromPort);
            if (l.to === nodeId && l.toPort) used.add(l.toPort);
        });
        return used;
    }

    function fillPortSelect(selectEl, node, cableType) {
        if (!selectEl || !node) return;
        const max = getNodeMaxPorts(node);
        const used = getUsedPortSet(node.id);
        const prefix = getPortPrefixForCable(node, cableType);
        selectEl.innerHTML = '';

        let firstFree = '';
        for (let i = 0; i < max; i++) {
            const label = (prefix === 'Eth' || prefix === 'WLAN') ? `${prefix}${i}` : `${prefix}${i}`;
            const isUsed = used.has(label);
            const opt = document.createElement('option');
            opt.value = label;
            opt.textContent = isUsed ? `${label} (terpakai)` : label;
            opt.disabled = isUsed;
            if (!isUsed && !firstFree) firstFree = label;
            selectEl.appendChild(opt);
        }
        if (firstFree) selectEl.value = firstFree;
    }

    function openPortPicker(fromId, toId, defaultCable) {
        const nodeA = nodes.find(n => n.id === fromId);
        const nodeB = nodes.find(n => n.id === toId);
        if (!nodeA || !nodeB || !portPickerModal) return;

        ppPending = { fromId, toId };
        if (ppCableSelect) {
            const val = defaultCable || 'gigabit';
            ppCableSelect.value = Array.from(ppCableSelect.options).some(o => o.value === val) ? val : 'gigabit';
        }
        if (ppLabelA) ppLabelA.textContent = `Port ${nodeA.name}`;
        if (ppLabelB) ppLabelB.textContent = `Port ${nodeB.name}`;
        fillPortSelect(ppPortA, nodeA, ppCableSelect.value);
        fillPortSelect(ppPortB, nodeB, ppCableSelect.value);
        if (ppHint) {
            ppHint.className = 'pp-hint';
            ppHint.textContent = `Pilih port kosong untuk ${nodeA.name} dan ${nodeB.name}.`;
        }
        portPickerModal.classList.remove('hidden');
    }

    function closePortPicker() {
        ppPending = null;
        portPickerModal?.classList.add('hidden');
    }

    ppCableSelect?.addEventListener('change', () => {
        if (!ppPending) return;
        const nodeA = nodes.find(n => n.id === ppPending.fromId);
        const nodeB = nodes.find(n => n.id === ppPending.toId);
        fillPortSelect(ppPortA, nodeA, ppCableSelect.value);
        fillPortSelect(ppPortB, nodeB, ppCableSelect.value);
    });

    document.getElementById('btnConfirmPortPicker')?.addEventListener('click', () => {
        if (!ppPending) return;
        const pA = ppPortA?.value || '';
        const pB = ppPortB?.value || '';
        const cType = ppCableSelect?.value || 'gigabit';
        if (!pA || !pB) {
            if (ppHint) {
                ppHint.className = 'pp-hint err';
                ppHint.textContent = 'Pastikan kedua perangkat masih memiliki port kosong.';
            }
            return;
        }
        const { fromId, toId } = ppPending;
        closePortPicker();
        if (typeof pushUndo === 'function') pushUndo();
        addLink(fromId, toId, cType, pA, pB);
    });

    document.getElementById('btnClosePortPicker')?.addEventListener('click', closePortPicker);
    document.getElementById('btnCancelPortPicker')?.addEventListener('click', closePortPicker);
    portPickerModal?.addEventListener('click', (e) => {
        if (e.target === portPickerModal) closePortPicker();
    });


    // --- Tombol tunggal Landing Page (Buka Simulator) ---
    document.getElementById('btnHomeStartSingle')?.addEventListener('click', () => {
        try {
            const saved = localStorage.getItem(JARINGLAB_STORAGE_KEY);
            if (saved) {
                applyStateJson(saved);
            } else {
                document.getElementById('btnPreset')?.click();
            }
        } catch (err) {
            document.getElementById('btnPreset')?.click();
        }
        hideHome();
    });

    // --- Menu kecil pilih port saat klik kanan perangkat sambil memegang kabel ---
    function getAvailablePortLabels(node, cableType) {
        const max = (typeof getNodeMaxPorts === 'function') ? getNodeMaxPorts(node) : 1;
        const prefix = (typeof getPortPrefixForCable === 'function')
            ? getPortPrefixForCable(node, cableType)
            : (node.type === 'router' || node.type === 'firewall' ? 'Gi0/' : (node.type === 'switch' ? 'Fa0/' : 'Eth'));
        const used = (typeof getUsedPortSet === 'function') ? getUsedPortSet(node.id) : new Set();
        const list = [];
        for (let i = 0; i < max; i++) {
            const label = `${prefix}${i}`;
            list.push({ label, used: used.has(label) });
        }
        return list;
    }

    function showCablePortMenu(clientX, clientY, node) {
        const menu = document.getElementById('contextMenu');
        if (!menu || !node) return;
        const activeCable = (typeof currentCableType !== 'undefined' && currentCableType)
            ? currentCableType
            : (document.getElementById('cableType')?.value || 'lan');
        const ports = getAvailablePortLabels(node, activeCable);

        menu.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'ctx-port-header';
        head.textContent = `Pilih Port ${node.name} (${activeCable})`;
        menu.appendChild(head);

        ports.forEach(p => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'ctx-item ctx-port-item' + (p.used ? ' disabled' : '');
            item.textContent = p.used ? `${p.label} (terpakai)` : p.label;
            item.disabled = p.used;
            item.addEventListener('click', () => {
                menu.classList.add('hidden');
                if (typeof connectFromId === 'undefined') return;
                if (!connectFromId) {
                    connectFromId = node.id;
                    window._pendingFromPort = p.label;
                    log(`Port asal dipilih: ${node.name} (${p.label}). Sekarang klik kiri/kanan perangkat tujuan.`);
                } else if (connectFromId === node.id) {
                    connectFromId = null;
                    window._pendingFromPort = null;
                } else {
                    const fromPort = window._pendingFromPort || '';
                    const toPort = p.label;
                    if (typeof pushUndo === 'function') pushUndo();
                    addLink(connectFromId, node.id, activeCable, fromPort, toPort);
                    connectFromId = null;
                    window._pendingFromPort = null;
                }
            });
            menu.appendChild(item);
        });

        menu.style.left = `${Math.min(clientX, window.innerWidth - 210)}px`;
        menu.style.top = `${Math.min(clientY, window.innerHeight - 240)}px`;
        menu.classList.remove('hidden');
    }

    // Intercept contextmenu saat sedang memegang kabel (mode connect/cable)
    // Dinonaktifkan agar tidak bentrok dengan klik kanan perangkat
    const _canvasArea = null;
    if (_canvasArea) {
        _canvasArea.addEventListener('contextmenu', (e) => {
            const isCableMode = (typeof mode !== 'undefined') && (mode === 'connect' || mode === 'cable');
            if (!isCableMode) return;
            const nodeGroup = e.target.closest('[data-node-id], .node-group');
            if (!nodeGroup) return;
            const nid = nodeGroup.dataset.nodeId || nodeGroup.getAttribute('data-id');
            const node = nodes.find(n => String(n.id) === String(nid));
            if (!node) return;
            e.preventDefault();
            e.stopPropagation();
            showCablePortMenu(e.clientX, e.clientY, node);
        }, true);
    }


    // --- Zoom/Pan, Label Port, Indikator Status Visual, Export SVG/PNG & Preset Ekstra ---
    (function initCanvasEnhancements() {
        const svg = document.getElementById('canvas') || document.querySelector('svg#workspace, main svg');
        if (!svg) return;

        let zoomScale = 1;
        let showPortLabels = true;
        const zoomReadout = document.getElementById('zoomReadout');
        const btnTogglePorts = document.getElementById('btnTogglePortLabels');

        function applyZoom(next) {
            zoomScale = Math.max(0.45, Math.min(2.2, next));
            svg.style.transformOrigin = '0 0';
            svg.style.transform = `scale(${zoomScale})`;
            if (zoomReadout) zoomReadout.textContent = `${Math.round(zoomScale * 100)}%`;
        }

        document.getElementById('btnZoomIn')?.addEventListener('click', () => applyZoom(zoomScale + 0.15));
        document.getElementById('btnZoomOut')?.addEventListener('click', () => applyZoom(zoomScale - 0.15));
        document.getElementById('btnZoomReset')?.addEventListener('click', () => applyZoom(1));

        // Wheel zoom saat menahan Ctrl
        svg.parentElement?.addEventListener('wheel', (e) => {
            if (!e.ctrlKey) return;
            e.preventDefault();
            applyZoom(zoomScale + (e.deltaY < 0 ? 0.1 : -0.1));
        }, { passive: false });

        if (btnTogglePorts) {
            btnTogglePorts.classList.toggle('active', showPortLabels);
            btnTogglePorts.addEventListener('click', () => {
                showPortLabels = !showPortLabels;
                btnTogglePorts.classList.toggle('active', showPortLabels);
                renderCanvasOverlays();
            });
        }

        // Overlay SVG untuk label port & titik indikator error/warning IP
        function renderCanvasOverlays() {
            const oldLayer = svg.querySelector('#jlOverlayLayer');
            if (oldLayer) oldLayer.remove();

            const NS = 'http://www.w3.org/2000/svg';
            const g = document.createElementNS(NS, 'g');
            g.setAttribute('id', 'jlOverlayLayer');

            if (showPortLabels) {
                links.forEach(l => {
                    const a = nodes.find(n => n.id === l.from);
                    const b = nodes.find(n => n.id === l.to);
                    if (!a || !b) return;
                    const dx = b.x - a.x;
                    const dy = b.y - a.y;
                    if (l.fromPort) {
                        const t = document.createElementNS(NS, 'text');
                        t.setAttribute('x', String(a.x + dx * 0.22));
                        t.setAttribute('y', String(a.y + dy * 0.22 - 4));
                        t.setAttribute('text-anchor', 'middle');
                        t.setAttribute('class', 'port-edge-label');
                        t.textContent = l.fromPort;
                        g.appendChild(t);
                    }
                    if (l.toPort) {
                        const t = document.createElementNS(NS, 'text');
                        t.setAttribute('x', String(b.x - dx * 0.22));
                        t.setAttribute('y', String(b.y - dy * 0.22 - 4));
                        t.setAttribute('text-anchor', 'middle');
                        t.setAttribute('class', 'port-edge-label');
                        t.textContent = l.toPort;
                        g.appendChild(t);
                    }
                });
            }

            // Indikator IP konflik / format IP salah
            const ipCounts = {};
            nodes.forEach(n => { if (n.ip) ipCounts[n.ip] = (ipCounts[n.ip] || 0) + 1; });
            nodes.forEach(n => {
                const invalid = n.ip && ipToInt(n.ip) === null;
                const dup = n.ip && ipCounts[n.ip] > 1;
                if (invalid || dup) {
                    const c = document.createElementNS(NS, 'circle');
                    c.setAttribute('cx', String(n.x + 22));
                    c.setAttribute('cy', String(n.y - 22));
                    c.setAttribute('r', '5.5');
                    c.setAttribute('class', 'node-error-dot');
                    const title = document.createElementNS(NS, 'title');
                    title.textContent = invalid ? `IP tidak valid (${n.ip})` : `Konflik IP duplikat (${n.ip})`;
                    c.appendChild(title);
                    g.appendChild(c);
                }
            });

            svg.appendChild(g);
        }

        const _prevRender = render;
        render = function() {
            _prevRender();
            renderCanvasOverlays();
        };
        renderCanvasOverlays();

        // Preset skenario tambahan
        document.getElementById('presetScenarioSelect')?.addEventListener('change', (e) => {
            const val = e.target.value;
            e.target.value = '';
            if (!val) return;
            if (val === 'sample') {
                document.getElementById('btnPreset')?.click();
                return;
            }
            if (typeof pushUndo === 'function') pushUndo();
            nodes = []; links = []; notes = []; nextId = 1;

            if (val === 'two_router') {
                const r1 = addNode('router', 380, 180, { name: 'R1', ip: '192.168.10.1', cidr: 24 });
                const r2 = addNode('router', 720, 180, { name: 'R2', ip: '192.168.20.1', cidr: 24 });
                ensureNodeProps(r1); ensureNodeProps(r2);
                r1.routingMode = 'manual'; r2.routingMode = 'manual';
                r1.staticRoutes = [{ network: '192.168.20.0/24', nextHop: '192.168.20.1' }];
                r2.staticRoutes = [{ network: '192.168.10.0/24', nextHop: '192.168.10.1' }];
                const sw1 = addNode('switch', 380, 320, { name: 'SW-A' });
                const sw2 = addNode('switch', 720, 320, { name: 'SW-B' });
                const pc1 = addNode('pc', 380, 460, { name: 'PC-A', ip: '192.168.10.10', cidr: 24, gw: '192.168.10.1' });
                const pc2 = addNode('pc', 720, 460, { name: 'PC-B', ip: '192.168.20.10', cidr: 24, gw: '192.168.20.1' });
                addLink(r1.id, r2.id, 'serial', 'Se0/0', 'Se0/0');
                addLink(r1.id, sw1.id, 'gigabit', 'Gi0/0', 'Gi0/1');
                addLink(r2.id, sw2.id, 'gigabit', 'Gi0/0', 'Gi0/1');
                addLink(sw1.id, pc1.id, 'fastethernet', 'Fa0/1', 'Fa0');
                addLink(sw2.id, pc2.id, 'fastethernet', 'Fa0/1', 'Fa0');
                selectedNodeId = r1.id;
                render();
                log('Skenario dimuat: 2 Router (Static Routing + Serial lambat).');
            } else if (val === 'lab_services') {
                const r1 = addNode('router', 560, 140, { name: 'R1', ip: '192.168.10.1', cidr: 24 });
                const sw1 = addNode('switch', 560, 290, { name: 'SW-1' });
                const srv = addNode('server', 780, 290, { name: 'SRV-1', ip: '192.168.10.50', cidr: 24, gw: '192.168.10.1' });
                ensureNodeProps(srv);
                srv.dnsRecords = [{ domain: 'lab.local', ip: '192.168.10.50' }];
                srv.httpTitle = 'JaringLab Portal';
                srv.httpBody = 'Server DNS, HTTP, DHCP, dan FTP aktif.';
                srv.dhcp = { enabled: true, startIp: '192.168.10.100', maxUsers: 20, gw: '192.168.10.1', dns: '192.168.10.50', leases: {} };
                const pc1 = addNode('pc', 360, 440, { name: 'PC-1', ip: '192.168.10.10', cidr: 24, gw: '192.168.10.1', dns: '192.168.10.50' });
                const pc2 = addNode('pc', 560, 440, { name: 'PC-2', ip: '192.168.10.11', cidr: 24, gw: '192.168.10.1', dns: '192.168.10.50' });
                addLink(r1.id, sw1.id, 'gigabit', 'Gi0/0', 'Gi0/1');
                addLink(sw1.id, srv.id, 'gigabit', 'Gi0/2', 'Eth0');
                addLink(sw1.id, pc1.id, 'fastethernet', 'Fa0/1', 'Eth0');
                addLink(sw1.id, pc2.id, 'fastethernet', 'Fa0/2', 'Eth0');
                selectedNodeId = srv.id;
                render();
                log('Skenario dimuat: Lab DNS (lab.local) + DHCP + FTP.');
            }
        });

        // Export SVG
        document.getElementById('btnExportSvg')?.addEventListener('click', () => {
            const serializer = new XMLSerializer();
            const source = serializer.serializeToString(svg);
            const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'jaringlab-topology.svg';
            a.click();
            URL.revokeObjectURL(url);
            log('Topologi diekspor ke jaringlab-topology.svg');
        });

        // Export PNG
        document.getElementById('btnExportPng')?.addEventListener('click', () => {
            const serializer = new XMLSerializer();
            const source = serializer.serializeToString(svg);
            const rect = svg.getBoundingClientRect();
            const w = Math.max(800, Math.round(rect.width / zoomScale));
            const h = Math.max(500, Math.round(rect.height / zoomScale));
            const img = new Image();
            const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(svgBlob);
            img.onload = () => {
                const c = document.createElement('canvas');
                c.width = w;
                c.height = h;
                const ctx = c.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, w, h);
                ctx.drawImage(img, 0, 0, w, h);
                URL.revokeObjectURL(url);
                const a = document.createElement('a');
                a.href = c.toDataURL('image/png');
                a.download = 'jaringlab-topology.png';
                a.click();
                log('Topologi diekspor ke jaringlab-topology.png');
            };
            img.src = url;
        });
    })();


    // --- Draw Area (Gedung A / B ala Cisco), Global Esc & Validasi IP Ketat ---
    let shapes = [];

    function isStrictValidIpv4(ip) {
        const s = String(ip || '').trim();
        if (!s) return true;
        const parts = s.split('.');
        if (parts.length !== 4) return false;
        for (const p of parts) {
            if (!/^\d{1,3}$/.test(p)) return false;
            const n = Number(p);
            if (n < 0 || n > 255) return false;
        }
        return true;
    }

    function showNodeIpError(msg) {
        const box = document.getElementById('nodeIpError');
        if (!box) return;
        if (!msg) {
            box.classList.add('hidden');
            box.textContent = '';
        } else {
            box.classList.remove('hidden');
            box.textContent = msg;
        }
    }

    const _nodeFormEl = document.getElementById('nodeForm') || document.querySelector('#nodeModal form');
    if (_nodeFormEl) {
        _nodeFormEl.addEventListener('submit', (e) => {
            const ipVal = (document.getElementById('nodeIp')?.value || '').trim();
            const gwVal = (document.getElementById('nodeGw')?.value || '').trim();
            const dnsVal = (document.getElementById('nodeDns')?.value || '').trim();

            if (ipVal && !isStrictValidIpv4(ipVal)) {
                e.preventDefault();
                e.stopImmediatePropagation();
                showNodeIpError(`IP tidak valid atau belum lengkap ("${ipVal}"). Contoh: 192.168.10.10`);
                log(`[ERROR] Simpan dibatalkan: format IP tidak lengkap (${ipVal}).`);
                return;
            }
            if (gwVal && !isStrictValidIpv4(gwVal)) {
                e.preventDefault();
                e.stopImmediatePropagation();
                showNodeIpError(`Default Gateway tidak valid atau belum lengkap ("${gwVal}"). Contoh: 192.168.10.1`);
                log(`[ERROR] Simpan dibatalkan: format Gateway tidak lengkap (${gwVal}).`);
                return;
            }
            if (dnsVal && !isStrictValidIpv4(dnsVal)) {
                e.preventDefault();
                e.stopImmediatePropagation();
                showNodeIpError(`DNS Server tidak valid atau belum lengkap ("${dnsVal}"). Contoh: 192.168.10.50`);
                log(`[ERROR] Simpan dibatalkan: format DNS tidak lengkap (${dnsVal}).`);
                return;
            }
            showNodeIpError('');
        }, true);
    }

    ['nodeIp', 'nodeGw', 'nodeDns'].forEach(id => {
        document.getElementById(id)?.addEventListener('input', () => showNodeIpError(''));
    });

    window.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const modals = ['nodeModal', 'speedtestModal', 'browserModal', 'desktopModal', 'portPickerModal'];
        let closedAny = false;
        modals.forEach(mid => {
            const m = document.getElementById(mid);
            if (m && !m.classList.contains('hidden')) {
                m.classList.add('hidden');
                closedAny = true;
            }
        });
        const ctxMenu = document.getElementById('contextMenu');
        if (ctxMenu && !ctxMenu.classList.contains('hidden')) {
            ctxMenu.classList.add('hidden');
            closedAny = true;
        }
        if (closedAny) {
            showNodeIpError('');
            return;
        }
        if (typeof mode !== 'undefined' && mode !== 'select' && typeof setMode === 'function') {
            setMode('select');
            updateDrawToolbarVisibility();
            log('Kembali ke mode Select (Esc).');
        }
    });

    const JARINGLAB_SHAPES_KEY = 'jaringlab_shapes_v1';
    const drawToolBar = document.getElementById('drawToolBar');
    const drawShapeSelect = document.getElementById('drawShapeSelect');
    const drawColorInput = document.getElementById('drawColorInput');
    const drawLabelInput = document.getElementById('drawLabelInput');
    const btnDraw = document.getElementById('btnDraw');
    let drawActive = false;
    let drawStart = null;
    let previewEl = null;

    function loadShapes() {
        try {
            const raw = localStorage.getItem(JARINGLAB_SHAPES_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) shapes = parsed;
            }
        } catch (err) { shapes = []; }
    }
    function saveShapes() {
        try {
            localStorage.setItem(JARINGLAB_SHAPES_KEY, JSON.stringify(shapes));
        } catch (err) { /* ignore */ }
    }
    loadShapes();

    function updateDrawToolbarVisibility() {
        const isDraw = drawActive || (typeof mode !== 'undefined' && mode === 'draw');
        drawToolBar?.classList.toggle('hidden', !isDraw);
        btnDraw?.classList.toggle('active', isDraw);
    }

    function activateDrawMode() {
        drawActive = true;
        if (typeof setMode === 'function') setMode('draw');
        updateDrawToolbarVisibility();
        log('Mode Draw aktif: drag di kanvas untuk menggambar area (Esc untuk kembali ke Select).');
    }

    function deactivateDrawMode() {
        drawActive = false;
        drawStart = null;
        if (previewEl) { previewEl.remove(); previewEl = null; }
        if (typeof setMode === 'function' && mode === 'draw') setMode('select');
        updateDrawToolbarVisibility();
    }

    btnDraw?.addEventListener('click', () => {
        if (drawActive) deactivateDrawMode();
        else activateDrawMode();
    });
    document.getElementById('btnDrawDone')?.addEventListener('click', deactivateDrawMode);

    document.querySelectorAll('.dtb-swatch').forEach(sw => {
        sw.addEventListener('click', () => {
            if (drawColorInput) drawColorInput.value = sw.dataset.color || '#3b82f6';
        });
    });

    document.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
            if (drawActive && btn.dataset.mode !== 'draw') {
                drawActive = false;
                updateDrawToolbarVisibility();
            }
        });
    });

    const _drawSvg = document.getElementById('canvas') || document.querySelector('svg#workspace, main svg');

    function getSvgCoords(svgEl, clientX, clientY) {
        if (svgEl && svgEl.createSVGPoint && svgEl.getScreenCTM) {
            const pt = svgEl.createSVGPoint();
            pt.x = clientX;
            pt.y = clientY;
            const ctm = svgEl.getScreenCTM();
            if (ctm) {
                const p = pt.matrixTransform(ctm.inverse());
                return { x: Math.round(p.x), y: Math.round(p.y) };
            }
        }
        const rect = svgEl.getBoundingClientRect();
        return { x: Math.round(clientX - rect.left), y: Math.round(clientY - rect.top) };
    }

    function buildShapeElement(NS, s, isPreview) {
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'jl-shape-item' + (!isPreview && typeof mode !== 'undefined' && mode === 'delete' ? ' deletable' : ''));
        const fill = s.color + '24';
        const stroke = s.color;

        if (s.kind === 'rect') {
            const x = Math.min(s.x1, s.x2);
            const y = Math.min(s.y1, s.y2);
            const w = Math.max(8, Math.abs(s.x2 - s.x1));
            const h = Math.max(8, Math.abs(s.y2 - s.y1));
            const r = document.createElementNS(NS, 'rect');
            r.setAttribute('x', String(x));
            r.setAttribute('y', String(y));
            r.setAttribute('width', String(w));
            r.setAttribute('height', String(h));
            r.setAttribute('rx', '8');
            r.setAttribute('fill', fill);
            r.setAttribute('stroke', stroke);
            r.setAttribute('stroke-width', '2');
            r.setAttribute('stroke-dasharray', '6 4');
            g.appendChild(r);
            if (s.label) {
                const t = document.createElementNS(NS, 'text');
                t.setAttribute('x', String(x + 10));
                t.setAttribute('y', String(y + 18));
                t.setAttribute('fill', stroke);
                t.setAttribute('class', 'jl-shape-label');
                t.textContent = s.label;
                g.appendChild(t);
            }
        } else if (s.kind === 'ellipse') {
            const cx = (s.x1 + s.x2) / 2;
            const cy = (s.y1 + s.y2) / 2;
            const rx = Math.max(8, Math.abs(s.x2 - s.x1) / 2);
            const ry = Math.max(8, Math.abs(s.y2 - s.y1) / 2);
            const el = document.createElementNS(NS, 'ellipse');
            el.setAttribute('cx', String(cx));
            el.setAttribute('cy', String(cy));
            el.setAttribute('rx', String(rx));
            el.setAttribute('ry', String(ry));
            el.setAttribute('fill', fill);
            el.setAttribute('stroke', stroke);
            el.setAttribute('stroke-width', '2');
            el.setAttribute('stroke-dasharray', '6 4');
            g.appendChild(el);
            if (s.label) {
                const t = document.createElementNS(NS, 'text');
                t.setAttribute('x', String(cx));
                t.setAttribute('y', String(cy - ry + 18));
                t.setAttribute('text-anchor', 'middle');
                t.setAttribute('fill', stroke);
                t.setAttribute('class', 'jl-shape-label');
                t.textContent = s.label;
                g.appendChild(t);
            }
        } else {
            const ln = document.createElementNS(NS, 'line');
            ln.setAttribute('x1', String(s.x1));
            ln.setAttribute('y1', String(s.y1));
            ln.setAttribute('x2', String(s.x2));
            ln.setAttribute('y2', String(s.y2));
            ln.setAttribute('stroke', stroke);
            ln.setAttribute('stroke-width', '3');
            g.appendChild(ln);
            if (s.label) {
                const t = document.createElementNS(NS, 'text');
                t.setAttribute('x', String((s.x1 + s.x2) / 2));
                t.setAttribute('y', String((s.y1 + s.y2) / 2 - 8));
                t.setAttribute('text-anchor', 'middle');
                t.setAttribute('fill', stroke);
                t.setAttribute('class', 'jl-shape-label');
                t.textContent = s.label;
                g.appendChild(t);
            }
        }
        return g;
    }

    function renderShapesLayer() {
        if (!_drawSvg) return;
        const old = _drawSvg.querySelector('#jlShapesLayer');
        if (old) old.remove();
        const NS = 'http://www.w3.org/2000/svg';
        const layer = document.createElementNS(NS, 'g');
        layer.setAttribute('id', 'jlShapesLayer');

        shapes.forEach((s, idx) => {
            const g = buildShapeElement(NS, s, false);
            g.addEventListener('click', (ev) => {
                if (typeof mode !== 'undefined' && mode === 'delete') {
                    ev.stopPropagation();
                    shapes.splice(idx, 1);
                    saveShapes();
                    renderShapesLayer();
                    log(`Area "${s.label || s.kind}" dihapus.`);
                }
            });
            layer.appendChild(g);
        });
        _drawSvg.insertBefore(layer, _drawSvg.firstChild);
    }

    if (_drawSvg) {
        _drawSvg.addEventListener('mousedown', (e) => {
            if (!drawActive || e.button !== 0) return;
            e.preventDefault();
            e.stopPropagation();
            drawStart = getSvgCoords(_drawSvg, e.clientX, e.clientY);
        }, true);

        window.addEventListener('mousemove', (e) => {
            if (!drawActive || !drawStart || !_drawSvg) return;
            const cur = getSvgCoords(_drawSvg, e.clientX, e.clientY);
            if (previewEl) previewEl.remove();
            const NS = 'http://www.w3.org/2000/svg';
            previewEl = buildShapeElement(NS, {
                kind: drawShapeSelect?.value || 'rect',
                color: drawColorInput?.value || '#3b82f6',
                label: (drawLabelInput?.value || '').trim(),
                x1: drawStart.x, y1: drawStart.y,
                x2: cur.x, y2: cur.y
            }, true);
            _drawSvg.appendChild(previewEl);
        });

        window.addEventListener('mouseup', (e) => {
            if (!drawActive || !drawStart || !_drawSvg) return;
            const end = getSvgCoords(_drawSvg, e.clientX, e.clientY);
            if (previewEl) { previewEl.remove(); previewEl = null; }
            const dist = Math.hypot(end.x - drawStart.x, end.y - drawStart.y);
            if (dist >= 12) {
                const newShape = {
                    kind: drawShapeSelect?.value || 'rect',
                    color: drawColorInput?.value || '#3b82f6',
                    label: (drawLabelInput?.value || '').trim(),
                    x1: drawStart.x, y1: drawStart.y,
                    x2: end.x, y2: end.y
                };
                shapes.push(newShape);
                saveShapes();
                renderShapesLayer();
                log(`Area "${newShape.label || newShape.kind}" digambar.`);
            }
            drawStart = null;
        });

        window.addEventListener('keydown', (e) => {
            if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
            if (e.key.toLowerCase() === 'g') activateDrawMode();
        });

        const _origRenderShapes = render;
        render = function() {
            _origRenderShapes();
            renderShapesLayer();
        };
        renderShapesLayer();
    }


    // --- Desktop-Only Gate saat masuk ke kanvas dari HP ---
    const desktopOnlyGate = document.getElementById('desktopOnlyGate');
    let forceMobileCanvas = false;

    function isSmallScreenDevice() {
        return window.innerWidth < 900;
    }

    function updateDesktopGate() {
        if (!desktopOnlyGate) return;
        const screen = document.getElementById('homeScreen');
        const inCanvas = screen && screen.classList.contains('hidden');
        const shouldBlock = inCanvas && isSmallScreenDevice() && !forceMobileCanvas;
        desktopOnlyGate.classList.toggle('hidden', !shouldBlock);
    }

    const _origHideHomeForGate = hideHome;
    hideHome = function() {
        _origHideHomeForGate();
        updateDesktopGate();
    };

    const _origShowHomeForGate = showHome;
    showHome = function() {
        desktopOnlyGate?.classList.add('hidden');
        _origShowHomeForGate();
    };

    document.getElementById('btnGateBackHome')?.addEventListener('click', () => {
        showHome();
    });
    document.getElementById('btnGateForceOpen')?.addEventListener('click', () => {
        forceMobileCanvas = true;
        desktopOnlyGate?.classList.add('hidden');
    });
    window.addEventListener('resize', updateDesktopGate);

})();
