/* ==========================================================================
   SOLO LEVELING — MOTOR CENTRALIZADO DE ANIMACIONES GPU (window.SLFX)
   Fase 1: Animation Update
   - 100% propiedades GPU (transform, opacity, clip-path, stroke-dashoffset)
   - Respeta prefers-reduced-motion en tiempo real
   - Paleta oficial: #020611, #00e5ff, #7dd3fc, #ffffff, #ff2a55, #a855f7
   - Cero audio
   ========================================================================== */
(function (global) {
    'use strict';

    const PALETTE = {
        dark: '#020611',
        cyan: '#00e5ff',
        ice: '#7dd3fc',
        white: '#ffffff',
        danger: '#ff2a55',
        purple: '#a855f7'
    };

    const SHARD_COLORS = {
        cyan: { fill: PALETTE.cyan, glow: 'rgba(0, 229, 255, 0.78)', core: PALETTE.white },
        ice: { fill: PALETTE.ice, glow: 'rgba(125, 211, 252, 0.75)', core: PALETTE.white },
        blue: { fill: PALETTE.ice, glow: 'rgba(125, 211, 252, 0.75)', core: PALETTE.white },
        white: { fill: PALETTE.white, glow: 'rgba(255, 255, 255, 0.85)', core: PALETTE.white },
        danger: { fill: PALETTE.danger, glow: 'rgba(255, 42, 85, 0.78)', core: PALETTE.white },
        red: { fill: PALETTE.danger, glow: 'rgba(255, 42, 85, 0.78)', core: PALETTE.white },
        hp: { fill: PALETTE.danger, glow: 'rgba(255, 42, 85, 0.78)', core: PALETTE.white },
        mp: { fill: PALETTE.ice, glow: 'rgba(0, 229, 255, 0.75)', core: PALETTE.white },
        purple: { fill: PALETTE.purple, glow: 'rgba(168, 85, 247, 0.8)', core: PALETTE.white },
        shadow: { fill: PALETTE.purple, glow: 'rgba(168, 85, 247, 0.8)', core: PALETTE.white },
        monarch: { fill: PALETTE.purple, glow: 'rgba(168, 85, 247, 0.8)', core: PALETTE.white }
    };

    const PULSE_TYPES = {
        cyan: { border: PALETTE.cyan, glow: 'rgba(0, 229, 255, 0.65)' },
        white: { border: PALETTE.white, glow: 'rgba(255, 255, 255, 0.72)' },
        danger: { border: PALETTE.danger, glow: 'rgba(255, 42, 85, 0.68)' },
        purple: { border: PALETTE.purple, glow: 'rgba(168, 85, 247, 0.7)' }
    };

    const GHOST_MODES = {
        hp: {
            trail: 'rgba(255, 42, 85, 0.6)',
            lead: 'rgba(255, 255, 255, 0.88)',
            leadGlow: '0 0 8px rgba(0, 229, 255, 0.75)'
        },
        mp: {
            trail: 'rgba(125, 211, 252, 0.5)',
            lead: 'rgba(125, 211, 252, 0.88)',
            leadGlow: '0 0 8px rgba(0, 229, 255, 0.8)'
        },
        xp: {
            trail: 'rgba(125, 211, 252, 0.5)',
            lead: 'rgba(255, 255, 255, 0.88)',
            leadGlow: '0 0 8px rgba(0, 229, 255, 0.8)'
        },
        boss: {
            trail: 'rgba(125, 211, 252, 0.5)',
            lead: 'rgba(255, 255, 255, 0.78)',
            leadGlow: '0 0 8px rgba(255, 42, 85, 0.65)'
        },
        purple: {
            trail: 'rgba(168, 85, 247, 0.55)',
            lead: 'rgba(255, 255, 255, 0.82)',
            leadGlow: '0 0 8px rgba(168, 85, 247, 0.75)'
        },
        white: {
            trail: 'rgba(255, 255, 255, 0.5)',
            lead: 'rgba(255, 255, 255, 0.9)',
            leadGlow: '0 0 8px rgba(255, 255, 255, 0.75)'
        },
        cyan: {
            trail: 'rgba(125, 211, 252, 0.5)',
            lead: 'rgba(0, 229, 255, 0.88)',
            leadGlow: '0 0 8px rgba(0, 229, 255, 0.8)'
        }
    };

    const MAX_ACTIVE_SHARDS = 28;
    const MAX_ACTIVE_PULSES = 12;
    const GHOST_TRAIL_DURATION_MS = 420;
    const GHOST_HOLD_MS = 65;
    const GHOST_DROP_MIN_GAP = 0.4;
    const GHOST_RISE_MIN_GAP = 0.45;
    const DRAWER_EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';
    const GHOST_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

    let _fxLayer = null;
    let _activeShards = 0;
    let _activePulses = 0;
    let _shakeAnims = [];
    const _ghostStates = new WeakMap();
    const _reducedMotionMq = (typeof window !== 'undefined' && window.matchMedia)
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    function _prefersReducedMotion() {
        return Boolean(_reducedMotionMq && _reducedMotionMq.matches);
    }

    function _resolveEl(elOrSelector) {
        if (!elOrSelector) return null;
        if (typeof elOrSelector === 'string') {
            try {
                return document.querySelector(elOrSelector);
            } catch (_) {
                return null;
            }
        }
        return (elOrSelector.nodeType === 1) ? elOrSelector : null;
    }

    function _ensureFxLayer() {
        if (_fxLayer && _fxLayer.isConnected) return _fxLayer;
        let existing = document.getElementById('sl-fx-layer');
        if (existing) {
            _fxLayer = existing;
            return _fxLayer;
        }
        if (!document.body) return null;
        let layer = document.createElement('div');
        layer.id = 'sl-fx-layer';
        layer.className = 'sl-fx-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
        _fxLayer = layer;
        return _fxLayer;
    }

    function _resolveShardColor(color) {
        if (!color) return SHARD_COLORS.cyan;
        const key = String(color).trim().toLowerCase();
        if (SHARD_COLORS[key]) return SHARD_COLORS[key];
        const allowed = [PALETTE.cyan, PALETTE.ice, PALETTE.white, PALETTE.danger, PALETTE.purple];
        if (allowed.indexOf(key) !== -1) {
            return { fill: key, glow: key, core: PALETTE.white };
        }
        return SHARD_COLORS.cyan;
    }

    function _inferGhostMode(barEl, colorMode) {
        if (colorMode && GHOST_MODES[colorMode]) return colorMode;
        const id = (barEl && barEl.id ? barEl.id : '').toLowerCase();
        if (id.indexOf('boss') !== -1) return 'boss';
        if (id.indexOf('hp') !== -1) return 'hp';
        if (id.indexOf('mp') !== -1) return 'mp';
        if (id.indexOf('xp') !== -1) return 'xp';
        return 'cyan';
    }

    function _clampPct(val) {
        const num = Number(val);
        if (!Number.isFinite(num)) return 0;
        if (num < 0) return 0;
        if (num > 100) return 100;
        return num;
    }

    function _scaleTransform(scale, isCapsule) {
        const s = Math.max(0, Math.min(1, scale));
        return isCapsule ? `translateY(-50%) scaleX(${s.toFixed(4)})` : `scaleX(${s.toFixed(4)})`;
    }

    function _getShakeTargets() {
        const modals = document.querySelectorAll('.modal');
        let topModalContent = null;
        for (let i = modals.length - 1; i >= 0; i--) {
            const m = modals[i];
            const cs = window.getComputedStyle(m);
            if (cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity || '1') > 0) {
                topModalContent = m.querySelector('.modal-content') || m;
                break;
            }
        }
        if (topModalContent) return [topModalContent];

        const dungeon = document.getElementById('dungeon-overlay');
        if (dungeon) {
            const dcs = window.getComputedStyle(dungeon);
            if (dcs.display !== 'none' && dcs.visibility !== 'hidden') {
                const wrap = dungeon.querySelector('.raid-ui-wrapper') || dungeon;
                return [wrap];
            }
        }

        // Nunca transformar <body> cuando hay scroll activo en Android Chrome (rompe position: fixed)
        const targets = [];
        const header = document.querySelector('.header');
        if (header) targets.push(header);

        const containers = document.querySelectorAll('.container');
        for (let i = 0; i < containers.length; i++) {
            const c = containers[i];
            if (c.classList.contains('active') || window.getComputedStyle(c).display !== 'none') {
                targets.push(c);
            }
        }

        const bottomNav = document.querySelector('.bottom-nav');
        if (bottomNav) targets.push(bottomNav);

        return targets;
    }

    /* ------------------------------------------------------------------
       1. SLFX.spawnEnergyShards(sourceEl, targetSelector, options)
       Lanza rombos holográficos por trayectoria curva Bézier (WAAPI GPU)
       ------------------------------------------------------------------ */
    function spawnEnergyShards(sourceEl, targetSelector, options) {
        const opts = options || {};
        const onArrive = (typeof opts.onArrive === 'function') ? opts.onArrive : null;
        const src = _resolveEl(sourceEl);
        const dst = _resolveEl(targetSelector);

        if (!src || !dst) {
            if (onArrive) onArrive({ count: 0, targetEl: dst || null, skipped: true });
            return 0;
        }

        const srcRect = src.getBoundingClientRect();
        const dstRect = dst.getBoundingClientRect();
        if ((srcRect.width === 0 && srcRect.height === 0) || (dstRect.width === 0 && dstRect.height === 0)) {
            if (onArrive) onArrive({ count: 0, targetEl: dst, skipped: true });
            return 0;
        }

        const sx = srcRect.left + srcRect.width * 0.5;
        const sy = srcRect.top + srcRect.height * 0.5;
        const tx = dstRect.left + dstRect.width * 0.5;
        const ty = dstRect.top + dstRect.height * 0.5;

        if (_prefersReducedMotion() || typeof document.documentElement.animate !== 'function') {
            if (onArrive) onArrive({ count: 0, targetEl: dst, x: tx, y: ty, reducedMotion: true });
            return 0;
        }

        const layer = _ensureFxLayer();
        if (!layer) {
            if (onArrive) onArrive({ count: 0, targetEl: dst, x: tx, y: ty, skipped: true });
            return 0;
        }

        const requested = Math.max(1, Math.min(14, Math.floor(opts.count || 6)));
        const available = MAX_ACTIVE_SHARDS - _activeShards;
        const spawnCount = Math.max(0, Math.min(requested, available));
        if (spawnCount === 0) {
            if (onArrive) onArrive({ count: 0, targetEl: dst, x: tx, y: ty, capped: true });
            return 0;
        }

        const palette = _resolveShardColor(opts.color);
        const baseDuration = Math.max(240, Math.min(1100, Number(opts.duration) || 520));
        const dx = tx - sx;
        const dy = ty - sy;
        const dist = Math.hypot(dx, dy) || 1;
        const nx = -dy / dist;
        const ny = dx / dist;

        let remaining = spawnCount;
        let arrivedCalled = false;

        const finishOne = (el, fallbackTimer) => {
            if (el._slFxDone) return;
            el._slFxDone = true;
            if (fallbackTimer) clearTimeout(fallbackTimer);
            if (el.parentNode) el.parentNode.removeChild(el);
            _activeShards = Math.max(0, _activeShards - 1);
            remaining--;
            if (remaining <= 0 && !arrivedCalled) {
                arrivedCalled = true;
                if (onArrive) onArrive({ count: spawnCount, targetEl: dst, x: tx, y: ty });
            }
        };

        for (let i = 0; i < spawnCount; i++) {
            const shard = document.createElement('div');
            shard.className = 'sl-fx-shard';
            const size = 7 + ((i % 3) * 2.5);
            shard.style.width = `${size}px`;
            shard.style.height = `${size * 1.45}px`;
            shard.style.background = `linear-gradient(180deg, ${palette.core} 0%, ${palette.fill} 55%, rgba(2,6,17,0.4) 100%)`;
            shard.style.boxShadow = `0 0 10px ${palette.glow}`;

            const side = (i % 2 === 0 ? 1 : -1);
            const spreadRatio = spawnCount === 1 ? 0.16 : (0.14 + (i / spawnCount) * 0.24);
            const curveAmp = Math.min(130, Math.max(26, dist * spreadRatio)) * side;
            const jitterX = ((i % 3) - 1) * 10;
            const jitterY = (((i + 1) % 3) - 1) * 8;
            const p0x = sx + jitterX;
            const p0y = sy + jitterY;
            const cx = (p0x + tx) * 0.5 + nx * curveAmp;
            const cy = (p0y + ty) * 0.5 + ny * curveAmp;

            const steps = 8;
            const keyframes = [];
            for (let s = 0; s <= steps; s++) {
                const t = s / steps;
                const inv = 1 - t;
                const x = inv * inv * p0x + 2 * inv * t * cx + t * t * tx;
                const y = inv * inv * p0y + 2 * inv * t * cy + t * t * ty;

                // Tangente de la curva Bézier para alinear la estela al vector de vuelo
                const vx = 2 * inv * (cx - p0x) + 2 * t * (tx - cx);
                const vy = 2 * inv * (cy - p0y) + 2 * t * (ty - cy);
                const deg = (Math.atan2(vy, vx) * 180) / Math.PI + 90;

                let scaleX = 1;
                let scaleY = 1;
                let opacity = 1;
                if (t === 0) {
                    scaleX = 0.35; scaleY = 0.35; opacity = 0;
                } else if (t < 0.25) {
                    scaleX = 0.95; scaleY = 1.25; opacity = 0.96;
                } else if (t < 0.78) {
                    scaleX = 0.8; scaleY = 1.45; opacity = 0.92;
                } else if (t < 1) {
                    scaleX = 0.6; scaleY = 0.95; opacity = 0.55;
                } else {
                    scaleX = 0.18; scaleY = 0.18; opacity = 0;
                }

                keyframes.push({
                    transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${deg.toFixed(1)}deg) scale(${scaleX}, ${scaleY})`,
                    opacity: opacity,
                    offset: t
                });
            }

            const delay = i * 34;
            const dur = baseDuration + (i % 3) * 42;

            layer.appendChild(shard);
            _activeShards++;

            const anim = shard.animate(keyframes, {
                duration: dur,
                delay: delay,
                easing: GHOST_EASE,
                fill: 'forwards'
            });

            const fallbackTimer = setTimeout(() => {
                finishOne(shard, null);
            }, delay + dur + 160);

            anim.onfinish = () => finishOne(shard, fallbackTimer);
            anim.oncancel = () => finishOne(shard, fallbackTimer);
        }

        return spawnCount;
    }

    /* ------------------------------------------------------------------
       2. SLFX.impactPulse(targetEl, type)
       Anillo/onda expansiva centrada sin alterar el layout del elemento
       ------------------------------------------------------------------ */
    function impactPulse(targetEl, type) {
        if (_prefersReducedMotion()) return false;
        const target = _resolveEl(targetEl);
        if (!target) return false;
        if (_activePulses >= MAX_ACTIVE_PULSES) return false;
        if (typeof document.documentElement.animate !== 'function') return false;

        const rect = target.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return false;

        const layer = _ensureFxLayer();
        if (!layer) return false;

        const cfg = PULSE_TYPES[String(type || 'cyan').toLowerCase()] || PULSE_TYPES.cyan;
        const isBarLike = rect.width > rect.height * 2.8 && rect.height <= 42;
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;

        const ring = document.createElement('div');
        ring.className = 'sl-fx-pulse-ring' + (isBarLike ? ' is-bar' : '');
        ring.style.borderColor = cfg.border;
        ring.style.boxShadow = `0 0 12px ${cfg.glow}, inset 0 0 8px ${cfg.glow}`;

        let w;
        let h;
        let endScaleX;
        let endScaleY;
        if (isBarLike) {
            w = Math.max(40, Math.min(rect.width + 6, window.innerWidth - 16));
            h = Math.max(14, rect.height + 6);
            endScaleX = 1.07;
            endScaleY = 1.95;
        } else {
            const base = Math.max(28, Math.min(180, Math.max(rect.width, rect.height) * 0.94));
            w = base;
            h = base;
            endScaleX = 1.48;
            endScaleY = 1.48;
        }

        ring.style.left = `${cx.toFixed(1)}px`;
        ring.style.top = `${cy.toFixed(1)}px`;
        ring.style.width = `${w.toFixed(1)}px`;
        ring.style.height = `${h.toFixed(1)}px`;

        layer.appendChild(ring);
        _activePulses++;

        const anim = ring.animate([
            {
                transform: 'translate3d(-50%, -50%, 0) scale(0.82, 0.82)',
                opacity: 0.92
            },
            {
                transform: 'translate3d(-50%, -50%, 0) scale(1.04, 1.12)',
                opacity: 0.6,
                offset: 0.42
            },
            {
                transform: `translate3d(-50%, -50%, 0) scale(${endScaleX}, ${endScaleY})`,
                opacity: 0
            }
        ], {
            duration: 420,
            easing: DRAWER_EASE,
            fill: 'forwards'
        });

        const cleanup = (timer) => {
            if (ring._slFxDone) return;
            ring._slFxDone = true;
            if (timer) clearTimeout(timer);
            if (ring.parentNode) ring.parentNode.removeChild(ring);
            _activePulses = Math.max(0, _activePulses - 1);
        };

        const fallbackTimer = setTimeout(() => cleanup(null), 580);
        anim.onfinish = () => cleanup(fallbackTimer);
        anim.oncancel = () => cleanup(fallbackTimer);

        return true;
    }

    /* ------------------------------------------------------------------
       3. SLFX.screenMicroShake(intensity)
       Vibración controlada de 120–180 ms para impactos, fallos o críticos
       ------------------------------------------------------------------ */
    function screenMicroShake(intensity) {
        if (_prefersReducedMotion()) return false;
        if (typeof document.documentElement.animate !== 'function') return false;

        let level = 1;
        if (typeof intensity === 'string') {
            const k = intensity.trim().toLowerCase();
            if (k === 'light' || k === 'soft') level = 0.6;
            else if (k === 'heavy' || k === 'crit' || k === 'critical') level = 1.65;
            else level = 1;
        } else if (Number.isFinite(Number(intensity))) {
            level = Number(intensity);
        }
        level = Math.max(0.35, Math.min(2.2, level));

        const norm = (level - 0.35) / (2.2 - 0.35);
        const duration = Math.round(120 + norm * 60); // 120..180 ms
        const amp = 1.8 + norm * 3.4; // 1.8..5.2 px

        const targets = _getShakeTargets();
        if (!targets.length) return false;

        for (let i = 0; i < _shakeAnims.length; i++) {
            try { _shakeAnims[i].cancel(); } catch (_) {}
        }
        _shakeAnims = [];

        const keyframes = [
            { transform: 'translate3d(0, 0, 0)' },
            { transform: `translate3d(${(-amp).toFixed(1)}px, ${(amp * 0.45).toFixed(1)}px, 0)`, offset: 0.2 },
            { transform: `translate3d(${(amp * 0.85).toFixed(1)}px, ${(-amp * 0.5).toFixed(1)}px, 0)`, offset: 0.42 },
            { transform: `translate3d(${(-amp * 0.5).toFixed(1)}px, ${(amp * 0.3).toFixed(1)}px, 0)`, offset: 0.66 },
            { transform: `translate3d(${(amp * 0.28).toFixed(1)}px, ${(-amp * 0.16).toFixed(1)}px, 0)`, offset: 0.84 },
            { transform: 'translate3d(0, 0, 0)' }
        ];

        for (let i = 0; i < targets.length; i++) {
            const anim = targets[i].animate(keyframes, {
                duration: duration,
                easing: 'linear',
                fill: 'none'
            });
            _shakeAnims.push(anim);
        }

        return true;
    }

    /* ------------------------------------------------------------------
       4. SLFX.smoothToggleDrawer(el, open)
       Apertura/cierre fluido con cubic-bezier(0.16, 1, 0.3, 1) midiendo
       la altura real y animando únicamente propiedades GPU
       ------------------------------------------------------------------ */
    function smoothToggleDrawer(elOrSelector, open, options) {
        const el = _resolveEl(elOrSelector);
        if (!el) return false;
        const opts = options || {};
        const onComplete = (typeof opts.onComplete === 'function') ? opts.onComplete : null;
        const computed = window.getComputedStyle(el);
        const currentlyOpen = el.dataset.slDrawerOpen === '1'
            ? true
            : (el.dataset.slDrawerOpen === '0' ? false : computed.display !== 'none');
        const shouldOpen = (typeof open === 'boolean') ? open : !currentlyOpen;

        if (el._slDrawerAnim) {
            try { el._slDrawerAnim.cancel(); } catch (_) {}
            el._slDrawerAnim = null;
        }
        if (el._slDrawerTimer) {
            clearTimeout(el._slDrawerTimer);
            el._slDrawerTimer = null;
        }

        const openDisplay = opts.display || el.dataset.slOpenDisplay || (computed.display && computed.display !== 'none' ? computed.display : 'block');
        el.dataset.slOpenDisplay = openDisplay;

        const resetInlineFx = () => {
            el.style.clipPath = '';
            el.style.transform = '';
            el.style.opacity = '';
            el.style.transformOrigin = '';
            el.style.willChange = '';
        };

        if (_prefersReducedMotion() || typeof el.animate !== 'function') {
            el.dataset.slDrawerOpen = shouldOpen ? '1' : '0';
            el.style.display = shouldOpen ? openDisplay : 'none';
            resetInlineFx();
            if (onComplete) onComplete(shouldOpen);
            return shouldOpen;
        }

        const duration = Math.max(160, Math.min(520, Number(opts.duration) || 280));
        el.dataset.slDrawerOpen = shouldOpen ? '1' : '0';

        if (shouldOpen) {
            el.style.display = openDisplay;
            const realH = Math.max(1, el.scrollHeight || el.getBoundingClientRect().height || 1);
            el.dataset.slMeasuredH = String(realH);
            el.style.transformOrigin = 'top center';
            el.style.willChange = 'transform, opacity, clip-path';

            const anim = el.animate([
                {
                    clipPath: `inset(0 0 ${realH}px 0)`,
                    transform: 'translate3d(0, -10px, 0) scaleY(0.96)',
                    opacity: 0
                },
                {
                    clipPath: 'inset(0 0 0px 0)',
                    transform: 'translate3d(0, 0, 0) scaleY(1)',
                    opacity: 1
                }
            ], {
                duration: duration,
                easing: DRAWER_EASE,
                fill: 'none'
            });
            el._slDrawerAnim = anim;

            const done = () => {
                if (el._slDrawerAnim !== anim) return;
                el._slDrawerAnim = null;
                if (el._slDrawerTimer) { clearTimeout(el._slDrawerTimer); el._slDrawerTimer = null; }
                resetInlineFx();
                if (onComplete) onComplete(true);
            };
            el._slDrawerTimer = setTimeout(done, duration + 90);
            anim.onfinish = done;
            anim.oncancel = () => {
                if (el._slDrawerAnim === anim) el._slDrawerAnim = null;
                if (el._slDrawerTimer) { clearTimeout(el._slDrawerTimer); el._slDrawerTimer = null; }
            };
        } else {
            if (computed.display === 'none') {
                resetInlineFx();
                if (onComplete) onComplete(false);
                return false;
            }
            const realH = Math.max(1, el.scrollHeight || el.getBoundingClientRect().height || Number(el.dataset.slMeasuredH) || 1);
            el.dataset.slMeasuredH = String(realH);
            el.style.transformOrigin = 'top center';
            el.style.willChange = 'transform, opacity, clip-path';

            const anim = el.animate([
                {
                    clipPath: 'inset(0 0 0px 0)',
                    transform: 'translate3d(0, 0, 0) scaleY(1)',
                    opacity: 1
                },
                {
                    clipPath: `inset(0 0 ${realH}px 0)`,
                    transform: 'translate3d(0, -8px, 0) scaleY(0.96)',
                    opacity: 0
                }
            ], {
                duration: Math.round(duration * 0.85),
                easing: DRAWER_EASE,
                fill: 'forwards'
            });
            el._slDrawerAnim = anim;

            const done = () => {
                if (el._slDrawerAnim !== anim) return;
                el._slDrawerAnim = null;
                if (el._slDrawerTimer) { clearTimeout(el._slDrawerTimer); el._slDrawerTimer = null; }
                el.style.display = 'none';
                try { anim.cancel(); } catch (_) {}
                resetInlineFx();
                if (onComplete) onComplete(false);
            };
            el._slDrawerTimer = setTimeout(done, Math.round(duration * 0.85) + 90);
            anim.onfinish = done;
            anim.oncancel = () => {
                if (el._slDrawerAnim === anim) el._slDrawerAnim = null;
                if (el._slDrawerTimer) { clearTimeout(el._slDrawerTimer); el._slDrawerTimer = null; }
            };
        }

        return shouldOpen;
    }

    /* ------------------------------------------------------------------
       5. SLFX.bindGhostBar(barEl, currentPct, colorMode)
       Capa trasera GPU "ghost trail" (daño/gasto ~420ms) y destello
       guía al subir (curación/XP/recarga) dentro del mismo track
       ------------------------------------------------------------------ */
    function _createGhostLayers(barEl, trackEl, mode) {
        const isCapsule = trackEl.classList.contains('sl-capsule-track');
        const isBoss = Boolean(trackEl.closest && trackEl.closest('#raid-boss-clash'));
        const posCls = isCapsule ? 'sl-ghost-in-capsule' : (isBoss ? 'sl-ghost-in-boss' : 'sl-ghost-in-bar');
        const cfg = GHOST_MODES[mode] || GHOST_MODES.cyan;

        if (window.getComputedStyle(trackEl).position === 'static') {
            trackEl.classList.add('sl-ghost-track');
        }
        barEl.classList.add('sl-ghost-fill');

        let ghostEl = trackEl.querySelector(':scope > .sl-ghost-trail');
        if (!ghostEl) {
            ghostEl = document.createElement('div');
            ghostEl.setAttribute('aria-hidden', 'true');
            trackEl.insertBefore(ghostEl, barEl);
        }
        ghostEl.className = `sl-ghost-layer sl-ghost-trail ${posCls}`;
        ghostEl.style.background = cfg.trail;

        let leadEl = trackEl.querySelector(':scope > .sl-ghost-lead');
        if (!leadEl) {
            leadEl = document.createElement('div');
            leadEl.setAttribute('aria-hidden', 'true');
            trackEl.insertBefore(leadEl, barEl);
        }
        leadEl.className = `sl-ghost-layer sl-ghost-lead ${posCls}`;
        leadEl.style.background = cfg.lead;
        leadEl.style.boxShadow = cfg.leadGlow;

        return { ghostEl, leadEl, isCapsule };
    }

    function bindGhostBar(barElOrSelector, currentPct, colorMode) {
        const barEl = _resolveEl(barElOrSelector);
        if (!barEl) return null;
        const trackEl = barEl.parentElement;
        if (!trackEl) return null;

        const pct = _clampPct(currentPct);
        const mode = _inferGhostMode(barEl, colorMode);
        const cfg = GHOST_MODES[mode] || GHOST_MODES.cyan;
        let state = _ghostStates.get(barEl);

        if (!state || !state.ghostEl.isConnected || state.ghostEl.parentElement !== trackEl || state.leadEl.parentElement !== trackEl) {
            const created = _createGhostLayers(barEl, trackEl, mode);
            state = {
                pct: pct,
                trailPct: pct,
                targetPct: pct,
                mode: mode,
                ghostEl: created.ghostEl,
                leadEl: created.leadEl,
                isCapsule: created.isCapsule,
                dropActive: false,
                dropStarted: false,
                dropRaf: null,
                dropTimer: null,
                leadRaf: null,
                leadTimer: null
            };
            state.ghostEl.style.transition = 'none';
            state.ghostEl.style.transform = _scaleTransform(pct / 100, state.isCapsule);
            state.ghostEl.style.opacity = '0';

            state.leadEl.style.transition = 'none';
            state.leadEl.style.transform = _scaleTransform(pct / 100, state.isCapsule);
            state.leadEl.style.opacity = '0';

            _ghostStates.set(barEl, state);
            return state;
        }

        if (state.mode !== mode) {
            state.mode = mode;
            state.ghostEl.style.background = cfg.trail;
            state.leadEl.style.background = cfg.lead;
            state.leadEl.style.boxShadow = cfg.leadGlow;
        }

        const scaleStr = _scaleTransform(pct / 100, state.isCapsule);

        if (_prefersReducedMotion() || document.hidden) {
            if (state.dropRaf) { cancelAnimationFrame(state.dropRaf); state.dropRaf = null; }
            if (state.dropTimer) { clearTimeout(state.dropTimer); state.dropTimer = null; }
            if (state.leadRaf) { cancelAnimationFrame(state.leadRaf); state.leadRaf = null; }
            if (state.leadTimer) { clearTimeout(state.leadTimer); state.leadTimer = null; }
            state.dropActive = false;
            state.dropStarted = false;
            state.pct = pct;
            state.trailPct = pct;
            state.targetPct = pct;
            state.ghostEl.style.transition = 'none';
            state.ghostEl.style.transform = scaleStr;
            state.ghostEl.style.opacity = '0';
            state.leadEl.style.transition = 'none';
            state.leadEl.style.transform = scaleStr;
            state.leadEl.style.opacity = '0';
            return state;
        }

        const prevPct = state.pct;
        if (Math.abs(pct - prevPct) < 0.01) {
            return state;
        }

        if (pct < prevPct) {
            // Bajada (daño HP / gasto MP / daño a jefe): la barra cae rápido y la estela tarda ~420 ms
            if (state.leadRaf) { cancelAnimationFrame(state.leadRaf); state.leadRaf = null; }
            if (state.leadTimer) { clearTimeout(state.leadTimer); state.leadTimer = null; }
            state.leadEl.style.transition = 'none';
            state.leadEl.style.opacity = '0';
            state.leadEl.style.transform = scaleStr;

            const dropGap = state.trailPct - pct;
            state.pct = pct;
            state.targetPct = pct;

            if (dropGap >= GHOST_DROP_MIN_GAP) {
                if (!state.dropActive) {
                    state.dropActive = true;
                    state.dropStarted = false;
                    state.ghostEl.style.transition = 'none';
                    state.ghostEl.style.transform = _scaleTransform(state.trailPct / 100, state.isCapsule);
                    state.ghostEl.style.opacity = '1';

                    state.dropRaf = requestAnimationFrame(() => {
                        state.dropRaf = null;
                        if (!state.dropActive) return;
                        state.dropStarted = true;
                        state.ghostEl.style.transition = `transform ${GHOST_TRAIL_DURATION_MS}ms ${GHOST_EASE} ${GHOST_HOLD_MS}ms, opacity ${GHOST_TRAIL_DURATION_MS}ms ease ${GHOST_HOLD_MS}ms`;
                        state.ghostEl.style.transform = _scaleTransform(state.targetPct / 100, state.isCapsule);
                        state.ghostEl.style.opacity = '0.88';
                    });
                } else if (state.dropStarted) {
                    state.ghostEl.style.transition = `transform ${GHOST_TRAIL_DURATION_MS}ms ${GHOST_EASE}, opacity ${GHOST_TRAIL_DURATION_MS}ms ease`;
                    state.ghostEl.style.transform = _scaleTransform(state.targetPct / 100, state.isCapsule);
                    state.ghostEl.style.opacity = '0.88';
                }

                if (state.dropTimer) clearTimeout(state.dropTimer);
                state.dropTimer = setTimeout(() => {
                    state.dropTimer = null;
                    state.dropActive = false;
                    state.dropStarted = false;
                    state.trailPct = state.targetPct;
                    state.ghostEl.style.transition = 'opacity 140ms ease';
                    state.ghostEl.style.opacity = '0';
                }, GHOST_HOLD_MS + GHOST_TRAIL_DURATION_MS + 35);
            }
            return state;
        }

        // Subida (curación / XP / recarga): destello guía primero y la barra principal corre a llenarlo
        const riseGap = pct - prevPct;
        if (state.dropRaf) { cancelAnimationFrame(state.dropRaf); state.dropRaf = null; }
        if (state.dropTimer) { clearTimeout(state.dropTimer); state.dropTimer = null; }
        state.dropActive = false;
        state.dropStarted = false;
        state.pct = pct;
        state.trailPct = pct;
        state.targetPct = pct;

        state.ghostEl.style.transition = 'none';
        state.ghostEl.style.transform = scaleStr;
        state.ghostEl.style.opacity = '0';

        if (riseGap >= GHOST_RISE_MIN_GAP) {
            if (state.leadRaf) { cancelAnimationFrame(state.leadRaf); state.leadRaf = null; }
            if (state.leadTimer) { clearTimeout(state.leadTimer); state.leadTimer = null; }

            state.leadEl.style.transition = 'none';
            state.leadEl.style.transform = scaleStr;
            state.leadEl.style.opacity = '0.92';

            state.leadRaf = requestAnimationFrame(() => {
                state.leadRaf = null;
                state.leadEl.style.transition = `opacity 380ms ${DRAWER_EASE}`;
                state.leadEl.style.opacity = '0';
            });

            state.leadTimer = setTimeout(() => {
                state.leadTimer = null;
                state.leadEl.style.opacity = '0';
            }, 430);
        } else {
            state.leadEl.style.transform = scaleStr;
        }

        return state;
    }

    /* ------------------------------------------------------------------
       6. FONDO AMBIENTAL INTELIGENTE (#sl-ambient-canvas)
       Máx. 22 partículas sutiles adaptadas al estado real del Cazador.
       Se detiene por completo con document.hidden o prefers-reduced-motion.
       ------------------------------------------------------------------ */
    const AMBIENT_MAX_PARTICLES = 22;
    const AMBIENT_MOODS = {
        calm: {
            count: 18,
            speedMin: 0.14,
            speedMax: 0.34,
            streak: false,
            primary: [125, 211, 252],
            accent: [0, 229, 255],
            accentChance: 0.28,
            alphaBase: 0.08,
            alphaSpan: 0.12
        },
        focus: {
            count: 20,
            speedMin: 0.42,
            speedMax: 0.78,
            streak: true,
            primary: [125, 211, 252],
            accent: [0, 229, 255],
            accentChance: 0.45,
            alphaBase: 0.09,
            alphaSpan: 0.15
        },
        shadow: {
            count: 20,
            speedMin: 0.16,
            speedMax: 0.42,
            streak: false,
            primary: [125, 211, 252],
            accent: [168, 85, 247],
            accentChance: 0.58,
            alphaBase: 0.08,
            alphaSpan: 0.16
        },
        danger: {
            count: 22,
            speedMin: 0.36,
            speedMax: 0.85,
            streak: false,
            primary: [125, 211, 252],
            accent: [255, 42, 85],
            accentChance: 0.46,
            alphaBase: 0.08,
            alphaSpan: 0.19
        }
    };

    const _ambient = {
        canvas: null,
        ctx: null,
        w: 0,
        h: 0,
        rafId: null,
        particles: [],
        mood: 'calm',
        lastMoodAt: 0,
        lastFrameAt: 0,
        resizeTimer: null
    };

    function _detectAmbientMood() {
        const player = (typeof p !== 'undefined' && p) ? p : null;
        if (!player) return 'calm';

        const now = Date.now();
        const maxHP = (typeof calculateHunterMaxHP === 'function')
            ? Math.max(1, calculateHunterMaxHP())
            : ((typeof global.calculateHunterMaxHP === 'function') ? Math.max(1, global.calculateHunterMaxHP()) : 100);
        const hp = Number.isFinite(player.hp) ? player.hp : maxHP;
        const sp = Number.isFinite(player.sp) ? player.sp : 100;
        const fatigue = 100 - sp;

        // 1. Alerta: Fatiga >= 80, Tenacidad (HP <= 30%), penalización o desangrado nocturno
        const nightBleed = Boolean(
            player.penaltyActive ||
            (global._nightBleedMpPerMin && global._nightBleedMpPerMin > 0)
        );
        if (nightBleed || fatigue >= 80 || (hp > 0 && hp <= maxHP * 0.30)) {
            return 'danger';
        }

        // 2. Sombra Activa / Sigilo
        const stealthOn = Boolean(player.stealthModeUntil && now < player.stealthModeUntil);
        const shadowOn = Array.isArray(player.equippedShadows) && player.equippedShadows.length > 0;
        if (stealthOn || shadowOn) {
            return 'shadow';
        }

        // 3. Modo Enfoque / Misión o Pomodoro activo
        const studyOn = Boolean(player.activeStudySession);
        const dungeonOn = Boolean(typeof activeDungeon !== 'undefined' && activeDungeon);
        const missionOn = Boolean(player.activeMissions && Object.keys(player.activeMissions).length > 0);
        if (studyOn || dungeonOn || missionOn) {
            return 'focus';
        }

        return 'calm';
    }

    function _spawnAmbientParticle(moodKey, randomY) {
        const cfg = AMBIENT_MOODS[moodKey] || AMBIENT_MOODS.calm;
        const isAccent = Math.random() < cfg.accentChance;
        const isBottomDanger = (moodKey === 'danger' && isAccent);
        const x = Math.random() * _ambient.w;
        const y = isBottomDanger
            ? (_ambient.h * (0.64 + Math.random() * 0.38))
            : (randomY ? Math.random() * _ambient.h : (_ambient.h + 8 + Math.random() * 24));
        const speed = cfg.speedMin + Math.random() * (cfg.speedMax - cfg.speedMin);
        const driftBase = moodKey === 'focus' ? 0.04 : (moodKey === 'danger' ? 0.24 : 0.14);

        return {
            x,
            y,
            vy: -speed,
            vx: (Math.random() - 0.5) * driftBase,
            size: isAccent && moodKey === 'shadow' ? (1.2 + Math.random() * 1.4) : (0.9 + Math.random() * 1.25),
            streakLen: cfg.streak ? (6 + Math.random() * 9) : 0,
            alpha: cfg.alphaBase + Math.random() * cfg.alphaSpan,
            phase: Math.random() * Math.PI * 2,
            rgb: isAccent ? cfg.accent : cfg.primary,
            isBottomDanger
        };
    }

    function _resizeAmbientCanvas() {
        const c = _ambient.canvas;
        if (!c) return;
        const dpr = Math.min(1.5, window.devicePixelRatio || 1);
        const w = Math.max(1, window.innerWidth || 360);
        const h = Math.max(1, window.innerHeight || 640);
        _ambient.w = w;
        _ambient.h = h;
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
        if (_ambient.ctx) {
            _ambient.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
    }

    function _ensureAmbientParticles(moodKey) {
        const cfg = AMBIENT_MOODS[moodKey] || AMBIENT_MOODS.calm;
        const targetCount = Math.min(AMBIENT_MAX_PARTICLES, cfg.count);
        while (_ambient.particles.length < targetCount) {
            _ambient.particles.push(_spawnAmbientParticle(moodKey, true));
        }
        if (_ambient.particles.length > targetCount) {
            _ambient.particles.length = targetCount;
        }
    }

    function _clearAmbientCanvas() {
        if (_ambient.ctx && _ambient.w && _ambient.h) {
            _ambient.ctx.clearRect(0, 0, _ambient.w, _ambient.h);
        }
    }

    function _ambientFrame(now) {
        if (document.hidden || _prefersReducedMotion() || !_ambient.canvas || !_ambient.ctx) {
            _ambient.rafId = null;
            _ambient.lastFrameAt = 0;
            if (_prefersReducedMotion()) _clearAmbientCanvas();
            return;
        }

        // Límite suave ~30 FPS para consumir casi cero batería en Android
        if (_ambient.lastFrameAt && (now - _ambient.lastFrameAt) < 30) {
            _ambient.rafId = requestAnimationFrame(_ambientFrame);
            return;
        }
        const dt = _ambient.lastFrameAt ? Math.min(2.4, (now - _ambient.lastFrameAt) / 16.67) : 1;
        _ambient.lastFrameAt = now;

        if (!now || (now - _ambient.lastMoodAt) > 1500) {
            _ambient.lastMoodAt = now;
            const nextMood = _detectAmbientMood();
            if (nextMood !== _ambient.mood) {
                _ambient.mood = nextMood;
                _ambient.particles = [];
                _ensureAmbientParticles(nextMood);
            }
        }

        const ctx = _ambient.ctx;
        const w = _ambient.w;
        const h = _ambient.h;
        ctx.clearRect(0, 0, w, h);

        const mood = _ambient.mood;
        for (let i = 0; i < _ambient.particles.length; i++) {
            const pt = _ambient.particles[i];
            pt.y += pt.vy * dt;
            pt.x += (pt.vx + (mood === 'focus' ? 0 : Math.sin(now * 0.0008 + pt.phase) * 0.05)) * dt;

            const topLimit = pt.isBottomDanger ? (h * 0.56) : -16;
            if (pt.y < topLimit || pt.x < -12 || pt.x > w + 12) {
                _ambient.particles[i] = _spawnAmbientParticle(mood, false);
                continue;
            }

            let pulseAlpha = pt.alpha * (0.78 + 0.22 * Math.sin(now * 0.002 + pt.phase));
            if (pt.isBottomDanger) {
                const edgeFade = Math.max(0, Math.min(1, (pt.y - h * 0.56) / (h * 0.22)));
                pulseAlpha *= edgeFade;
            }

            ctx.fillStyle = `rgba(${pt.rgb[0]}, ${pt.rgb[1]}, ${pt.rgb[2]}, ${pulseAlpha.toFixed(3)})`;
            if (pt.streakLen > 0) {
                ctx.fillRect(pt.x, pt.y, Math.max(0.9, pt.size * 0.72), pt.streakLen);
            } else {
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        _ambient.rafId = requestAnimationFrame(_ambientFrame);
    }

    function syncAmbientState(forceMoodRefresh) {
        if (!_ambient.canvas) {
            const c = document.getElementById('sl-ambient-canvas');
            if (!c || typeof c.getContext !== 'function') return;
            _ambient.canvas = c;
            _ambient.ctx = c.getContext('2d', { alpha: true });
            _resizeAmbientCanvas();
        }
        if (forceMoodRefresh) {
            const m = _detectAmbientMood();
            if (m !== _ambient.mood || _ambient.particles.length === 0) {
                _ambient.mood = m;
                _ambient.particles = [];
            }
            _ambient.lastMoodAt = performance.now();
        }
        if (document.hidden || _prefersReducedMotion()) {
            if (_ambient.rafId !== null) {
                cancelAnimationFrame(_ambient.rafId);
                _ambient.rafId = null;
            }
            _ambient.lastFrameAt = 0;
            if (_prefersReducedMotion()) _clearAmbientCanvas();
            return;
        }
        _ensureAmbientParticles(_ambient.mood);
        if (_ambient.rafId === null) {
            _ambient.lastFrameAt = 0;
            _ambient.rafId = requestAnimationFrame(_ambientFrame);
        }
    }

    function _initAmbientSystem() {
        syncAmbientState(true);
        document.addEventListener('visibilitychange', () => syncAmbientState(false));
        window.addEventListener('resize', () => {
            if (_ambient.resizeTimer) clearTimeout(_ambient.resizeTimer);
            _ambient.resizeTimer = setTimeout(() => {
                _resizeAmbientCanvas();
                syncAmbientState(false);
            }, 140);
        }, { passive: true });
        if (_reducedMotionMq && typeof _reducedMotionMq.addEventListener === 'function') {
            _reducedMotionMq.addEventListener('change', () => syncAmbientState(true));
        }
    }

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', _initAmbientSystem, { once: true });
        } else {
            _initAmbientSystem();
        }
    }

    /* ------------------------------------------------------------------
       7. SLFX.spawnFloatingText(containerEl, text, variant)
       Números flotantes limpios con arco de gravedad (WAAPI GPU)
       Variantes: normal (blanco), crit/block/parry/cyan, danger, gold/heal
       ------------------------------------------------------------------ */
    const MAX_ACTIVE_FLOAT_TEXTS = 18;
    let _activeFloatTexts = 0;

    function spawnFloatingText(containerEl, text, variant) {
        if (_prefersReducedMotion() || document.hidden) return false;
        const host = _resolveEl(containerEl);
        if (!host || !text) return false;
        if (_activeFloatTexts >= MAX_ACTIVE_FLOAT_TEXTS) return false;
        if (typeof document.documentElement.animate !== 'function') return false;

        const rect = host.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return false;

        const layer = _ensureFxLayer();
        if (!layer) return false;

        const v = String(variant || 'normal').toLowerCase();
        const isCritLike = (v === 'crit' || v === 'block' || v === 'parry' || v === 'cyan');
        const isDanger = (v === 'danger' || v === 'dmg' || v === 'red');
        const isHeal = (v === 'heal' || v === 'gold' || v === 'mp');

        const el = document.createElement('div');
        el.className = 'sl-fx-float-txt ' + (
            isCritLike ? 'is-crit' : (isDanger ? 'is-danger' : (isHeal ? 'is-heal' : 'is-normal'))
        );
        el.textContent = String(text);

        const jitterX = (Math.random() - 0.5) * Math.min(44, Math.max(12, rect.width * 0.28));
        const startX = rect.left + rect.width * 0.5 + jitterX;
        const startY = rect.top + Math.min(rect.height * 0.42, 28);
        const driftX = (Math.random() - 0.5) * 34;
        const peakY = isCritLike ? -34 : -26;
        const dropY = isCritLike ? -14 : -4;
        const dur = isCritLike ? 820 : 680;

        el.style.left = `${startX.toFixed(1)}px`;
        el.style.top = `${startY.toFixed(1)}px`;

        layer.appendChild(el);
        _activeFloatTexts++;

        const anim = el.animate([
            {
                transform: `translate3d(-50%, -50%, 0) scale(${isCritLike ? 0.65 : 0.78})`,
                opacity: 0
            },
            {
                transform: `translate3d(calc(-50% + ${(driftX * 0.35).toFixed(1)}px), calc(-50% + ${peakY}px), 0) scale(${isCritLike ? 1.18 : 1.05})`,
                opacity: 1,
                offset: 0.28
            },
            {
                transform: `translate3d(calc(-50% + ${(driftX * 0.72).toFixed(1)}px), calc(-50% + ${(peakY * 0.78).toFixed(1)}px), 0) scale(1)`,
                opacity: 0.96,
                offset: 0.62
            },
            {
                transform: `translate3d(calc(-50% + ${driftX.toFixed(1)}px), calc(-50% + ${dropY}px), 0) scale(0.92)`,
                opacity: 0
            }
        ], {
            duration: dur,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards'
        });

        const cleanup = (timer) => {
            if (el._slFxDone) return;
            el._slFxDone = true;
            if (timer) clearTimeout(timer);
            if (el.parentNode) el.parentNode.removeChild(el);
            _activeFloatTexts = Math.max(0, _activeFloatTexts - 1);
        };

        const fallbackTimer = setTimeout(() => cleanup(null), dur + 160);
        anim.onfinish = () => cleanup(fallbackTimer);
        anim.oncancel = () => cleanup(fallbackTimer);

        return true;
    }

    global.SLFX = {
        PALETTE,
        spawnEnergyShards,
        impactPulse,
        screenMicroShake,
        smoothToggleDrawer,
        bindGhostBar,
        spawnFloatingText,
        syncAmbientState,
        prefersReducedMotion: _prefersReducedMotion
    };
})(window);
