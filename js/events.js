/* ==========================================================================
   EVENTS.JS - MOTOR DE FISURAS RARAS (MÁX 1 DIARIA) Y PROVOCACIÓN DE IRON
   ========================================================================== */

let lastFissureCheck = 0;
let _fissureCountdownTimer = null;

function _clearFissureCountdown() {
    if (_fissureCountdownTimer) {
        clearInterval(_fissureCountdownTimer);
        _fissureCountdownTimer = null;
    }
}

function _startFissureCountdown(secondsTotal = 180) {
    _clearFissureCountdown();
    let rem = Math.max(1, Math.floor(secondsTotal));
    const renderVal = () => {
        let el = document.getElementById('fissure-countdown-val');
        if (!el) return;
        let mm = String(Math.floor(rem / 60)).padStart(2, '0');
        let ss = String(rem % 60).padStart(2, '0');
        el.textContent = `${mm}:${ss}`;
    };
    renderVal();
    _fissureCountdownTimer = setInterval(() => {
        rem--;
        if (rem <= 0) {
            _clearFissureCountdown();
            if (activeFissure) {
                activeFissure = null;
                if (typeof closeModal === "function") closeModal('fissure-modal');
                if (typeof systemNotify === "function") {
                    systemNotify("[ MISIÓN DE EMERGENCIA EXPIRADA ]: La anomalía se disipó antes de recibir respuesta.", "danger");
                }
            }
            return;
        }
        renderVal();
    }, 1000);
}

function checkFissureSpawn(forcedByIron = false) {
    if (!p || p.penaltyActive || (typeof activeDungeon !== 'undefined' && activeDungeon) || activeFissure) return;

    let now = Date.now();
    let todayKey = new Date().toDateString();

    if (!forcedByIron) {
        // 1. Tope estricto: Máximo 1 fisura sorpresa natural por día
        if (p.lastNaturalFissureDay === todayKey) return;

        // 2. Enfriamiento de 90 minutos reales entre chequeos de radar
        if (now - lastFissureCheck < 90 * 60000) return;
        lastFissureCheck = now;

        // 3. Probabilidad reducida drásticamente al 3.5% (Verdadera sorpresa)
        if (Math.random() > 0.035) return;

        p.lastNaturalFissureDay = todayKey;
        if (typeof saveData === "function") saveData();
    }

    const IRON_FLASH_MISSIONS = [
        { title: "Asalto Relámpago Físico (3 min)", desc: "Ejecuta 3 minutos de flexiones, sentadillas o estiramiento explosivo inmediato.", rank: "A", xp: 65, gold: 40, mins: 3 },
        { title: "Purga de Orden Táctico (3 min)", desc: "Despeja tu escritorio, cama o mochila durante 3 minutos sin distracciones.", rank: "A", xp: 60, gold: 40, mins: 3 },
        { title: "Guardia de Acero: Plancha y Enfoque (3 min)", desc: "Mantén 1 minuto de plancha o postura firme + 2 minutos de hidratación y orden rápido.", rank: "A", xp: 65, gold: 45, mins: 3 }
    ];

    let zoneKey = (p.currentZone && typeof fissureDB !== 'undefined' && fissureDB[p.currentZone]) ? p.currentZone : "Base";
    let pool = forcedByIron
        ? IRON_FLASH_MISSIONS
        : ((typeof fissureDB !== 'undefined' && fissureDB[zoneKey]) ? fissureDB[zoneKey] : [
            { title: "Enjambre de Insectos", desc: "Haz 15 flexiones o sentadillas inmediatamente para disipar la energía mágica.", rank: "E", xp: 50, gold: 25 }
        ]);

    let picked = pool[Math.floor(Math.random() * pool.length)];
    let goldMult = forcedByIron ? 3 : 1;
    let boostedXP = Math.round((picked.xp || 60) * 1.5);
    let boostedGold = Math.round((picked.gold || 30) * goldMult * 1.5);

    activeFissure = {
        title: forcedByIron ? `[MICRO-MISIÓN RELÁMPAGO 3 MIN // IRON] ${picked.title}` : picked.title,
        desc: picked.desc,
        rank: forcedByIron ? "A" : (picked.rank || "C"),
        xp: boostedXP,
        gold: boostedGold,
        mins: forcedByIron ? 3 : (picked.mins || 5),
        ironProtected: forcedByIron
    };

    let titleEl = document.getElementById('fissure-modal-title');
    if (titleEl) {
        titleEl.textContent = forcedByIron
            ? `MISIÓN DE EMERGENCIA // IRON`
            : `MISIÓN DE EMERGENCIA // RANGO ${activeFissure.rank}`;
    }
    let tagEl = document.getElementById('fissure-emergency-tag');
    if (tagEl) {
        tagEl.textContent = forcedByIron
            ? `[ AMENAZA INESPERADA DETECTADA // ORO x3 ]`
            : `[ AMENAZA INESPERADA DETECTADA // +50% RECOMPENSA ]`;
    }
    let descEl = document.getElementById('fissure-desc');
    if (descEl) {
        descEl.innerHTML = `<strong style="color:#00e5ff; display:block; margin-bottom:8px;">${activeFissure.title}</strong>${activeFissure.desc}<br><br><span style="color:#7dd3fc; font-size:0.9em; font-family:'Share Tech Mono', monospace;">RECOMPENSA MEJORADA: +${activeFissure.xp} XP | +${activeFissure.gold} G Base${forcedByIron ? ' (TRIPLE ORO)' : ''}</span>`;
    }

    if (typeof playSystemSound === "function") playSystemSound('kandiaru');
    if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) { try { navigator.vibrate([200, 100, 200]); } catch (e) {} }
    if (typeof openModal === "function") openModal('fissure-modal', true);
    _startFissureCountdown(180);
}

function acceptFissure() {
    _clearFissureCountdown();
    if (!activeFissure) return;
    let reward = {
        type: 'fissure',
        title: activeFissure.title || 'Misión de Emergencia',
        xp: activeFissure.xp,
        gold: activeFissure.gold,
        mins: activeFissure.mins || 3,
        timerMet: true
    };
    activeFissure = null;
    closeModal('fissure-modal', true, true);
    if (typeof openSealModal === "function") {
        openSealModal(reward);
    }
}

function postponeFissure() {
    _clearFissureCountdown();
    if (!activeFissure) return;
    p.activeEvent = {
        id: "fiss_" + Date.now(),
        title: activeFissure.title,
        desc: activeFissure.desc,
        xp: activeFissure.xp,
        gold: activeFissure.gold
    };
    activeFissure = null;
    closeModal('fissure-modal');
    saveData();
    if (typeof renderRoutine === "function") renderRoutine();
    if (typeof systemNotify === "function") {
        systemNotify("⚡ Misión de Emergencia sellada temporalmente en tu Tablón.", "gold");
    }
}

function fleeFissure() {
    _clearFissureCountdown();
    let wasIronProtected = activeFissure && activeFissure.ironProtected;
    let ironEquipped = p.equippedShadows && p.equippedShadows.includes('iron');

    activeFissure = null;
    closeModal('fissure-modal');

    if (wasIronProtected || ironEquipped) {
        systemNotify("🛡️ Iron golpeó su escudo y contuvo a las bestias mientras te retirabas. 0 SP perdidos.", "info");
    } else {
        p.sp = Math.max(0, p.sp - 10);
        saveData();
        if (typeof updateHUD === "function") updateHUD();
        systemNotify("Has huido de la Misión de Emergencia. Tu espíritu se debilita: -10 SP.", "danger");
    }
}
