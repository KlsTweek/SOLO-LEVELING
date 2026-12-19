/* ==========================================================================
   1. CATÁLOGO MAESTRO DE COMANDANTES E INFANTERÍA (MONARC_SYSTEM V0.1)
   ========================================================================== */
const COMMANDERS_META = {
    igris: {
        id: 'igris',
        name: 'Comandante Igris',
        title: 'Mariscal Rojo Sangriento',
        icon: '⚔️',
        color: '#00d2ff',
        accent: '#ff2a55',
        mpDrain: 62,
        activeCost: 240,
        activeName: 'Tajo del Caballero',
        reqText: 'Niv. 40 (Cambio de Clase)',
        passiveDesc: 'El Caballero del Enfoque: +20% EXP en sesiones de Focus y Academia, doble ganancia de MP en Cámara de Focus, las misiones de rutina NO cobran Fatiga (SP) al desplegarlas y ejecuta tajos automáticos en Choques de Jefe.',
        activeDesc: 'Tajo del Caballero: Si tienes una misión fija activa (no telemetría), reduce un 25% su tiempo requerido y activa Asalto del Caballero (60 min): +50% EXP al sellar tu próxima misión o sesión de Focus sin salirte de la app.'
    },
    tank: {
        id: 'tank',
        name: 'Tank',
        title: 'Alfa de los Osos de Hielo',
        icon: '🐻‍❄️',
        color: '#38bdf8',
        accent: '#e0f2fe',
        mpDrain: 260,
        activeCost: 230,
        activeName: 'Estampida del Cero Absoluto',
        reqText: 'Niv. 48 o Elfos de Hielo',
        passiveDesc: 'Genera automáticamente un Escudo Ártico visible en tu barra de HP (+35 🛡️ + 10 por nivel). En la noche bloquea el 100% de la quema de Oro y ancla tu vida en 25 HP.',
        activeDesc: 'Levanta un Escudo Ártico inmediato de +80 🛡️ en tu barra de HP, descarga -30 de FATIGA de tu anillo y retrasa +45 minutos el inicio del desgaste nocturno de hoy.'
    },
    iron: {
        id: 'iron',
        name: 'Iron',
        title: 'El Bastión de Acero Gigante',
        icon: '🛡️',
        color: '#a855f7',
        accent: '#38bdf8',
        mpDrain: 300,
        activeCost: 270,
        activeName: 'Grito de Provocación',
        reqText: 'Niv. 52 o STR 4.00',
        passiveDesc: 'El Bastión contra Días Malos: Absorbe el 80% del daño en Mazmorras y absorbe el 100% de tu primer [FALLÉ HOY] diario (0 HP perdido y mantiene intacta tu racha ese día, 1 uso diario).',
        activeDesc: 'Grito de Provocación: Descarga -35 de FATIGA, otorga 20 min de inmunidad total al daño e invoca de inmediato una Micro-Misión Relámpago de 3 minutos (física o de orden) con TRIPLE Oro.'
    },
    tusk: {
        id: 'tusk',
        name: 'Tusk (Kargalgan)',
        title: 'Gran Chamán de los Altos Orcos',
        icon: '🔥',
        color: '#ff2a55',
        accent: '#ffcc00',
        mpDrain: 340,
        activeCost: 600,
        activeName: 'Himno del Dragón de Fuego',
        reqText: 'Niv. 72 o Orbe de Avaricia',
        passiveDesc: 'Gravedad Cero: Reduce un 35% la FATIGA de todas las misiones, acelera 20% los relojes de mazmorra y permite desplegar hasta 2 misiones principales en paralelo sin bloqueo físico.',
        activeDesc: 'Himno del Dragón de Fuego: En Mazmorra incinera al instante la fase actual. Fuera de Mazmorra reduce a la mitad (50%) el tiempo requerido de todas tus misiones domésticas/secundarias de hoy manteniendo 100% EXP y Oro (o entrega +150 XP y +65 G si ya están completas).'
    },
    beru: {
        id: 'beru',
        name: 'Beru',
        title: 'Rey de las Hormigas de Jeju',
        icon: '🐜',
        color: '#d946ef',
        accent: '#00ffcc',
        mpDrain: 380,
        activeCost: 720,
        activeName: 'Velocidad del Rey — ¡Mi Rey!',
        reqText: 'Isla de Jeju o Niv. 90',
        passiveDesc: 'El Multiplicador de Maestría: Regenera +3 HP y -3 FATIGA/min en campo. Al completar un Día Perfecto o derrotar una Mazmorra / Jefe Pomodoro devora el núcleo otorgando +1 Punto de Atributo Libre (máx. 2/día) y prob. de +1 CM.',
        activeDesc: 'Velocidad del Rey — ¡Mi Rey!: Cura +60 HP, limpia tu FATIGA a 0, activa +50% EXP y +50% Oro por 60 min y añade +5 min a tu receso Pomodoro actual.'
    }
};

const INFANTRY_META = {
    soldiers: { id: 'soldiers', name: 'Soldados de Sombra', icon: '🗡️', cost: 1, goldCost: 180, max: 25, desc: 'Escuadrón de vanguardia: Reduce rotura de ítems (-1% c/u) y recolecta Oro en Expediciones de Legión.' },
    mages:    { id: 'mages',    name: 'Magos de Sombra',    icon: '🔮', cost: 2, goldCost: 280, max: 20, desc: '1ª Función: Sostienen el drenaje de tus Comandantes (+5 MP/min c/u). 2ª Función: Cuando tus sombras descansan, recargan tu barra de MP sola (+7.5 MP/min c/u).' },
    bears:    { id: 'bears',    name: 'Osos de Hielo',      icon: '🐾', cost: 2, goldCost: 260, max: 15, desc: 'Bestias de asedio: Aumentan tu Vida Máxima base en +5 HP c/u y extraen minerales raros en Expediciones.' },
    orcs:     { id: 'orcs',     name: 'Guerreros Altos Orcos', icon: '👹', cost: 3, goldCost: 350, max: 15, desc: 'Guardia pesada: Aumentan en +3 G el oro ganado en misiones físicas (STR) y multiplican el botín de Expedición.' },
    ants:     { id: 'ants',     name: 'Hormigas de Jeju',   icon: '🐜', cost: 3, goldCost: 380, max: 25, desc: 'Obreras reales: Cada 5 hormigas reducen en -1 la Fatiga de tus misiones y aceleran las Expediciones.' }
};
let currentShowcaseCmd = 'igris';

/* ==========================================================================
   3. CINEMÁTICA HOLOGRÁFICA A PANTALLA COMPLETA PARA HABILIDADES ACTIVAS
   ========================================================================== */
   
function playCommanderUltCinematic(cmdId, onComplete) {
    let meta = COMMANDERS_META[cmdId];
    if (!meta) {
        if (typeof onComplete === "function") onComplete();
        return;
    }

    let overlay = document.getElementById('commander-ult-overlay');
    let flash = document.getElementById('ult-bg-flash');
    let stage = document.getElementById('ult-stage-box');
    let nameEl = document.getElementById('ult-cmd-name');
    let titleEl = document.getElementById('ult-skill-title');
    let subEl = document.getElementById('ult-skill-sub');

    if (!overlay || !stage) {
        if (typeof onComplete === "function") onComplete();
        return;
    }

    flash.style.background = `radial-gradient(circle, ${meta.color}55 0%, ${meta.accent}22 60%, transparent 90%)`;
    nameEl.innerText = `🗣️ ¡SURGE! // ${meta.name.toUpperCase()}`;
    nameEl.style.color = meta.color;
    titleEl.innerText = meta.activeName;
    titleEl.style.textShadow = `0 0 25px ${meta.color}, 0 0 45px ${meta.accent}`;
    subEl.innerText = meta.activeDesc;

        stage.innerHTML = `
        <div class="ult-slash-beam" style="box-shadow: 0 0 25px ${meta.color}, 0 0 50px ${meta.accent};"></div>
        ${getCommanderSVG(cmdId, 'attack')}
    `;

    window._ultCinematicActive = true;
    document.body.classList.add('ult-cinematic-playing');
    overlay.style.display = 'flex';
    if (typeof playSystemSound === "function") playSystemSound('purple');
    if (navigator.vibrate) navigator.vibrate([80, 50, 180, 50, 250]);

    setTimeout(() => {
        overlay.style.display = 'none';
        window._ultCinematicActive = false;
        document.body.classList.remove('ult-cinematic-playing');
        if (typeof onComplete === "function") onComplete();
    }, 2200);
} 

/* ==========================================================================
   4. ESTRUCTURA DEL EJÉRCITO Y SELLO EXCLUSIVO DE ISLA DE JEJU (MIN BYUNG-GYU)
   ========================================================================== */
function ensureShadowStructure() {
    if (!p) return;
    if (!p.shadowArmy) p.shadowArmy = {};
    if (!p.shadowArmy.igris) p.shadowArmy.igris = { unlocked: false, level: 1, active: false };
    if (!p.shadowArmy.tank)  p.shadowArmy.tank  = { unlocked: false, level: 1, active: false, usesLeft: 2, cooldownUntil: null };
    if (!p.shadowArmy.iron)  p.shadowArmy.iron  = { unlocked: false, level: 1, active: false };
    if (!p.shadowArmy.tusk)  p.shadowArmy.tusk  = { unlocked: false, level: 1, active: false };
    if (!p.shadowArmy.beru)  p.shadowArmy.beru  = { unlocked: false, level: 1, active: false };
    if (!p.shadowArmy.min)   p.shadowArmy.min   = { unlocked: false, usedForever: false };

    if (!p.canonShadowLockV6) {
        p.canonShadowLockV6 = true;
        if ((p.level || 1) < 40 && !p.igrisExtractedCanon) {
            p.shadowArmy.igris.unlocked = false;
            p.shadowArmy.igris.active = false;
            if (Array.isArray(p.equippedShadows)) {
                p.equippedShadows = p.equippedShadows.filter(id => id !== 'igris');
            }
        }
    }

    if (!p.jejuCleared && !p.shadowArmy.min.usedForever) {
        p.shadowArmy.min.unlocked = false;
    } else if (p.jejuCleared) {
        p.shadowArmy.min.unlocked = true;
    }

    if (!Array.isArray(p.equippedShadows)) {
        p.equippedShadows = [];
    }
    if (!p.infantry) {
        p.infantry = { soldiers: 0, mages: 0, bears: 0, orcs: 0, ants: 0 };
    }
    if (!Array.isArray(p.titles)) p.titles = [];

    if (p.stats) {
        if (p.level >= 40) p.shadowArmy.igris.unlocked = true;
        if (p.level >= 48 || p.stats.str >= 3.8) p.shadowArmy.tank.unlocked = true;
        if (p.level >= 52 || p.stats.str >= 4.0) p.shadowArmy.iron.unlocked = true;
        if (p.level >= 72 || p.stats.int >= 4.5 || (typeof hasEquippedItem === "function" && hasEquippedItem('eq_w_kargalgan'))) {
            p.shadowArmy.tusk.unlocked = true;
        }
        if (p.jejuCleared || p.level >= 90) p.shadowArmy.beru.unlocked = true;
    }

    Object.keys(COMMANDERS_META).forEach(k => {
        if (p.shadowArmy[k] && p.shadowArmy[k].customName) {
            COMMANDERS_META[k].name = p.shadowArmy[k].customName;
        }
    });
}
function getEffectiveActiveCost(cmdId) {
    let meta = COMMANDERS_META[cmdId];
    if (!meta) return 300;
    let cost = meta.activeCost;
    let hasEq = (id) => (typeof hasEquippedItem === "function") ? hasEquippedItem(id) : false;
    if (cmdId === 'igris' && hasEq('eq_a1')) {
        cost = Math.max(100, cost - 110);
    }
    if (cmdId === 'tusk' && hasEq('eq_w_kargalgan')) {
        cost = Math.floor(cost * 0.65);
    }
    if (hasEq('eq_h_shadow')) {
        cost = Math.floor(cost * 0.75);
    }
    if (p && p.sovereignCritDiscount) {
        cost = Math.floor(cost * 0.5);
    }
    return cost;
}

function getIgrisNextGoldReward() {
    let todayKey = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr() : new Date().toDateString();
    if (!p || p.igrisGoldDay !== todayKey) return 75;
    let uses = p.igrisGoldUses || 0;
    const schedule = [75, 40, 25];
    return uses < schedule.length ? schedule[uses] : 0;
}

function getHoloLockSVG(size = 14, color = "currentColor") {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:-2px;"><rect x="4" y="11" width="16" height="10" rx="2" fill="rgba(15,23,42,0.85)"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.5" fill="${color}"/></svg>`;
}

function getCommanderDynamicText(cmdId) {
    ensureShadowStructure();
    let st = (p && p.shadowArmy && p.shadowArmy[cmdId]) ? p.shadowArmy[cmdId] : { level: 1 };
    let lvl = st.level || 1;
    let bonus = lvl - 1;

    if (cmdId === 'igris') {
        let clashDmg = 18 + (lvl * 4);
        return {
            passive: `Otorga <b style="color:#7dd3fc;">+20% EXP</b> en sesiones de Focus/Academia, <b style="color:#7dd3fc;">doble MP</b> en Cámara de Focus, tus misiones de rutina cuestan <b style="color:#7dd3fc;">0 Fatiga (SP)</b> al desplegarlas y en Choques de Jefe lanza tajos automáticos de <b style="color:#7dd3fc;">-${clashDmg} HP</b>.`,
            active: `Tajo del Caballero: Reduce <b style="color:#e0f2fe;">-25% el tiempo</b> de tu misión fija activa (no telemetría) y activa <b style="color:#e0f2fe;">+50% EXP</b> por 60 min al sellar tu próxima misión o Focus sin salirte de la app.`
        };
    }
    if (cmdId === 'tank') {
        let passiveShield = 35 + (lvl * 10);
        let activeShield = 80 + (bonus * 15);
        let fatRelief = Math.min(100, 30 + (bonus * 4));
        return {
            passive: `Mantiene una Barrera Ártica de hasta <b style="color:#7dd3fc;">+${passiveShield}</b>, bloquea la quema nocturna de Oro y ancla tu vida en <b style="color:#7dd3fc;">25 HP</b> (Máx. 2 noches antes de hibernar 24h).`,
            active: `Levanta un Escudo Ártico inmediato de <b style="color:#e0f2fe;">+${activeShield}</b> (Niv.${lvl}), descarga <b style="color:#e0f2fe;">-${fatRelief} de FATIGA</b> y retrasa +45 min el desgaste nocturno de hoy.`
        };
    }
    if (cmdId === 'iron') {
        let immMins = 20 + (bonus * 4);
        let fatRelief = Math.min(100, 35 + (bonus * 4));
        return {
            passive: `Absorbe el <b style="color:#7dd3fc;">80% del daño</b> en Mazmorras y absorbe el <b style="color:#7dd3fc;">100% de tu primer [FALLÉ HOY] diario</b> (<b style="color:#7dd3fc;">0 HP</b> perdido y racha intacta, 1 uso/día).`,
            active: `Descarga <b style="color:#e0f2fe;">-${fatRelief} de FATIGA</b>, da <b style="color:#e0f2fe;">${immMins} min de inmunidad al daño</b> e invoca de inmediato una Micro-Misión Relámpago de 3 min (física o de orden) con <b style="color:#e0f2fe;">TRIPLE Oro</b>.`
        };
    }
    if (cmdId === 'tusk') {
        let spDisc = Math.min(55, 35 + (bonus * 2));
        let fbXp = 150 + (bonus * 30);
        let fbGold = 65 + (bonus * 15);
        return {
            passive: `Gravedad Cero: Reduce <b style="color:#7dd3fc;">${spDisc}% la FATIGA</b> de todas las misiones, acelera <b style="color:#7dd3fc;">20% las mazmorras</b> y permite desplegar hasta <b style="color:#7dd3fc;">2 misiones principales en paralelo</b>.`,
            active: `En Mazmorra: Incinera la fase actual. Fuera de Mazmorra: Reduce <b style="color:#e0f2fe;">50% el tiempo</b> de todas tus misiones domésticas/secundarias de hoy manteniendo 100% EXP y Oro (o entrega <b style="color:#e0f2fe;">+${fbXp} XP y +${fbGold} G</b> si ya están completas).`
        };
    }
    if (cmdId === 'beru') {
        let aHeal = 60 + (bonus * 10);
        let cmPct = Math.min(75, 35 + (bonus * 5));
        return {
            passive: `Regenera <b style="color:#7dd3fc;">+3 HP y -3 FATIGA/min</b> en campo. Al completar un Día Perfecto o derrotar Mazmorra/Jefe Pomodoro otorga <b style="color:#7dd3fc;">+1 Punto de Atributo Libre</b> (máx. 2/día) y <b style="color:#7dd3fc;">${cmPct}% prob. de +1 CM</b>.`,
            active: `Velocidad del Rey (60m): Cura <b style="color:#e0f2fe;">+${aHeal} HP</b>, limpia tu <b style="color:#e0f2fe;">FATIGA a 0</b>, activa <b style="color:#e0f2fe;">+50% EXP y +50% Oro</b> y añade +5 min al receso Pomodoro actual.`
        };
    }
    return { passive: COMMANDERS_META[cmdId].passiveDesc, active: COMMANDERS_META[cmdId].activeDesc };
}

function getMaxShadowSlots() {
    if (!p || !p.stats) return 1;
    let slots = 1;
    let sumStats = Math.floor((p.stats.str + p.stats.int) * 10);
    // Balance Canon: Ranura 2 en Nivel 45 (o STR+INT >= 500) | Ranura 3 en Nivel 75 + INT 4.50
    if (p.level >= 45 || sumStats >= 500) slots = 2;
    if (p.level >= 75 && p.stats.int >= 4.5) slots = 3;
    p.shadowSlots = slots;
    return slots;
}
function recallAllShadows() {
    ensureShadowStructure();
    if (!p.equippedShadows || p.equippedShadows.length === 0) {
        systemNotify("🌑 Todas tus sombras ya se encuentran en reposo (0 MP/m).", "info");
        return;
    }
    p.equippedShadows = [];
    Object.keys(p.shadowArmy).forEach(k => {
        if (p.shadowArmy[k] && typeof p.shadowArmy[k] === 'object') {
            p.shadowArmy[k].active = false;
        }
    });
    saveData();
    if (typeof updateHUD === "function") updateHUD();
    if (typeof renderClashShadowButtons === "function") renderClashShadowButtons();
    if (typeof renderMiniArenaUnits === "function") renderMiniArenaUnits();
    systemNotify("🌑 Tus Comandantes han regresado a tu sombra. Drenaje de Maná detenido (0 MP/m).", "purple");
}

function selectShowcaseCommander(cmdId) {
    if (currentShowcaseCmd !== cmdId) {
        window._pendingThroneEmerge = cmdId;
    }
    currentShowcaseCmd = cmdId;
    renderShadowSanctuary();
}

/* ==========================================================================
   5. MOTOR DE EVALUACIÓN DE MISIÓN DE 1 TOQUE (OJO DE KANDIARU Y BITÁCORA OPCIONAL)
   ========================================================================== */
function getRankSCritChance() {
    if (!p) return 0.10;
    let hasEq = (id) => (typeof hasEquippedItem === "function") ? hasEquippedItem(id) : false;
    if (hasEq("eq_w_kamish")) return 1.0;
    if (p.autoCritSealCharges && p.autoCritSealCharges > 0) return 1.0;

    let agiVal = (p.stats && p.stats.agi) ? p.stats.agi : 1.0;
    let dagLvl = (p.hunterSkills && p.hunterSkills.dagger_mastery) ? (p.hunterSkills.dagger_mastery.lvl || 1) : 1;
    let igrisEquipped = p.equippedShadows && p.equippedShadows.includes('igris');

    let chance = 0.10 + Math.min(0.16, Math.max(0, (agiVal - 1) * 0.02)) + (dagLvl * 0.015);
    if (igrisEquipped) chance += 0.15;
    if (hasEq("eq_w_kim")) chance += 0.12;
    if (hasEq("eq_g_high")) chance += 0.15;
    if (hasEq("eq_w_baruka")) chance += 0.20;
    if (hasEq("eq_a_gloves_c")) chance += 0.10;
    if (p.nextSealCritBonus && p.nextSealCritBonus > 0) chance += p.nextSealCritBonus;

    return Math.min(1.0, Math.max(0, chance));
}
window.getRankSCritChance = getRankSCritChance;

function isIronBlockingFailureToday() {
    if (!p) return false;
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr() : new Date().toDateString();
    let ironActive = (p.equippedShadows && p.equippedShadows.includes('iron')) ||
                     (p.shadowArmy && p.shadowArmy.iron && p.shadowArmy.iron.active);
    let ironImmune = !!(p.ironImmunityUntil && Date.now() < p.ironImmunityUntil);
    let usedToday = (p.ironDailySaveDay === currentDayStr || p.ironFailBlockDay === currentDayStr);
    return (ironActive && !usedToday) || ironImmune;
}

function getOptionalBitacoraPresets(reward) {
    let presets = ['Objetivo cumplido hoy', 'Directiva completada con enfoque'];
    if (!reward) return presets;
    let id = reward.id || '';
    if (id.startsWith('sched_')) {
        presets = ['Asistencia y apuntes de clase', 'Repaso y ejercicios vistos'];
    } else if (id === 'm_workout') {
        presets = ['Flexiones y rutina matutina', 'Entrenamiento de fuerza completo'];
    } else if (id === 'm_phys') {
        presets = ['Revisión de cadena y frenos', 'Chequeo de aceite y luces'];
    } else if (id === 'm_clean') {
        presets = ['Cuarto ordenado y mochila lista', 'Cama tendida y escritorio limpio'];
    } else if (id.includes('traffic')) {
        presets = ['Tránsito Los Chorros superado', 'Ruta completada sin incidentes'];
    } else if (id === 'm_work') {
        presets = ['Jornada laboral completada', 'Operaciones del turno cerradas'];
    } else if (id === 'm_creative') {
        presets = ['Avance de edición / dibujo', 'Práctica de guion y doblaje'];
    } else if (reward.type === 'study') {
        presets = ['Sesión de Focus sin distracciones', 'Repaso cognitivo completado'];
    }

    if (p && Array.isArray(p.honorLogs)) {
        let lastForId = p.honorLogs.find(l => l.id === (reward.id || reward.type));
        if (lastForId && lastForId.note && !presets.includes(lastForId.note)) {
            presets.unshift(lastForId.note);
        }
    }
    return presets.slice(0, 3);
}

window.toggleOptionalBitacora = function(forceOpen = null) {
    let wrap = document.getElementById('sl-optional-bitacora-wrap');
    let btn = document.getElementById('btn-toggle-bitacora');
    if (!wrap) return;
    let isCurrentlyOpen = wrap.dataset.slDrawerOpen === '1' || (wrap.dataset.slDrawerOpen !== '0' && wrap.style.display !== 'none');
    let willShow = (forceOpen !== null) ? !!forceOpen : !isCurrentlyOpen;
    if (window.SLFX && typeof window.SLFX.smoothToggleDrawer === 'function') {
        window.SLFX.smoothToggleDrawer(wrap, willShow, { duration: 220 });
    } else {
        wrap.style.display = willShow ? 'block' : 'none';
    }
    if (btn) {
        btn.textContent = willShow ? '− Nota' : '+ Nota';
        btn.classList.toggle('is-active', willShow);
    }
    if (willShow) {
        let inp = document.getElementById('sl-honor-proof-input');
        if (inp) inp.focus();
    }
};

function captureOptionalBitacoraNote() {
    if (!pendingReward) return;
    let inp = document.getElementById('sl-honor-proof-input');
    if (inp) {
        let val = (inp.value || '').trim();
        if (val.length > 0) {
            pendingReward.honorNote = val;
        }
    }
}

function recordHonorNoteIfPresent(notePrefix = '') {
    if (!pendingReward || !p || !pendingReward.honorNote) return;
    let cleanNote = String(pendingReward.honorNote).trim();
    if (!cleanNote) return;
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr() : new Date().toDateString();
    if (!Array.isArray(p.honorLogs)) p.honorLogs = [];
    let tStamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    p.honorLogs.unshift({
        date: currentDayStr,
        time: tStamp,
        id: pendingReward.id || pendingReward.type,
        note: notePrefix ? `${notePrefix} ${cleanNote}` : cleanNote
    });
    if (p.honorLogs.length > 35) p.honorLogs = p.honorLogs.slice(0, 35);
}

function populateMissionEvaluationModal() {
    ensureShadowStructure();
    if (!pendingReward || !p) return;

    let now = Date.now();
    let hasEq = (id) => (typeof hasEquippedItem === "function") ? hasEquippedItem(id) : false;

    let mObj = null;
    if (pendingReward.type === 'routine' && pendingReward.id) {
        let todayList = (typeof getTodayMissions === 'function') ? getTodayMissions() : [];
        mObj = todayList.find(x => x.id === pendingReward.id) ||
               ((typeof baseMissions !== 'undefined') ? baseMissions.find(x => x.id === pendingReward.id) : null);
    }

    let isTelem = !!(pendingReward.isTelemetry || (mObj && typeof isTelemetryMission === 'function' && isTelemetryMission(mObj)));
    let missionTitle = pendingReward.title || (mObj ? mObj.title : 'Directiva del Sistema');
    let typeTag = '[ DIRECTIVA DEL SISTEMA ]';

    if (pendingReward.type === 'penalty') {
        missionTitle = pendingReward.title || 'Directiva de Supervivencia';
        typeTag = '[ ZONA DE PENALIZACIÓN ]';
    } else if (pendingReward.type === 'return_warmup') {
        missionTitle = pendingReward.title || 'Calentamiento de Recalibración (5 min)';
        typeTag = '[ PROTOCOLO DE RETORNO // OPCIONAL ]';
    } else if (pendingReward.type === 'study') {
        missionTitle = pendingReward.title || `Cámara de Focus (${pendingReward.mins || 25} min)`;
        typeTag = '[ CÁMARA DE FOCUS // INMERSIÓN ]';
    } else if (pendingReward.type === 'boss') {
        let bObj = (p.bosses && p.bosses[pendingReward.idx]) ? p.bosses[pendingReward.idx] : null;
        missionTitle = pendingReward.title || (bObj ? bObj.title : 'Amenaza Personal');
        typeTag = '[ AMENAZA PERSONAL // POMODORO ]';
    } else if (pendingReward.type === 'daily_event') {
        missionTitle = pendingReward.title || (p.activeEvent && p.activeEvent.title) || 'Incursión Sorpresa';
        typeTag = '[ ANOMALÍA INESPERADA ]';
    } else if (pendingReward.type === 'fissure') {
        missionTitle = pendingReward.title || 'Fisura Dimensional';
        typeTag = '[ FISURA DE EMERGENCIA ]';
    } else if (pendingReward.type === 'routine') {
        typeTag = isTelem ? '[ TELEMETRÍA SINCRONIZADA ]' : '[ DIRECTIVA DE RUTINA DIARIA ]';
    }
    pendingReward.title = missionTitle;

    // Cálculo de vista previa de recompensas Rango S
    let igrisActive = p.equippedShadows && p.equippedShadows.includes('igris');
    let igrisBuff = igrisActive ? 1 + ((p.shadowArmy.igris.level || 1) * 0.04) : 1;
    let isFocusOrAcademy = (pendingReward.type === 'study' || (pendingReward.id && pendingReward.id.startsWith('sched_')));
    let igrisFocusXpMult = (igrisActive && isFocusOrAcademy) ? 1.20 : 1.0;
    let igrisAssaultMult = (p.igrisAssaultUntil && now < p.igrisAssaultUntil && (pendingReward.type === 'routine' || pendingReward.type === 'study')) ? 1.50 : 1.0;
    let beruXpMult = (p.beruSpeedUntil && now < p.beruSpeedUntil) ? 1.50 : 1.0;

    let rankSXpMult = 1.0;
    if (hasEq("eq_w_kamish")) rankSXpMult *= 1.15;
    if (p.equippedShadows && p.equippedShadows.includes('tusk')) rankSXpMult *= 1.15;
    if (p.rankSXpBonusCharges && p.rankSXpBonusCharges > 0) rankSXpMult *= 1.15;

    let voidMult = (p.voidXpBuffUntil && now < p.voidXpBuffUntil) ? 2.0 : 1.0;
    if (p._arcPrismUntil && now < p._arcPrismUntil) voidMult *= 1.5;
    if (p._arcEclipseActive && now < p._arcEclipseActive) voidMult *= 2.5;
    if (p.circadianXpBuffUntil && now < p.circadianXpBuffUntil) voidMult *= 1.10;
    if (p.demonBloodUntil && now < p.demonBloodUntil) voidMult *= 1.25;
    let copperFocusMult = (pendingReward.type === 'study' && hasEq("eq_acc_copper")) ? 1.25 : 1.0;
    let hasWolfTitle = Array.isArray(p.titles) && p.titles.some(t => t.id === 't_wolf_slayer');
    let wolfStudyXpMult = (pendingReward.type === 'study' && hasWolfTitle) ? 1.05 : 1.0;

    let streakMult = (typeof getStreakXpMultiplier === "function") ? getStreakXpMultiplier() : 1.0;
    let previewXP = Math.floor((pendingReward.xp || 0) * igrisBuff * igrisFocusXpMult * igrisAssaultMult * beruXpMult * rankSXpMult * voidMult * copperFocusMult * wolfStudyXpMult * streakMult);

    let previewGold = 0;
    if ((p.starStreamNext || (p.starStreamCharges && p.starStreamCharges > 0)) && (pendingReward.gold || 0) > 0) {
        previewGold = Math.floor((pendingReward.gold || 0) * 3 * igrisBuff) + 90;
    } else {
        let beruGoldMult = (p.beruSpeedUntil && now < p.beruSpeedUntil) ? 1.50 : 1.0;
        let wolfGoldMult = hasEq("eq_acc_wolf") ? 1.15 : 1.0;
        let taxRate = (p._arcGildedUntil && now < p._arcGildedUntil) ? 1.0 : GOLD_NERF;
        previewGold = Math.floor((pendingReward.gold || 0) * igrisBuff * beruGoldMult * wolfGoldMult * taxRate);
    }
    let availOrcs = (typeof getAvailableInfantryCount === "function") ? getAvailableInfantryCount('orcs') : 0;
    if (pendingReward.stat === 'str' && availOrcs > 0) {
        previewGold += Math.floor(availOrcs * (hasEq("eq_acc_metus") ? 4.5 : 3));
    }
    if (pendingReward.id && pendingReward.id.includes('traffic') && hasEq("eq_a_serpento")) previewGold += 35;
    if (pendingReward.type === 'routine' && hasEq("eq_acc_silver")) previewGold += 25;

    let previewMP = (pendingReward.type === 'study') ? ((pendingReward.mins === 25) ? 110 : 35) : 25;
    if (pendingReward.type === 'study' && igrisActive) previewMP *= 2;
    if (pendingReward.type === 'study' && hasWolfTitle) previewMP = Math.floor(previewMP * 1.40);
    if (hasEq("eq_w_scythe")) previewMP += 250;
    if (pendingReward.type === 'study' && hasEq("eq_acc_copper")) previewMP += 120;
    if (pendingReward.type === 'study' && p.sageTeaFocusMp) previewMP += 180;

    let nameEl = document.getElementById('eval-mission-name');
    let rewRowEl = document.getElementById('eval-mission-rewards');
    let critHintEl = document.getElementById('eval-crit-hint');

    if (nameEl) nameEl.textContent = missionTitle;

    if (rewRowEl) {
        if (pendingReward.type === 'penalty') {
            rewRowEl.innerHTML = `
                <span class="sl-eval-rew-pill">+35 HP · +50 SP</span>
                <span class="sl-eval-rew-pill">Libera penalización</span>
            `;
        } else {
            let pills = [];
            if (previewXP > 0) pills.push(`<span class="sl-eval-rew-pill">+${previewXP} XP</span>`);
            if (previewGold > 0) pills.push(`<span class="sl-eval-rew-pill">+${previewGold} G</span>`);
            pills.push(`<span class="sl-eval-rew-pill">+${previewMP} MP</span>`);
            if (pendingReward.stat) {
                const statNames = { str: 'STR', int: 'INT', agi: 'AGI' };
                pills.push(`<span class="sl-eval-rew-pill">+0.05 ${statNames[pendingReward.stat] || pendingReward.stat.toUpperCase()}</span>`);
            }
            rewRowEl.innerHTML = pills.join('');
        }
    }

    let critChancePct = Math.round(getRankSCritChance() * 100);
    if (critHintEl) {
        if (pendingReward.type !== 'penalty' && critChancePct > 0) {
            critHintEl.style.display = 'block';
            let extraXpTag = rankSXpMult > 1.0 ? ` · +${Math.round((rankSXpMult - 1) * 100)}% XP` : '';
            critHintEl.textContent = critChancePct >= 100
                ? `Crítico 100% garantizado${extraXpTag}`
                : `Crítico ${critChancePct}%${extraXpTag}`;
        } else {
            critHintEl.style.display = 'none';
        }
    }

    let isInstantMode = !(pendingReward.type === 'routine' && pendingReward.timerMet === false);
    let kandiaruSubEl = document.getElementById('eval-kandiaru-sub');
    let secondaryRowEl = document.getElementById('eval-secondary-row');
    let startTimerBtn = document.getElementById('btn-eval-start-timer');
    let metaSEl = document.getElementById('eval-meta-s');
    let metaCEl = document.getElementById('eval-meta-c');
    let metaFailEl = document.getElementById('eval-meta-fail');

    if (kandiaruSubEl) {
        if (pendingReward.type === 'penalty') {
            kandiaruSubEl.textContent = 'Directiva de supervivencia lista';
        } else if (isInstantMode) {
            if (pendingReward.type === 'routine' && isTelem) {
                kandiaruSubEl.textContent = `Telemetría · ${pendingReward.realMins || pendingReward.mins || 1} min`;
            } else if (pendingReward.type === 'routine') {
                kandiaruSubEl.textContent = 'Cronómetro cumplido';
            } else {
                kandiaruSubEl.textContent = 'Objetivo verificado';
            }
        } else if (!pendingReward.wasDeployed) {
            kandiaruSubEl.textContent = 'Sin cronómetro · Evaluación honesta';
        } else {
            kandiaruSubEl.textContent = `Reloj ${pendingReward.elapsedMins || 0}/${pendingReward.reqMins || pendingReward.mins || 15} min · Evaluación honesta`;
        }
    }

    if (metaSEl) {
        metaSEl.textContent = pendingReward.type === 'penalty' ? 'Sellar penalización' : 'Completo';
    }

    if (secondaryRowEl) {
        secondaryRowEl.style.display = (pendingReward.type === 'routine') ? 'grid' : 'none';
    }

    if (pendingReward.type === 'routine') {
        let ironBlocks = isIronBlockingFailureToday();
        if (metaCEl) metaCEl.textContent = '40% XP · 0 G · Racha ok';
        if (metaFailEl) metaFailEl.textContent = ironBlocks ? 'Iron bloquea' : '-8 HP';
    }

    if (startTimerBtn) {
        let showStartTimer = (pendingReward.type === 'routine' && !pendingReward.timerMet && !pendingReward.wasDeployed && Boolean(pendingReward.id));
        startTimerBtn.style.display = showStartTimer ? 'inline-flex' : 'none';
    }

    // Botón opcional de Igris (solo si está equipado y aún no tiene 100% de crítico garantizado)
    let igrisBtn = document.getElementById('btn-igris-slash');
    if (igrisBtn) {
        let igrisEquipped = p.equippedShadows && p.equippedShadows.includes('igris');
        let cost = getEffectiveActiveCost('igris');
        igrisBtn.innerText = `⚔️ ${COMMANDERS_META.igris.name.toUpperCase()} · CRÍTICO 100% (-${cost} MP)`;
        igrisBtn.style.display = (igrisEquipped && critChancePct < 100 && pendingReward.type !== 'penalty') ? 'block' : 'none';
    }

    // Reiniciar sección de nota 100% opcional de Bitácora
    let inp = document.getElementById('sl-honor-proof-input');
    if (inp) inp.value = pendingReward.honorNote || '';
    let noteWrap = document.getElementById('sl-optional-bitacora-wrap');
    let noteBtn = document.getElementById('btn-toggle-bitacora');
    if (noteWrap) {
        noteWrap.style.display = 'none';
        noteWrap.dataset.slDrawerOpen = '0';
    }
    if (noteBtn) {
        noteBtn.textContent = '+ Nota';
        noteBtn.classList.remove('is-active');
    }

    let chipsContainer = document.getElementById('sl-optional-bitacora-chips');
    if (chipsContainer) {
        let presets = getOptionalBitacoraPresets(pendingReward);
        chipsContainer.innerHTML = presets.map(txt => {
            let safe = txt.replace(/'/g, "\\'").replace(/"/g, '&quot;');
            return `<span class="sl-honor-chip" onclick="let i=document.getElementById('sl-honor-proof-input'); if(i){ i.value='${safe}'; i.focus(); }">${txt}</span>`;
        }).join('');
    }
}

/* ==========================================================================
   5B. OJO DE KANDIARU REACTIVO + COREOGRAFÍA DE CONFIRMACIÓN (SLFX)
   ========================================================================== */
const _kandiaruEye = {
    active: false,
    blinkTimer: null,
    scanTimer: null,
    openAnim: null,
    scanAnim: null,
    blinkAnim: null,
    handlers: [],
    currentMood: 'neutral',
    confirmLock: false
};

function _isEyeReducedMotion() {
    if (window.SLFX && typeof window.SLFX.prefersReducedMotion === 'function') {
        return window.SLFX.prefersReducedMotion();
    }
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function _setKandiaruMood(mood) {
    const wrap = document.getElementById('sl-kandiaru-eye-wrap');
    if (!wrap) return;
    const next = mood || 'neutral';
    _kandiaruEye.currentMood = next;
    wrap.setAttribute('data-eye-mood', next);
}

function _setKandiaruGaze(gx, gy) {
    const gazeEl = document.getElementById('sl-eye-gaze');
    if (!gazeEl) return;
    if (_kandiaruEye.scanAnim) {
        try { _kandiaruEye.scanAnim.cancel(); } catch (_) {}
        _kandiaruEye.scanAnim = null;
    }
    const maxX = 11.5;
    const maxY = 5.5;
    const x = Math.max(-maxX, Math.min(maxX, gx));
    const y = Math.max(-maxY, Math.min(maxY, gy));
    gazeEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
}

function _lookAtPoint(clientX, clientY) {
    const svg = document.getElementById('sl-kandiaru-eye-svg');
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    const norm = Math.min(1, dist / 150);
    _setKandiaruGaze((dx / dist) * 11 * norm, (dy / dist) * 5.2 * norm);
}

function _lookAtElement(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width && !rect.height) return;
    _lookAtPoint(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5);
}

function _scheduleKandiaruBlink() {
    if (!_kandiaruEye.active || _isEyeReducedMotion()) return;
    if (_kandiaruEye.blinkTimer) clearTimeout(_kandiaruEye.blinkTimer);
    const delay = 2600 + Math.floor(Math.random() * 3200);
    _kandiaruEye.blinkTimer = setTimeout(() => {
        if (!_kandiaruEye.active) return;
        if (document.hidden) {
            _scheduleKandiaruBlink();
            return;
        }
        const blinkEl = document.getElementById('sl-eye-blink');
        if (blinkEl && typeof blinkEl.animate === 'function') {
            const doDouble = Math.random() < 0.18;
            const kf = doDouble
                ? [
                    { transform: 'scaleY(1)' },
                    { transform: 'scaleY(0.05)', offset: 0.2 },
                    { transform: 'scaleY(1)', offset: 0.44 },
                    { transform: 'scaleY(0.08)', offset: 0.72 },
                    { transform: 'scaleY(1)' }
                ]
                : [
                    { transform: 'scaleY(1)' },
                    { transform: 'scaleY(0.04)', offset: 0.45 },
                    { transform: 'scaleY(1)' }
                ];
            if (_kandiaruEye.blinkAnim) {
                try { _kandiaruEye.blinkAnim.cancel(); } catch (_) {}
            }
            _kandiaruEye.blinkAnim = blinkEl.animate(kf, {
                duration: doDouble ? 340 : 175,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'none'
            });
        }
        _scheduleKandiaruBlink();
    }, delay);
}

function stopKandiaruEye() {
    _kandiaruEye.active = false;
    _kandiaruEye.confirmLock = false;
    if (_kandiaruEye.blinkTimer) { clearTimeout(_kandiaruEye.blinkTimer); _kandiaruEye.blinkTimer = null; }
    if (_kandiaruEye.scanTimer) { clearTimeout(_kandiaruEye.scanTimer); _kandiaruEye.scanTimer = null; }
    ['openAnim', 'scanAnim', 'blinkAnim'].forEach(k => {
        if (_kandiaruEye[k]) {
            try { _kandiaruEye[k].cancel(); } catch (_) {}
            _kandiaruEye[k] = null;
        }
    });
    for (let i = 0; i < _kandiaruEye.handlers.length; i++) {
        const h = _kandiaruEye.handlers[i];
        h.el.removeEventListener(h.evt, h.fn, h.opts);
    }
    _kandiaruEye.handlers = [];
    _setKandiaruMood('neutral');
    const gazeEl = document.getElementById('sl-eye-gaze');
    if (gazeEl) gazeEl.style.transform = 'translate3d(0px, 0px, 0)';
}
window.stopKandiaruEye = stopKandiaruEye;

function startKandiaruEye() {
    stopKandiaruEye();
    const modal = document.getElementById('confirm-modal');
    const wrap = document.getElementById('sl-kandiaru-eye-wrap');
    const apertureEl = document.getElementById('sl-eye-aperture');
    const gazeEl = document.getElementById('sl-eye-gaze');
    if (!modal || !wrap) return;

    _kandiaruEye.active = true;
    _setKandiaruMood('neutral');
    if (gazeEl) gazeEl.style.transform = 'translate3d(0px, 0px, 0)';

    const reduced = _isEyeReducedMotion();

    if (!reduced && apertureEl && typeof apertureEl.animate === 'function') {
        _kandiaruEye.openAnim = apertureEl.animate([
            { transform: 'scaleY(0.03)', opacity: 0.2 },
            { transform: 'scaleY(0.03)', opacity: 0.55, offset: 0.16 },
            { transform: 'scaleY(1.04)', opacity: 1, offset: 0.78 },
            { transform: 'scaleY(1)', opacity: 1 }
        ], {
            duration: 320,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'none'
        });

        _kandiaruEye.scanTimer = setTimeout(() => {
            if (!_kandiaruEye.active || !gazeEl || typeof gazeEl.animate !== 'function') return;
            _kandiaruEye.scanAnim = gazeEl.animate([
                { transform: 'translate3d(0px, 0px, 0)' },
                { transform: 'translate3d(-7.5px, 0px, 0)', offset: 0.32 },
                { transform: 'translate3d(7.5px, 0px, 0)', offset: 0.72 },
                { transform: 'translate3d(0px, 0px, 0)' }
            ], {
                duration: 680,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'none'
            });
            _kandiaruEye.scanAnim.onfinish = () => { _kandiaruEye.scanAnim = null; };
        }, 310);

        _scheduleKandiaruBlink();
    }

    const bind = (el, evt, fn, opts) => {
        if (!el) return;
        el.addEventListener(evt, fn, opts);
        _kandiaruEye.handlers.push({ el, evt, fn, opts });
    };

    const content = modal.querySelector('.sl-eval-modal-box') || modal;
    const onPointerMove = (e) => {
        if (!_kandiaruEye.active || _kandiaruEye.confirmLock || reduced) return;
        const targetBtn = e.target && e.target.closest ? e.target.closest('[data-eye-target]') : null;
        if (targetBtn) {
            _setKandiaruMood(targetBtn.getAttribute('data-eye-target'));
        } else {
            _setKandiaruMood('neutral');
        }
        _lookAtPoint(e.clientX, e.clientY);
    };
    const onPointerLeave = () => {
        if (!_kandiaruEye.active || _kandiaruEye.confirmLock) return;
        _setKandiaruMood('neutral');
        _setKandiaruGaze(0, 0);
    };
    bind(content, 'pointermove', onPointerMove, { passive: true });
    bind(content, 'mouseleave', onPointerLeave, { passive: true });

    const targetBtns = content.querySelectorAll('[data-eye-target]');
    for (let i = 0; i < targetBtns.length; i++) {
        const btn = targetBtns[i];
        const mood = btn.getAttribute('data-eye-target') || 'neutral';
        const reactBtn = (e) => {
            if (!_kandiaruEye.active || _kandiaruEye.confirmLock) return;
            _setKandiaruMood(mood);
            if (!reduced) {
                if (e && e.touches && e.touches[0]) {
                    _lookAtPoint(e.touches[0].clientX, e.touches[0].clientY);
                } else {
                    _lookAtElement(btn);
                }
            }
        };
        bind(btn, 'mouseenter', reactBtn, { passive: true });
        bind(btn, 'pointerdown', reactBtn, { passive: true });
        bind(btn, 'touchstart', reactBtn, { passive: true });
        bind(btn, 'focusin', reactBtn, { passive: true });
    }
}

function _withVirtualOrigin(rect, fn) {
    if (!rect || (!rect.width && !rect.height) || !document.body) {
        return;
    }
    const anchor = document.createElement('div');
    anchor.style.cssText = `position:fixed;left:${(rect.left + rect.width * 0.5).toFixed(1)}px;top:${(rect.top + rect.height * 0.5).toFixed(1)}px;width:2px;height:2px;pointer-events:none;opacity:0;z-index:-1;`;
    document.body.appendChild(anchor);
    try {
        fn(anchor);
    } finally {
        if (anchor.parentNode) anchor.parentNode.removeChild(anchor);
    }
}

function _playCritMicroFlash() {
    if (_isEyeReducedMotion() || !document.body) return;
    const flash = document.createElement('div');
    flash.className = 'sl-fx-crit-flash';
    document.body.appendChild(flash);
    setTimeout(() => { if (flash.parentNode) flash.parentNode.removeChild(flash); }, 280);
}

function _runConfirmChoreography(choice, originRect, outcome) {
    if (!window.SLFX) return;
    const reduced = _isEyeReducedMotion();

    if (choice === 'S') {
        const isCrit = Boolean(outcome && outcome.isCrit);
        const isPenalty = Boolean(outcome && outcome.type === 'penalty');
        if (isCrit) _playCritMicroFlash();

        _withVirtualOrigin(originRect, (anchor) => {
            if (isCrit) {
                window.SLFX.impactPulse(anchor, 'white');
            }
            if (isPenalty) {
                window.SLFX.spawnEnergyShards(anchor, '#hp-wrap', {
                    count: 6, color: 'white', duration: 480,
                    onArrive: () => window.SLFX.impactPulse('#hp-wrap', 'cyan')
                });
                return;
            }
            window.SLFX.spawnEnergyShards(anchor, '#xp-bar', {
                count: isCrit ? 10 : 5,
                color: isCrit ? 'white' : 'cyan',
                duration: 480,
                onArrive: () => window.SLFX.impactPulse('#xp-bar', isCrit ? 'white' : 'cyan')
            });
            window.SLFX.spawnEnergyShards(anchor, '#gold-display', {
                count: isCrit ? 8 : 4,
                color: 'white',
                duration: 540,
                onArrive: () => window.SLFX.impactPulse('#gold-display', 'white')
            });
            window.SLFX.spawnEnergyShards(anchor, '#mp-bar', {
                count: isCrit ? 8 : 4,
                color: 'ice',
                duration: 580,
                onArrive: () => window.SLFX.impactPulse('#mp-bar', isCrit ? 'white' : 'cyan')
            });
        });
    } else if (choice === 'C') {
        _withVirtualOrigin(originRect, (anchor) => {
            window.SLFX.spawnEnergyShards(anchor, '#xp-bar', {
                count: 4, color: 'ice', duration: 540,
                onArrive: () => window.SLFX.impactPulse('#xp-bar', 'cyan')
            });
            window.SLFX.spawnEnergyShards(anchor, '#mp-bar', {
                count: 3, color: 'ice', duration: 590,
                onArrive: () => window.SLFX.impactPulse('#mp-bar', 'cyan')
            });
        });
    } else if (choice === 'FAIL') {
        if (outcome && outcome.ironBlocked) {
            _withVirtualOrigin(originRect, (anchor) => {
                window.SLFX.impactPulse(anchor, 'purple');
            });
            window.SLFX.impactPulse('#hp-wrap', 'purple');
            if (!reduced) {
                setTimeout(() => {
                    if (window.SLFX) window.SLFX.impactPulse('#hp-wrap', 'cyan');
                }, 110);
            }
        } else {
            window.SLFX.screenMicroShake(1);
            window.SLFX.impactPulse('#hp-wrap', 'danger');
        }
    }
}

function openSealModal(rewardData) {
    pendingReward = rewardData;
    populateMissionEvaluationModal();
    let isKandiaruMode = !!(pendingReward && pendingReward.type === 'routine' && pendingReward.timerMet === false);
    if (isKandiaruMode) {
        openModal('confirm-modal', true);
        if (typeof playSystemSound === 'function') playSystemSound('kandiaru');
    } else {
        openModal('confirm-modal');
    }
    startKandiaruEye();
}

function abortSeal() {
    stopKandiaruEye();
    pendingReward = null;
    closeModal('confirm-modal');
}

window.startTimerFromEvalModal = function() {
    if (!pendingReward || !pendingReward.id) {
        abortSeal();
        return;
    }
    let targetId = pendingReward.id;
    abortSeal();
    if (typeof deployRoutineMission === 'function') {
        deployRoutineMission(targetId);
    }
};

window.confirmMissionEvaluation = function(choice, triggerEl) {
    if (!pendingReward || !p || _kandiaruEye.confirmLock) return;
    _kandiaruEye.confirmLock = true;
    captureOptionalBitacoraNote();

    let btnEl = triggerEl || document.getElementById(
        choice === 'C' ? 'btn-eval-rank-c' : (choice === 'FAIL' ? 'btn-eval-rank-fail' : 'btn-eval-rank-s')
    );
    let originRect = btnEl ? btnEl.getBoundingClientRect() : null;

    const finalize = () => {
        let outcome = null;
        if (choice === 'C') {
            outcome = executeSealRankC();
        } else if (choice === 'FAIL') {
            outcome = executeSealFailToday();
        } else {
            outcome = executeSealSuccess(false);
        }
        if (typeof completeOnboardingStep === 'function') {
            completeOnboardingStep('first_directive');
        }
        _runConfirmChoreography(choice, originRect, outcome);
    };

    if (choice !== 'C' && choice !== 'FAIL' && !_isEyeReducedMotion()) {
        _setKandiaruMood('dilate');
        _setKandiaruGaze(0, 0);
        setTimeout(finalize, 145);
    } else {
        finalize();
    }
};

function completePenalty() {
    openSealModal({ type: 'penalty', title: 'Directiva de Supervivencia', timerMet: true });
}

function claimDailyEvent() {
    if (!p.activeEvent) return;
    openSealModal({
        type: 'daily_event',
        title: p.activeEvent.title || 'Incursión Sorpresa',
        xp: p.activeEvent.xp || 60,
        gold: p.activeEvent.gold || 30,
        timerMet: true
    });
}

function triggerIgrisInstantSeal() {
    captureOptionalBitacoraNote();
    let cost = getEffectiveActiveCost('igris');

    if (!p || (p.mp || 0) < cost) {
        systemNotify(`Maná insuficiente para ordenar el Tajo Carmesí (Requiere ${cost} MP).`, "danger");
        return;
    }
    closeModal('confirm-modal');

    p.sovereignCritDiscount = false;
    consumeMPFast(cost, () => {
        playCommanderUltCinematic('igris', () => {
            systemNotify(`¡TAJO CARMESÍ DE ${COMMANDERS_META.igris.name.toUpperCase()}! Sello ejecutado con Crítico Perfecto.`, "purple");
            executeSealSuccess(true);
        });
    });
}

/* ==========================================================================
   6. PROCESAMIENTO DE RECOMPENSAS (RANGO S, RANGO C MÍNIMO VIABLE Y FALLO HONESTO)
   ========================================================================== */
function checkLevelUpAfterSeal(maxHP, currentDayStr) {
    let startLvl = p.level || 1;
    let levelsGained = 0;
    let leveledUp = false;
    while (p.xp >= p.maxXp) {
        leveledUp = true;
        levelsGained++;
        p.level++;
        p.xp -= p.maxXp;
        p.maxXp = (typeof getRequiredXpForLevel === "function")
            ? getRequiredXpForLevel(p.level)
            : (p.level < 40 ? Math.floor(55 + ((p.level - 1) * 10)) : Math.floor(450 + ((p.level - 40) * 18)));
        p.statPoints = (p.statPoints || 0) + 3;
        p.hp = maxHP;
        p.sp = 100;
        p.crystals = (p.crystals || 0) + 2;
        if (p.fallenSoulsPendingNextLvl) {
            p.fallenSoulsPendingNextLvl = false;
            p.phoenixFeatherActive = currentDayStr;
            p.arcticShield = (p.arcticShield || 0) + 120;
            systemNotify("¡BENDICIÓN DE NIVEL ACTIVADA [Protección de las Almas Caídas]! «Jehová guardará tu salida y tu entrada» (Salmos 121:8). Seguro de vida celestial activo hoy y +120 de Escudo de Gracia.", "dungeon_major");
        }
        systemNotify(`¡ASCENSIÓN AL NIVEL ${p.level}! Vitalidad y Maná al 100% (+2 CM, +3 Puntos de Atributo).`, "gold");
    }
    if (leveledUp) {
        if (typeof playSystemSound === "function") playSystemSound('level_chord');
        if (typeof showLevelUpCinematic === "function") {
            showLevelUpCinematic(startLvl, p.level, levelsGained * 3);
        }
        if (typeof triggerAiMonarchComment === "function") {
            triggerAiMonarchComment('ai_thoughts', { event: 'level_up' });
        }
    }
}

function isPastNightSealCurfew(nowDate, currentDayStr) {
    let h = nowDate.getHours();
    let m = nowDate.getMinutes();
    let curMin = h * 60 + m;
    if (curMin >= 270 && curMin < 1200) return false;
    let continuousMins = (h < 5 ? h + 24 : h) * 60 + m;
    let curfewMins = (typeof getEffectiveCurfewMins === "function") ? getEffectiveCurfewMins(currentDayStr) : (22 * 60);
    return continuousMins >= curfewMins;
}

function executeSealRankC() {
    closeModal('confirm-modal', false, true);
    ensureShadowStructure();
    if (!pendingReward || !p) return;

    let now = Date.now();
    let nowDate = new Date(now);
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr(nowDate) : nowDate.toDateString();
    let maxHP = (typeof calculateHunterMaxHP === "function") ? calculateHunterMaxHP() : 100;
    let maxMP = p.stats ? Math.floor(1000 + ((p.stats.int - 1) * 1000)) : 1000;

    recordHonorNoteIfPresent('[RANGO C]');

    let finalXP = Math.max(1, Math.floor((pendingReward.xp || 0) * 0.40));
    let mpGain = 15;

    let vigilOk = (typeof isNightVigilActiveNow === "function") ? isNightVigilActiveNow(nowDate) : (p.nightPassActive === currentDayStr);
    if (isPastNightSealCurfew(nowDate, currentDayStr) && !vigilOk && !(p.stealthModeUntil && now < p.stealthModeUntil) && !isMercyActive()) {
        finalXP = 0;
        systemNotify("Maldición de Insomnio: Sellado fuera del toque de queda nocturno (+0 XP, 0 G). Tu Racha sigue protegida.", "danger");
    }

    if (typeof grantPlayerXP === "function") grantPlayerXP(finalXP);
    else {
        p.xp += finalXP;
        checkLevelUpAfterSeal(maxHP, currentDayStr);
    }
    p.mp = Math.min(maxMP, (p.mp || 0) + mpGain);

    if (pendingReward.id) {
        if (typeof cancelMissionNativeReminders === "function") {
            cancelMissionNativeReminders(pendingReward.id);
        }
        if (p.activeMissions && p.activeMissions[pendingReward.id]) {
            delete p.activeMissions[pendingReward.id];
        }
        if (!Array.isArray(p.completedToday)) p.completedToday = [];
        if (!p.completedToday.includes(pendingReward.id)) {
            p.completedToday.push(pendingReward.id);
        }
        if (p.rankCTodayDay !== currentDayStr || !Array.isArray(p.rankCToday)) {
            p.rankCTodayDay = currentDayStr;
            p.rankCToday = [];
        }
        if (!p.rankCToday.includes(pendingReward.id)) {
            p.rankCToday.push(pendingReward.id);
        }
        if (Array.isArray(p.failedToday)) {
            p.failedToday = p.failedToday.filter(x => x !== pendingReward.id);
        }
        if (!p.missionTimestampsToday || p.missionTimestampsDay !== currentDayStr) {
            p.missionTimestampsDay = currentDayStr;
            p.missionTimestampsToday = {};
        }
        p.missionTimestampsToday[pendingReward.id] = now;
        p.totalMissions = (p.totalMissions || 0) + 1;

        if (pendingReward.timeCat && p.timeStats) {
            let minsRec = pendingReward.elapsedMins && pendingReward.elapsedMins > 0
                ? pendingReward.elapsedMins
                : Math.max(1, Math.round((pendingReward.mins || 15) * 0.4));
            p.timeStats[pendingReward.timeCat] = (p.timeStats[pendingReward.timeCat] || 0) + minsRec;
        }
    }

    let cStreakMult = (typeof getStreakXpMultiplier === "function") ? getStreakXpMultiplier() : 1.0;
    let displayCXP = Math.floor(finalXP * cStreakMult);
    let cStreakPct = Math.round((cStreakMult - 1) * 100);
    if (typeof playSystemSound === "function") playSystemSound('check');
    systemNotify(`[RANGO C — MÍNIMO VIABLE]: +${displayCXP} XP (40%${cStreakPct > 0 ? ', +' + cStreakPct + '% racha' : ''}), 0 G y +${mpGain} MP. 0 penalización de HP y Racha Perfecta protegida.`, "info");

    if (pendingReward.id) {
        window._justCompletedMissionId = pendingReward.id;
    }
    if (mpGain > 0 && typeof flashHudVital === "function") flashHudVital('mp');
    pendingReward = null;
    if (typeof updateHUD === "function") updateHUD();
    if (typeof renderRoutine === "function") renderRoutine();
    if (typeof renderBosses === "function") renderBosses();
    if (typeof renderInventory === "function") renderInventory();
    saveData();
    if (typeof triggerAiMonarchComment === "function") {
        triggerAiMonarchComment(null, { event: 'mission_seal' });
    }
}

function executeSealFailToday() {
    closeModal('confirm-modal', false, true);
    ensureShadowStructure();
    if (!pendingReward || !p) return;

    let now = Date.now();
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr() : new Date().toDateString();

    recordHonorNoteIfPresent('[FALLO HONESTO]');

    let mTitle = pendingReward.title || pendingReward.id || 'Directiva';

    if (pendingReward.id) {
        if (typeof cancelMissionNativeReminders === "function") {
            cancelMissionNativeReminders(pendingReward.id);
        }
        if (p.activeMissions && p.activeMissions[pendingReward.id]) {
            delete p.activeMissions[pendingReward.id];
        }
        if (p.failedTodayDay !== currentDayStr || !Array.isArray(p.failedToday)) {
            p.failedTodayDay = currentDayStr;
            p.failedToday = [];
        }
        if (!p.failedToday.includes(pendingReward.id)) {
            p.failedToday.push(pendingReward.id);
        }
    }

    let ironActive = (p.equippedShadows && p.equippedShadows.includes('iron')) ||
                     (p.shadowArmy && p.shadowArmy.iron && p.shadowArmy.iron.active);
    let ironImmune = !!(p.ironImmunityUntil && now < p.ironImmunityUntil);
    let ironUsedToday = (p.ironDailySaveDay === currentDayStr || p.ironFailBlockDay === currentDayStr);

    let ironBlocked = false;
    let appliedDmg = 0;

    if ((ironActive && !ironUsedToday) || ironImmune) {
        ironBlocked = true;
        if (ironActive && !ironUsedToday) {
            p.ironDailySaveDay = currentDayStr;
            p.ironFailBlockDay = currentDayStr;
        }
        if (typeof playSystemSound === "function") playSystemSound('info');
        systemNotify(`🛡️ [BASTIÓN DE IRON]: Declaraste fallo honesto en [${mTitle}]. Iron absorbió el 100% del primer fallo de hoy (0 HP perdido y tu Racha Perfecta sigue intacta).`, "info");
    } else {
        let hasEq = (id) => (typeof hasEquippedItem === "function") ? hasEquippedItem(id) : false;
        let dmg = 8;
        if (p.cryoBuffUntil && now < p.cryoBuffUntil) dmg = +(dmg * 0.5).toFixed(1);
        if (hasEq("eq_a_leather")) dmg = Math.max(2, +(dmg - 3).toFixed(1));
        if (hasEq("eq_acc_gate")) dmg = +(dmg * 0.5).toFixed(1);
        appliedDmg = dmg;

        p.hp = Math.max(0, +(p.hp - dmg).toFixed(1));
        if (typeof playSystemSound === "function") playSystemSound('danger');
        systemNotify(`[FALLO REGISTRADO CON HONESTIDAD]: [${mTitle}] cerrada hoy (0 XP, 0 G, -${dmg} HP leves).`, "danger");

        if (p.hp <= 0 && typeof triggerDeath === "function") {
            pendingReward = null;
            saveData();
            if (typeof updateHUD === "function") updateHUD();
            triggerDeath("Colapso vital tras acumular desgaste crítico.", "routine");
            return { ironBlocked: false, dmg: appliedDmg };
        }
    }

    pendingReward = null;
    if (typeof updateHUD === "function") updateHUD();
    if (typeof renderRoutine === "function") renderRoutine();
    if (typeof renderBosses === "function") renderBosses();
    saveData();
    if (typeof triggerAiMonarchComment === "function") {
        triggerAiMonarchComment('stamina_status', { event: 'mission_fail', tone: 'alert' });
    }
    return { ironBlocked, dmg: appliedDmg };
}

function executeSealSuccess(forcedCrit = false) {
    closeModal('confirm-modal', false, true);
    ensureShadowStructure();

    let now = Date.now();
    let nowDate = new Date(now);
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr(nowDate) : nowDate.toDateString();
    let hasEq = (id) => (typeof hasEquippedItem === "function") ? hasEquippedItem(id) : false;

    let maxHP = (typeof calculateHunterMaxHP === "function") ? calculateHunterMaxHP() : 100;
    let maxMP = p.stats ? Math.floor(1000 + ((p.stats.int - 1) * 1000)) : 1000;

    if (!pendingReward || !p) return;

    recordHonorNoteIfPresent('');

    if (pendingReward.usedAmbrosia && p.ambrosiaHalfTimeUses && p.ambrosiaHalfTimeUses > 0) {
        p.ambrosiaHalfTimeUses--;
        systemNotify(`Néctar de los Gobernantes aplicado: Misión validada al 50% del tiempo (${p.ambrosiaHalfTimeUses} usos restantes).`, "gold");
    }

    // Si selló en Rango S una misión de rutina sin haber desplegado el cronómetro, descontar Fatiga normal sin daño de HP
    if (pendingReward.type === 'routine' && !pendingReward.wasDeployed && pendingReward.id && typeof getTodayMissions === "function") {
        let mRef = getTodayMissions().find(x => x.id === pendingReward.id);
        if (mRef && typeof getEffectiveMissionSpCost === "function") {
            let spCost = getEffectiveMissionSpCost(mRef);
            if (p.bypassFatigue) {
                spCost = 0;
                p.bypassFatigue = false;
            } else if (p.entropyBuffUntil && now < p.entropyBuffUntil) {
                spCost = -8;
            }
            if (spCost !== 0) {
                p.sp = Math.max(0, Math.min(100, (p.sp !== undefined ? p.sp : 100) - spCost));
            }
        }
    }

    // Evaluación de Crítico Automático en Rango S
    let isCrit = false;
    if (pendingReward.type !== 'penalty') {
        if (forcedCrit === true || hasEq("eq_w_kamish")) {
            isCrit = true;
        } else if (p.autoCritSealCharges && p.autoCritSealCharges > 0) {
            p.autoCritSealCharges--;
            isCrit = true;
        } else {
            let critChance = getRankSCritChance();
            if (p.nextSealCritBonus) p.nextSealCritBonus = 0;
            isCrit = (Math.random() < critChance);
        }
        if (typeof gainHunterSkillXP === "function") gainHunterSkillXP('dagger_mastery', 1);
        if (p.sealComboDay !== currentDayStr) {
            p.sealComboDay = currentDayStr;
            p.sealComboChain = 0;
        }
        p.sealComboChain = (p.sealComboChain || 0) + 1;
    }

    let igrisActive = p.equippedShadows && p.equippedShadows.includes('igris');
    let igrisBuff = igrisActive ? 1 + ((p.shadowArmy.igris.level || 1) * 0.04) : 1;
    let isFocusOrAcademy = (pendingReward.type === 'study' || (pendingReward.id && pendingReward.id.startsWith('sched_')));
    let igrisFocusXpMult = (igrisActive && isFocusOrAcademy) ? 1.20 : 1.0;
    let igrisAssaultApplied = !!(p.igrisAssaultUntil && now < p.igrisAssaultUntil && (pendingReward.type === 'routine' || pendingReward.type === 'study'));
    let igrisAssaultMult = igrisAssaultApplied ? 1.50 : 1.0;
    let beruXpMult = (p.beruSpeedUntil && now < p.beruSpeedUntil) ? 1.50 : 1.0;
    let critMult = isCrit ? 1.15 : 1.0;

    // Bono de +15% EXP en Rango S (Ira de Kamish, Tusk o ítems reasignados)
    let rankSXpMult = 1.0;
    if (hasEq("eq_w_kamish")) rankSXpMult *= 1.15;
    if (p.equippedShadows && p.equippedShadows.includes('tusk')) rankSXpMult *= 1.15;
    if (p.rankSXpBonusCharges && p.rankSXpBonusCharges > 0) {
        rankSXpMult *= 1.15;
        p.rankSXpBonusCharges--;
    }

    let voidMult = (p.voidXpBuffUntil && now < p.voidXpBuffUntil) ? 2.0 : 1.0;
    if (p._arcPrismUntil && now < p._arcPrismUntil) voidMult *= 1.5;
    if (p._arcEclipseActive && now < p._arcEclipseActive) voidMult *= 2.5;
    if (p.circadianXpBuffUntil && now < p.circadianXpBuffUntil) voidMult *= 1.10;

    if (p.demonBloodUntil && now < p.demonBloodUntil) {
        voidMult *= 1.25;
        p.hp = Math.max(p.hp, Math.min(maxHP, p.hp + 25));
        p.mp = Math.min(maxMP, (p.mp || 0) + 200);
        systemNotify("Frenesí de Sangre de Demonio Noble: +25 HP y +200 MP absorbidos.", "danger");
    }

    let beruGoldMult = (p.beruSpeedUntil && now < p.beruSpeedUntil) ? 1.50 : 1.0;
    let wolfGoldMult = hasEq("eq_acc_wolf") ? 1.15 : 1.0;
    let copperFocusMult = (pendingReward.type === 'study' && hasEq("eq_acc_copper")) ? 1.25 : 1.0;
    let hasWolfTitle = Array.isArray(p.titles) && p.titles.some(t => t.id === 't_wolf_slayer');
    let wolfStudyXpMult = (pendingReward.type === 'study' && hasWolfTitle) ? 1.05 : 1.0;

    let finalXP = Math.floor((pendingReward.xp || 0) * igrisBuff * igrisFocusXpMult * igrisAssaultMult * beruXpMult * critMult * rankSXpMult * voidMult * copperFocusMult * wolfStudyXpMult);
    if (igrisAssaultApplied) {
        p.igrisAssaultUntil = null;
        systemNotify("⚔️ [TAJO DEL CABALLERO]: Asalto de Igris consumido (+50% EXP aplicado al sello).", "purple");
    }
    let finalGold = 0;

    if ((p.starStreamNext || (p.starStreamCharges && p.starStreamCharges > 0)) && (pendingReward.gold || 0) > 0) {
        finalGold = Math.floor((pendingReward.gold || 0) * 3 * igrisBuff) + 90;
        if (p.starStreamCharges && p.starStreamCharges > 1) {
            p.starStreamCharges--;
        } else {
            p.starStreamCharges = 0;
            p.starStreamNext = false;
        }
        systemNotify(`¡Patrocinio del Star Stream aplicado! Oro x3 + 90 G libres de impuestos (${p.starStreamCharges || 0} cargas restantes).`, "gold");
    } else {
        let taxRate = (p._arcGildedUntil && now < p._arcGildedUntil) ? 1.0 : GOLD_NERF;
        finalGold = Math.floor((pendingReward.gold || 0) * igrisBuff * beruGoldMult * wolfGoldMult * taxRate);
    }

    let availOrcs = (typeof getAvailableInfantryCount === "function") ? getAvailableInfantryCount('orcs') : 0;
    if (pendingReward.stat === 'str' && availOrcs > 0) {
        let orcMult = hasEq("eq_acc_metus") ? 4.5 : 3;
        finalGold += Math.floor(availOrcs * orcMult);
    }

    if (pendingReward.id && typeof cancelMissionNativeReminders === "function") {
        cancelMissionNativeReminders(pendingReward.id);
    }

    if (pendingReward.id === 'm_traffic_ida') {
        p.chorrosIdaFinishedAt = Date.now();
        saveData();
        setTimeout(() => {
            if (typeof renderRoutine === "function") renderRoutine();
            if (typeof systemNotify === "function") {
                systemNotify("Ruta de Ida completada. Recuerda desplegar [Jornada Laboral] en menos de 20 min para activar la Sinergia de Relevo.", "info");
            }
        }, 1200);
    }
    if (pendingReward.id && pendingReward.id.includes('traffic') && hasEq("eq_a_serpento")) {
        finalGold += 35;
    }
    if (pendingReward.type === 'routine' && hasEq("eq_acc_silver")) {
        finalGold += 25;
    }

    let curMinSeal = nowDate.getHours() * 60 + nowDate.getMinutes();
    let vigilOk = (typeof isNightVigilActiveNow === "function") ? isNightVigilActiveNow(nowDate) : (p.nightPassActive === currentDayStr);

    if (isPastNightSealCurfew(nowDate, currentDayStr) && !vigilOk && !(p.stealthModeUntil && now < p.stealthModeUntil) && !isMercyActive() && pendingReward.type !== 'penalty' && pendingReward.type !== 'return_warmup') {
        finalXP = 0;
        finalGold = 0;
        systemNotify("Maldición de Insomnio: Has quemado tu estamina fuera del toque de queda nocturno. +0 G, +0 XP.", "danger");
    }

    p.gold += finalGold;

    let mpGain = (pendingReward.type === 'study') ? ((pendingReward.mins === 25) ? 110 : 35) : 25;
    if (pendingReward.type === 'study' && igrisActive) mpGain *= 2;
    if (pendingReward.type === 'study' && hasWolfTitle) mpGain = Math.floor(mpGain * 1.40);
    if (isCrit) mpGain += 15;
    if (hasEq("eq_w_scythe")) { mpGain += 250; p.hp = Math.max(p.hp, Math.min(maxHP, p.hp + 25)); }
    if (pendingReward.type === 'study' && hasEq("eq_acc_copper")) mpGain += 120;
    if (pendingReward.type === 'study' && p.sageTeaFocusMp) {
        mpGain += 180;
        p.sageTeaFocusMp = false;
        systemNotify("Infusión del Sabio asimilada: +180 MP extra canalizados.", "purple");
    }
    if (p.shadowArmy && p.shadowArmy.min && p.shadowArmy.min.usedForever) mpGain = Math.floor(mpGain * 1.05);

    p.mp = Math.min(maxMP, (p.mp || 0) + mpGain);

    if (pendingReward.type === 'routine' && p.whiteTigerBounty) {
        let taxRefund = Math.floor((pendingReward.gold || 0) * (1 - GOLD_NERF));
        p.gold += 110 + taxRefund;
        p.whiteTigerBounty = false;
        if (typeof rollLootDrop === "function") { rollLootDrop(false); rollLootDrop(false); }
        systemNotify("Concesión Tigre Blanco liquidada: 100% Oro bruto sin impuestos (+110 G extra) y 2 minerales extraídos.", "gold");
    }

    let hasAnyCmd = p.shadowArmy && ['igris', 'tank', 'iron', 'tusk', 'beru'].some(k => p.shadowArmy[k] && p.shadowArmy[k].unlocked);
    if (isCrit) {
        if (hasAnyCmd) {
            p.sovereignCritDiscount = true;
            systemNotify(`¡SELLO CRÍTICO EN RANGO S! +15% EXP, +${mpGain} MP y la próxima Habilidad Activa de tus Sombras costará -50% MP.`, "gold");
        } else {
            p.sp = Math.min(100, (p.sp || 0) + 5);
            systemNotify(`¡SELLO CRÍTICO EN RANGO S! +15% EXP, +${mpGain} MP y -5 Fatiga por precisión absoluta.`, "gold");
        }
    } else if (pendingReward.type !== 'penalty') {
        let sStreakMult = (typeof getStreakXpMultiplier === "function") ? getStreakXpMultiplier() : 1.0;
        let displaySXP = Math.floor(finalXP * sStreakMult);
        let sStreakPct = Math.round((sStreakMult - 1) * 100);
        systemNotify(`[RANGO S COMPLETADO]: Directiva sellada (+${displaySXP} XP${sStreakPct > 0 ? ' [+' + sStreakPct + '% racha]' : ''}${finalGold > 0 ? ', +' + finalGold + ' G' : ''}, +${mpGain} MP).`, "success");
    }

    if (typeof _evalArcSealHook === "function") _evalArcSealHook(isCrit, pendingReward);

    if (!p.missionTimestampsToday || p.missionTimestampsDay !== currentDayStr) {
        p.missionTimestampsDay = currentDayStr;
        p.missionTimestampsToday = {};
    }

    if (pendingReward.type === 'penalty') {
        p.hp = 35;
        p.sp = 50;
        p.penaltyActive = false;
        p.deathSource = null;
        document.body.classList.remove('penalty-active');
        let overlay = document.getElementById('damage-overlay');
        if (overlay) overlay.style.display = 'none';
        systemNotify("Penalización saldada con sudor y sangre. Tus cadenas han sido rotas.", "gold");

    } else if (pendingReward.type === 'return_warmup') {
        if (p.returnWarmup) {
            p.returnWarmup.done = true;
            p.returnWarmup.active = false;
        }
        p.totalMissions = (p.totalMissions || 0) + 1;
        systemNotify("[PROTOCOLO DE RETORNO COMPLETADO]: Calentamiento de 5 min finalizado (+100 XP base). ¡Bienvenido de vuelta, Cazador!", "gold");

    } else if (pendingReward.type === 'routine') {
        window._justCompletedMissionId = pendingReward.id;
        if (finalGold > 0 && typeof flashHudVital === "function") flashHudVital('gold');
        if (mpGain > 0 && typeof flashHudVital === "function") flashHudVital('mp');
        if (!p.completedToday) p.completedToday = [];
        if (!p.completedToday.includes(pendingReward.id)) {
            p.completedToday.push(pendingReward.id);
        }
        if (Array.isArray(p.rankCToday)) {
            p.rankCToday = p.rankCToday.filter(x => x !== pendingReward.id);
        }
        if (Array.isArray(p.failedToday)) {
            p.failedToday = p.failedToday.filter(x => x !== pendingReward.id);
        }
        p.missionTimestampsToday[pendingReward.id] = now;
        p.totalMissions = (p.totalMissions || 0) + 1;
        if (pendingReward.stat === 'str' && typeof gainHunterSkillXP === "function") {
            gainHunterSkillXP('longevity', 1);
        }

        if (!p.synergiesClaimedDay || p.synergiesClaimedDay !== currentDayStr) {
            p.synergiesClaimedDay = currentDayStr;
            p.synergiesClaimedList = [];
        }
        const tsMap = p.missionTimestampsToday;
        const withinMins = (idA, idB, maxMins) => {
            if (!tsMap[idA] || !tsMap[idB]) return false;
            return Math.abs(tsMap[idA] - tsMap[idB]) <= (maxMins * 60000);
        };
        const claimSynergy = (synKey, notifyMsg, effectFn) => {
            if (!p.synergiesClaimedList.includes(synKey)) {
                p.synergiesClaimedList.push(synKey);
                effectFn();
                setTimeout(() => systemNotify(notifyMsg, "gold"), 500);
            }
        };

        if (withinMins('m_workout', 'm_hydration', 90) && curMinSeal <= 390) {
            claimSynergy('syn_morning_steel', "[SINERGIA MATUTINA: ARRANQUE DE ACERO] Completaste Up Físico + Recarga Biológica antes de salir (4:45 - 6:30 AM): Recibes 1x Lágrima de Maná Puro y +40 Escudo.", () => {
                let mpPot = (typeof shopDB !== 'undefined') ? shopDB.find(x => x.id === 'c_mp_pot') : null;
                if (mpPot) p.inventory.push({...mpPot, type: 'item'});
                p.arcticShield = Math.min(800, (p.arcticShield || 0) + 40);
            });
        }

        let schedDoneKey = Object.keys(tsMap).find(id => id.startsWith('sched_'));
        let studyRefKey = schedDoneKey || (tsMap['study_focus'] ? 'study_focus' : null);
        if (studyRefKey && !p.classDeserterToday) {
            claimSynergy('syn_mind_invicta', "[SINERGIA ACADÉMICA: MENTE INVICTA] Completaste tu sesión académica con 0 deserciones a juegos externos: +50 Escudo Protector, +100 MP y -20 Fatiga.", () => {
                p.arcticShield = Math.min(800, (p.arcticShield || 0) + 50);
                p.mp = Math.min(maxMP, (p.mp || 0) + 100);
                p.sp = Math.min(100, p.sp + 20);
            });
        }

        if (withinMins('m_clean', 'm_phys', 75) || withinMins('m_clean', 'm_work', 120)) {
            claimSynergy('syn_order_work', "[SINERGIA TÁCTICA: DOMINIO OPERATIVO] Encadenaste Zona Limpia + Mantenimiento/Jornada en ventana activa: +1 Llave de Portal Rango D añadida a tu Bolsa.", () => {
                if (!p.dungeonKeys) p.dungeonKeys = { rankE: 0, rankD: 0, rankC: 0, rankB: 0, rankA: 0, rankS: 0 };
                p.dungeonKeys.rankD = (p.dungeonKeys.rankD || 0) + 1;
            });
        }

        if (withinMins('m_creative', 'm_gf', 120) || withinMins('m_creative', 'm_phys', 90)) {
            claimSynergy('syn_creative_flow', "[SINERGIA DE FLUJO: CADENA PARALELA] Completaste 2 misiones paralelas en menos de 90 min de diferencia: Recibes 1x Incienso de Meditación y +20 HP.", () => {
                let medItem = (typeof shopDB !== 'undefined') ? shopDB.find(x => x.id === 'c_med') : null;
                if (medItem) p.inventory.push({...medItem, type: 'item'});
                p.hp = Math.max(p.hp, Math.min(maxHP, p.hp + 20));
            });
        }

        if (pendingReward.id && pendingReward.id.includes('traffic')) {
            if (p.chorrosCountDay !== currentDayStr) {
                p.chorrosCountDay = currentDayStr;
                p.chorrosDailyCount = 0;
            }
            p.chorrosDailyCount = (p.chorrosDailyCount || 0) + 1;

            if (p.chorrosDailyCount >= 4) {
                p.chorros4Unlocked = true;
                p.fallenSoulsPendingNextLvl = true;
                p.arcticShield = (p.arcticShield || 0) + 80;
                p.sp = 100;
                p.tankCurfewDelayDay = currentDayStr;

                if (!Array.isArray(p.titles)) p.titles = [];
                if (!p.titles.some(t => t.id === 'title_fallen_souls')) {
                    p.titles.push({
                        id: 'title_fallen_souls',
                        name: 'Protección de las Almas Caídas',
                        desc: 'Cruzar cuatro veces la Ruta Los Chorros en una misma jornada despertó una gracia silenciosa sobre tu camino. «Jehová guardará tu salida y tu entrada desde ahora y para siempre» (Salmos 121:8).'
                    });
                }

                setTimeout(() => {
                    if (typeof playJobChangeCinematic === "function") {
                        playJobChangeCinematic(
                            "LOGRO OCULTO // DIOS TE OBSERVA Y TE CUIDA",
                            "SALMOS 121:8 • GUARDARÁ TU SALIDA Y TU ENTRADA",
                            "PROTECCIÓN DE LAS ALMAS CAÍDAS"
                        );
                    }
                    systemNotify("Has conseguido un logro oculto: Hacer 2 veces esta ruta desbloquea en tu siguiente nivel [Protección de las Almas Caídas]. Donde otros cayeron en el asfalto, Dios observa tu camino y te cuida (+80 Escudo de Gracia y 100% SP).", "dungeon_major");
                }, 650);
            }
        }
        if (p.activeMissions && p.activeMissions[pendingReward.id]) {
            delete p.activeMissions[pendingReward.id];
        }
        if (pendingReward.stat && p.stats && p.stats[pendingReward.stat] !== undefined) {
            if (pendingReward.stat !== 'int' || !p.intBlockedUntil || now > p.intBlockedUntil) {
                let gain = 0.05;
                p.stats[pendingReward.stat] = +(p.stats[pendingReward.stat] + gain).toFixed(2);
            }
        }
        if (pendingReward.timeCat && p.timeStats) {
            let minsToRecord = pendingReward.realMins || pendingReward.mins || 30;
            p.timeStats[pendingReward.timeCat] = (p.timeStats[pendingReward.timeCat] || 0) + minsToRecord;
        }
        if (Math.random() <= 0.35 && typeof rollLootDrop === "function") rollLootDrop(false);

        if (p.contractActive === currentDayStr && typeof getTodayMissions === "function") {
            let allToday = getTodayMissions();
            if (allToday.length > 0 && p.completedToday.length >= allToday.length) {
                p.contractActive = null;
                p.gold += 280;
                p.crystals = (p.crystals || 0) + 2;
                systemNotify("¡CONTRATO DE SANGRE CUMPLIDO AL 100%! Recibes +280 G limpios y +2 Cristales de Maná.", "gold");
            }
        }

    } else if (pendingReward.type === 'boss') {
        if (p.bosses && p.bosses[pendingReward.idx]) {
            let defeatedRank = p.bosses[pendingReward.idx].rank;
            p.bosses.splice(pendingReward.idx, 1);
            triggerBeruPredation();
            attemptShadowExtraction(defeatedRank);
            if (typeof rollLootDrop === "function") rollLootDrop(defeatedRank === 'S');
        }

    } else if (pendingReward.type === 'study') {
        let wasAlreadyDoneStudy = !!p.studyCompletedToday;
        p.studyCompletedToday = true;
        if (wasAlreadyDoneStudy) {
            p._extraFocusDay = currentDayStr;
        }
        p.missionTimestampsToday['study_focus'] = now;
        if (!p.intBlockedUntil || now > p.intBlockedUntil) {
            let intGain = (pendingReward.mins === 25 ? 0.10 : 0.03);
            p.stats.int = +(p.stats.int + intGain).toFixed(2);
        }
        if (p.timeStats) {
            p.timeStats.study = (p.timeStats.study || 0) + (pendingReward.mins || 25);
        }

    } else if (pendingReward.type === 'daily_event' || pendingReward.type === 'fissure') {
        if (pendingReward.type === 'daily_event') p.activeEvent = null;
        let rng = Math.random();
        if (rng > 0.75) {
            p.gold += 35;
            systemNotify("+35 G adicionales encontrados en la grieta.", "gold");
        } else if (rng > 0.35 && typeof rollLootDrop === "function") {
            rollLootDrop(false);
        } else {
            p.crystals = (p.crystals || 0) + 1;
            systemNotify("+1 Cristal de Maná condensado.", "purple");
        }
    }

    let _hiddenSource = '';
    if (pendingReward.type === 'study' && p._extraFocusDay === currentDayStr) {
        _hiddenSource = 'extra_focus';
    } else if (pendingReward.type === 'routine') {
        let _reqM = pendingReward.reqMins || pendingReward.mins || 0;
        let _elapM = pendingReward.elapsedMins || pendingReward.realMins || 0;
        if (_reqM > 0 && _elapM >= (_reqM + 30)) {
            p._extraTime30Day = currentDayStr;
            _hiddenSource = 'extra_time_30';
        }
    }

    if (typeof grantPlayerXP === "function") grantPlayerXP(finalXP);
    else {
        p.xp += finalXP;
        checkLevelUpAfterSeal(maxHP, currentDayStr);
    }

    let rewardType = pendingReward ? pendingReward.type : 'routine';
    pendingReward = null;
    ensureShadowStructure();
    if (typeof checkHiddenQuestOverachievement === "function") {
        checkHiddenQuestOverachievement(_hiddenSource);
    }
    if (typeof updateHUD === "function") updateHUD();
    if (typeof renderRoutine === "function") renderRoutine();
    if (typeof renderBosses === "function") renderBosses();
    if (typeof renderInventory === "function") renderInventory();
    saveData();
    if (typeof triggerAiMonarchComment === "function") {
        triggerAiMonarchComment(null, { event: 'mission_seal' });
    }
    return { isCrit, finalXP, finalGold, mpGain, type: rewardType };
}

function triggerBeruPredation(sourceLabel = '') {
    if (!p || !p.equippedShadows || !p.equippedShadows.includes('beru')) return;
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr() : new Date().toDateString();
    let beruLvl = (p.shadowArmy && p.shadowArmy.beru) ? (p.shadowArmy.beru.level || 1) : 1;
    let hpGain = 15 + ((beruLvl - 1) * 4);

    let maxHP = (typeof calculateHunterMaxHP === "function") ? calculateHunterMaxHP() : 100;
    p.hp = Math.min(maxHP, +(p.hp + hpGain).toFixed(1));

    if (p.beruPredationDay !== currentDayStr) {
        p.beruPredationDay = currentDayStr;
        p.beruPredationCount = 0;
    }

    let grantedStatPt = false;
    let grantedCm = false;
    if ((p.beruPredationCount || 0) < 2) {
        p.beruPredationCount = (p.beruPredationCount || 0) + 1;
        if (typeof ensureStatPoints === "function") ensureStatPoints();
        p.statPoints = Math.floor(p.statPoints || 0) + 1;
        grantedStatPt = true;

        let cmChance = Math.min(0.75, 0.35 + ((beruLvl - 1) * 0.05));
        if (Math.random() < cmChance) {
            p.crystals = (p.crystals || 0) + 1;
            grantedCm = true;
        }
    }

    if (typeof renderStatusRadarProfile === "function") renderStatusRadarProfile();
    let srcTag = sourceLabel ? ` [${sourceLabel}]` : '';
    if (grantedStatPt) {
        systemNotify(`🐜 ¡DEPREDACIÓN DE BERU (Niv.${beruLvl})${srcTag}! Devoró el núcleo: +1 Punto de Atributo Libre (${p.beruPredationCount}/2 hoy)${grantedCm ? ' y +1 CM' : ''} (+${hpGain} HP).`, "purple");
    } else {
        systemNotify(`🐜 ¡DEPREDACIÓN DE BERU (Niv.${beruLvl})${srcTag}! Límite diario de atributos alcanzado (2/2 hoy), regeneró +${hpGain} HP.`, "purple");
    }
}

function attemptShadowExtraction(rank) {
    ensureShadowStructure();
    if (rank === 'S' || rank === 'SSS') {
        p.shadowArmy.beru.unlocked = true;
    }
    if (rank !== 'B' && rank !== 'A' && rank !== 'S' && rank !== 'SSS') return;

    let baseChance = (rank === 'S' || rank === 'SSS') ? 0.35 : (rank === 'A' ? 0.50 : 0.60);
    let intBonus = p.stats ? (p.stats.int - 1) * 0.03 : 0;
    let jejuTitleBonus = (Array.isArray(p.titles) && p.titles.some(t => t.id === 't_jeju_savior')) ? 0.10 : 0;
    let totalChance = baseChance + intBonus + jejuTitleBonus;

    if (p.extractionBuffUntil && Date.now() < p.extractionBuffUntil) {
        totalChance *= 2;
    }

    totalChance = Math.min(0.95, totalChance);

    if (Math.random() <= totalChance) {
        p._arcFailAriseCount = 0;
        systemNotify("¡SURGE! Extracción Exitosa. La sombra se arrodilla ante tu voluntad.", "purple");
        let gain = (rank === 'S' || rank === 'SSS') ? 5 : (rank === 'A' ? 3 : 1);
        let hasMetus = (typeof hasEquippedItem === "function") && hasEquippedItem("eq_acc_metus");
        let soldierGain = hasMetus ? 2 : 1;

        p.crystals = (p.crystals || 0) + gain;
        p.infantry.soldiers = Math.min(25, (p.infantry.soldiers || 0) + soldierGain);
        systemNotify(`+${gain} Cristales de Maná y +${soldierGain} Soldado(s) de Sombra reclutado(s).`, "gold");
    } else {
        systemNotify("Extracción Fallida. El alma resistió el llamado y se desvaneció.", "danger");
        if (typeof _evalArcAriseFail === "function") _evalArcAriseFail();
    }
}
/* ==========================================================================
   7. SANTUARIO DEL MONARCA: CUADRÍCULA DE RETRATOS Y CAJÓN DESPLEGABLE
   ========================================================================== */
let selectedCommanderInspectId = null;
let selectedCommanderBackTab = {};
let selectedInfantryInspectId = null;

window.toggleCommanderCardInspect = function(cmdId) {
    selectedCommanderInspectId = (selectedCommanderInspectId === cmdId) ? null : cmdId;
    renderShadowSanctuary();
    requestAnimationFrame(() => {
        let cardEl = document.querySelector(`.sl-cmd-portrait-card[data-cmd-card="${cmdId}"]`);
        if (cardEl) {
            cardEl.classList.remove('sl-cmd-edge-scan', 'sl-cmd-sheen-sweep');
            void cardEl.offsetWidth;
            cardEl.classList.add('sl-cmd-edge-scan', 'sl-cmd-sheen-sweep');
            if (cardEl._slSheenTimer) clearTimeout(cardEl._slSheenTimer);
            cardEl._slSheenTimer = setTimeout(() => {
                cardEl.classList.remove('sl-cmd-edge-scan', 'sl-cmd-sheen-sweep');
                cardEl._slSheenTimer = null;
            }, 820);
        }
    });
};

window.switchCmdBackTab = function(ev, cmdId, tabName) {
    if (ev) ev.stopPropagation();
    selectedCommanderBackTab[cmdId] = tabName;
    renderShadowSanctuary();
};

window.toggleInfantryCardInspect = function(infKey) {
    selectedInfantryInspectId = (selectedInfantryInspectId === infKey) ? null : infKey;
    renderShadowSanctuary();
};

// Reescribe el HTML solo si cambió algo visible. El SVG se excluye de la firma porque su id
// interno cambia en cada render; así la animación de respiración del Comandante no se reinicia.
function _setGuardedHtml(el, html) {
    if (!el) return;
    let sig = html.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>');
    if (el.dataset.renderSig === sig && el.childElementCount > 0) return;
    el.dataset.renderSig = sig;
    el.innerHTML = html;
}

const COMMANDER_REVEAL_RULES = {
    igris: { teaserLvl: 35, canExtract: () => (p.level || 1) >= 40, teaserHint: 'Presencia carmesí detectada tras el Cambio de Clase (Niv. 40).' },
    tank:  { teaserLvl: 43, canExtract: () => (p.level || 1) >= 48 || (p.stats && p.stats.str >= 3.8) || (Array.isArray(p.clearedDungeons) && p.clearedDungeons.includes('dung_red_ice')), teaserHint: 'Fluctuación glacial detectada en territorio Hyakki (Niv. 48 o Portal Rojo).' },
    iron:  { teaserLvl: 47, canExtract: () => (p.level || 1) >= 52 || (p.stats && p.stats.str >= 4.0), teaserHint: 'Eco de acero colosal resonando en el vacío (Niv. 52 o STR 4.00).' },
    tusk:  { teaserLvl: 67, canExtract: () => (p.level || 1) >= 72 || (p.stats && p.stats.int >= 4.5) || (typeof hasEquippedItem === 'function' && hasEquippedItem('eq_w_kargalgan')), teaserHint: 'Cántico ígneo de los Altos Orcos aproximándose (Niv. 72 u Orbe de Avaricia).' },
    beru:  { teaserLvl: 77, canExtract: () => !!p.jejuCleared || (p.level || 1) >= 90, teaserHint: 'Instinto depredador de Rango S proveniente del sur (Isla de Jeju Niv. 82).' }
};

function _renderPreMonarchHunterCore(altarEl, cmdCont, infCont) {
    if (typeof ensureHunterSkills === 'function') ensureHunterSkills();
    const tabGacha = document.getElementById('tab-gacha');
    if (tabGacha) {
        tabGacha.querySelectorAll('.section-header').forEach((h, i) => {
            if (i === 0) {
                let sp = h.querySelector('span');
                if (sp) sp.textContent = 'Núcleo del Cazador';
                let btn = h.querySelector('button');
                if (btn) btn.style.display = 'none';
            } else {
                h.style.display = 'none';
            }
        });
        let slotsGrid = tabGacha.querySelector('.army-slots-grid-3');
        if (slotsGrid) slotsGrid.style.display = 'none';
    }

    let lvl = p.level || 1;
    let pct = Math.min(100, Math.floor((lvl / 40) * 100));
    let now = Date.now();

    if (altarEl) {
        altarEl.classList.add('resting-compact');
        _setGuardedHtml(altarEl, `
            <div class="altar-info-bar" style="margin-top:0; width:100%; padding:14px; text-align:left;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <span style="font-size:0.86em; font-weight:700; color:#ffffff; letter-spacing:1px;">[ CLASE: NINGUNA ]</span>
                    <span style="font-family:'Share Tech Mono', monospace; font-size:0.74em; color:#7dd3fc;">CAMBIO DE CLASE: NIV. ${lvl}/40</span>
                </div>
                <div class="bar-wrap" style="height:6px; margin-bottom:8px;">
                    <div class="bar-fill xp-bar" style="width:${pct}%;"></div>
                </div>
                <div style="font-size:0.76em; color:#94a3b8; line-height:1.4;">
                    Aún no has despertado la autoridad sobre las sombras. Perfecciona tus habilidades de Cazador hasta alcanzar el <b style="color:#e0f2fe;">Nivel 40</b>.
                </div>
            </div>
        `);
    }

    if (cmdCont && typeof HUNTER_SKILLS_META !== 'undefined' && p.hunterSkills) {
        const buildSkillCard = (k) => {
            let meta = HUNTER_SKILLS_META[k];
            let sk = p.hunterSkills[k];
            if (!meta || !sk) return '';
            let isMax = sk.lvl >= meta.maxLvl;
            let spct = isMax ? 100 : Math.min(100, Math.floor(((sk.xp || 0) / Math.max(1, sk.maxXp || 50)) * 100));
            let cdRem = (sk.cdUntil && now < sk.cdUntil) ? Math.ceil((sk.cdUntil - now) / 1000) : 0;
            let actBtn = meta.type === 'active'
                ? `<button class="btn ${cdRem > 0 ? 'btn-blue' : 'btn-main'}" style="width:100%; margin-top:8px; padding:7px !important; font-size:0.7em !important;" onclick="castHunterSkill('${k}')">${cdRem > 0 ? `ENFRIAMIENTO (${cdRem}s)` : `ACTIVAR (-${meta.mpCost} MP)`}</button>`
                : '';
            return `
            <div class="card" style="flex-direction:column; align-items:stretch; padding:11px 13px !important; margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                    <span style="font-weight:700; color:#ffffff; font-size:0.9em;">${meta.name} <span style="color:#7dd3fc;">Nv.${sk.lvl}/${meta.maxLvl}</span></span>
                    <span style="font-family:'Share Tech Mono', monospace; font-size:0.68em; color:#94a3b8;">${isMax ? 'MÁX' : `${sk.xp}/${sk.maxXp}`}</span>
                </div>
                <div class="bar-wrap" style="height:4px; margin-bottom:6px;"><div class="bar-fill xp-bar" style="width:${spct}%;"></div></div>
                <div style="font-size:0.76em; color:#cbd5e1; line-height:1.38;">${meta.desc(sk.lvl)}</div>
                ${actBtn}
            </div>`;
        };

        let activesHtml = ['sprint', 'vital_strike', 'bloodlust', 'rulers_touch'].map(buildSkillCard).join('');
        let passivesHtml = ['longevity', 'tenacity', 'dagger_mastery'].map(buildSkillCard).join('');

        let teaserHtml = '';
        if (lvl >= 35) {
            teaserHtml = `
            <div class="card" style="flex-direction:column; align-items:center; text-align:center; padding:16px !important; margin-top:14px; border-color:rgba(125,211,252,0.75) !important;">
                <div style="font-family:'Share Tech Mono', monospace; font-size:0.7em; color:#7dd3fc; letter-spacing:1.4px; margin-bottom:6px;">[ ANOMALÍA DETECTADA A ${40 - lvl} NIVELES ]</div>
                <div style="width:86px; height:86px; margin-bottom:6px;">${getCommanderSVG('min_unknown', 'idle')}</div>
                <div style="font-weight:700; color:#ffffff; font-size:0.95em;">??? // CABALLERO CARMESÍ</div>
                <div style="font-size:0.76em; color:#94a3b8; margin-top:4px;">Una presencia hostil aguarda tras el Cambio de Clase (Nivel 40).</div>
            </div>`;
        }

        _setGuardedHtml(cmdCont, `
            <div style="font-family:'Exo 2', sans-serif; font-size:0.78em; font-weight:700; color:#e0f2fe; letter-spacing:1.4px; margin:8px 0;">[ HABILIDADES ACTIVAS ]</div>
            ${activesHtml}
            <div style="font-family:'Exo 2', sans-serif; font-size:0.78em; font-weight:700; color:#7dd3fc; letter-spacing:1.4px; margin:14px 0 8px 0;">[ HABILIDADES PASIVAS ]</div>
            ${passivesHtml}
            ${teaserHtml}
        `);
    }

    if (infCont) {
        infCont.innerHTML = '';
        infCont.dataset.renderSig = '';
    }
}

function renderShadowSanctuary() {
    ensureShadowStructure();
    let now = Date.now();
    let altarEl = document.getElementById('shadow-altar-showcase');
    let cmdCont = document.getElementById('commanders-list-container');
    let infCont = document.getElementById('infantry-list-container');
    let minCont = document.getElementById('min-sanctuary-container');
    if (minCont) { minCont.style.display = 'none'; minCont.innerHTML = ''; }

    let hasAnyUnlockedCmd = ['igris', 'tank', 'iron', 'tusk', 'beru'].some(k => p.shadowArmy[k] && p.shadowArmy[k].unlocked);
    if ((p.level || 1) < 40 && !hasAnyUnlockedCmd) {
        _renderPreMonarchHunterCore(altarEl, cmdCont, infCont);
        return;
    }

    // Restaurar estructura completa del Trono a partir de Nivel 40
    const tabGacha = document.getElementById('tab-gacha');
    if (tabGacha) {
        tabGacha.querySelectorAll('.section-header').forEach((h, i) => {
            h.style.display = 'flex';
            if (i === 0) {
                let sp = h.querySelector('span');
                if (sp) sp.textContent = 'Trono de las Sombras';
                let btn = h.querySelector('button');
                if (btn) btn.style.display = 'inline-block';
            }
        });
        let slotsGrid = tabGacha.querySelector('.army-slots-grid-3');
        if (slotsGrid) slotsGrid.style.display = 'grid';
    }

    let maxSlots = getMaxShadowSlots();

    // 1. TRONO SUPERIOR
    if (altarEl) {
        let activeCmdId = (p.equippedShadows && p.equippedShadows.length > 0)
            ? (p.equippedShadows.includes(currentShowcaseCmd) ? currentShowcaseCmd : p.equippedShadows[0])
            : null;

        if (activeCmdId && COMMANDERS_META[activeCmdId]) {
            altarEl.classList.remove('resting-compact');
            let meta = COMMANDERS_META[activeCmdId];
            let st = p.shadowArmy[activeCmdId];
            let effCost = getEffectiveActiveCost(activeCmdId);
            let customIdleSvg = getCommanderSVG(activeCmdId, 'idle');

            let selectorHtml = '';
            if (p.equippedShadows.length > 1) {
                selectorHtml = `<div style="display:flex; gap:6px; z-index:4; margin-bottom:8px; flex-wrap:wrap; justify-content:center;">` +
                    p.equippedShadows.map(cid => {
                        let m = COMMANDERS_META[cid];
                        let isSel = (cid === activeCmdId);
                        return `<button class="btn ${isSel ? 'btn-main' : 'btn-blue'}" style="padding:4px 10px; font-size:0.72em;" onclick="selectShowcaseCommander('${cid}')">${m.name}</button>`;
                    }).join('') + `</div>`;
            }

            _setGuardedHtml(altarEl, `
                <div class="altar-snow-bg"></div>
                ${selectorHtml}
                <div class="commander-svg-stage live-anim-active" id="throne-cmd-stage" onclick="setCommanderAnim('#throne-cmd-stage', 'attack', 650)">${customIdleSvg}</div>
                <div class="altar-info-bar">
                    <div style="font-size:1.12em; font-weight:700; color:#f8fafc; text-transform:uppercase; letter-spacing:1.5px; text-shadow:0 0 10px rgba(0,229,255,0.6);">
                        ${meta.name} • NIV. ${st.level || 1}
                    </div>
                    <div style="font-size:0.78em; color:#94a3b8; margin:3px 0 8px 0;">
                        ${meta.title} (<span style="color:#7dd3fc;">-${meta.mpDrain} MP/min base</span>)
                    </div>
                    <div style="display:flex; gap:8px;">
                        <button class="btn btn-main" style="flex:1; padding:8px; font-size:0.76em;" onclick="castCommanderActive('${activeCmdId}')">${meta.activeName} (-${effCost} MP)</button>
                        <button class="btn btn-blue" style="flex:1; padding:8px; font-size:0.76em;" onclick="toggleEquipCommander('${activeCmdId}')">GUARDAR EN SOMBRA</button>
                    </div>
                </div>`);

            const shouldEmerge = (window._pendingThroneEmerge === activeCmdId) ||
                (window._lastThroneCmdId && window._lastThroneCmdId !== activeCmdId);
            window._lastThroneCmdId = activeCmdId;
            if (shouldEmerge) {
                window._pendingThroneEmerge = null;
                requestAnimationFrame(() => {
                    const stg = document.getElementById('throne-cmd-stage');
                    if (stg && !document.hidden) {
                        const reduced = (window.SLFX && typeof window.SLFX.prefersReducedMotion === 'function')
                            ? window.SLFX.prefersReducedMotion()
                            : Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
                        if (!reduced) {
                            stg.querySelectorAll('.sl-throne-shadow-pool, .sl-throne-mana-mote').forEach(n => n.remove());

                            const pool = document.createElement('div');
                            pool.className = 'sl-throne-shadow-pool';
                            stg.appendChild(pool);
                            setTimeout(() => { if (pool.parentNode) pool.remove(); }, 760);

                            const svgEl = stg.querySelector('svg');
                            if (svgEl && typeof svgEl.animate === 'function') {
                                svgEl.animate([
                                    { clipPath: 'inset(100% 0 0 0)', transform: 'translate3d(0, 18px, 0)', opacity: 0.45 },
                                    { clipPath: 'inset(18% 0 0 0)', transform: 'translate3d(0, 5px, 0)', opacity: 0.96, offset: 0.68 },
                                    { clipPath: 'inset(0% 0 0 0)', transform: 'translate3d(0, 0, 0)', opacity: 1 }
                                ], {
                                    duration: 460,
                                    delay: 75,
                                    easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                                    fill: 'both'
                                }).onfinish = () => {
                                    svgEl.style.clipPath = '';
                                    svgEl.style.transform = '';
                                    svgEl.style.opacity = '';
                                };
                            }

                            const moteCount = 7;
                            for (let mi = 0; mi < moteCount; mi++) {
                                const mote = document.createElement('span');
                                mote.className = 'sl-throne-mana-mote' + (mi % 2 === 1 ? ' is-cyan' : '');
                                const leftPct = 22 + ((mi / (moteCount - 1)) * 56) + ((mi % 2 === 0 ? -3 : 3));
                                const driftX = ((mi % 3) - 1) * 14;
                                const riseY = -(70 + (mi % 4) * 28);
                                const dur = 520 + (mi % 3) * 110;
                                const delay = mi * 40;
                                mote.style.left = `${leftPct.toFixed(1)}%`;
                                stg.appendChild(mote);
                                if (typeof mote.animate === 'function') {
                                    const mAnim = mote.animate([
                                        { transform: 'translate3d(0, 0, 0) scale(0.4)', opacity: 0 },
                                        { transform: `translate3d(${(driftX * 0.4).toFixed(1)}px, ${(riseY * 0.4).toFixed(1)}px, 0) scale(1.1)`, opacity: 0.95, offset: 0.35 },
                                        { transform: `translate3d(${driftX}px, ${riseY}px, 0) scale(0.25)`, opacity: 0 }
                                    ], {
                                        duration: dur,
                                        delay: delay,
                                        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                                        fill: 'forwards'
                                    });
                                    mAnim.onfinish = () => { if (mote.parentNode) mote.remove(); };
                                    mAnim.oncancel = () => { if (mote.parentNode) mote.remove(); };
                                }
                                setTimeout(() => { if (mote.parentNode) mote.remove(); }, dur + delay + 140);
                            }
                        }
                    }
                });
            }
        } else {
            window._lastThroneCmdId = null;
            altarEl.classList.add('resting-compact');
            let firstUnlockedCmd = Object.keys(COMMANDERS_META).find(k => p.shadowArmy[k] && p.shadowArmy[k].unlocked);
            let surgeBtnHtml = firstUnlockedCmd
                ? `<button class="btn btn-main" style="padding:8px 14px; font-size:0.78em; flex-shrink:0;" onclick="toggleEquipCommander('${firstUnlockedCmd}')">¡SURGE!</button>`
                : `<button class="btn btn-blue" style="padding:8px 12px; font-size:0.72em; flex-shrink:0; opacity:0.5; cursor:not-allowed;" disabled>${getHoloLockSVG(12, "#94a3b8")} SELLADO</button>`;

            _setGuardedHtml(altarEl, `
                <div class="altar-info-bar" style="margin-top:0; display:flex; justify-content:space-between; align-items:center; gap:10px; padding:10px 14px; width:100%;">
                    <div style="text-align:left;">
                        <div style="font-size:0.9em; font-weight:700; color:#cbd5e1; letter-spacing:1px;">TRONO EN REPOSO ABSOLUTO</div>
                        <div style="font-size:0.74em; color:#7dd3fc; font-family:'Share Tech Mono', monospace;">Consumo: 0 MP/min (Núcleo Estable)</div>
                    </div>
                    ${surgeBtnHtml}
                </div>`);
        }
    }

    // 2. RANURAS DE COMANDANTES DESPLEGADOS
    for (let i = 1; i <= 3; i++) {
        let slotEl = document.getElementById(`slot-shadow-${i}`);
        if (!slotEl) continue;

        if (i > maxSlots) {
            slotEl.className = "shadow-slot locked-slot";
            slotEl.onclick = null;
            let cond = (i === 2)
                ? `Niv.45 o STR+INT: ${Math.floor((p.stats.str + p.stats.int) * 10)}/500`
                : `Niv.75 + INT ${p.stats.int.toFixed(2)}/4.50`;
            _setGuardedHtml(slotEl, `<span class="lock-icon">${getHoloLockSVG(24, "#64748b")}</span><span class="slot-lock-text" style="color:#94a3b8;">RANURA ${i}</span><span class="slot-2-condition" style="color:#64748b;">${cond}</span>`);
        } else {
            let cmdId = p.equippedShadows[i - 1];
            if (cmdId && COMMANDERS_META[cmdId]) {
                let meta = COMMANDERS_META[cmdId];
                let cmdState = p.shadowArmy[cmdId];
                slotEl.className = "shadow-slot active-slot";
                slotEl.onclick = () => toggleCommanderCardInspect(cmdId);
                _setGuardedHtml(slotEl, `
                    <div class="slot-live-model static-shadow-pose" style="width:74px; height:74px; margin:0 auto;">${getCommanderSVG(cmdId, 'idle')}</div>
                    <div style="color:#f8fafc; font-weight:700; font-size:0.8em; letter-spacing:0.8px;">${meta.name.replace('Comandante ', '').toUpperCase()}</div>
                    <div style="font-size:0.68em; color:#7dd3fc; font-family:'Share Tech Mono', monospace;">NV.${cmdState.level || 1} • -${meta.mpDrain} MP/m</div>
                    <button class="btn btn-blue" style="width:100%; padding:4px; font-size:0.62em; margin-top:4px;" onclick="event.stopPropagation(); toggleEquipCommander('${cmdId}')">GUARDAR</button>`);
            } else {
                slotEl.className = "shadow-slot";
                slotEl.onclick = null;
                _setGuardedHtml(slotEl, `<span class="slot-1-meta" style="color:#64748b;">[RANURA ${i} LIBRE]</span><span style="font-size:0.7em; color:#94a3b8; margin-top:4px;">0 MP/m</span><span style="font-size:0.65em; color:#475569;">Toca una sombra abajo</span>`);
            }
        }
    }

    // 3. PANTEÓN PROGRESIVO (-5 NIVELES DE ANTICIPACIÓN)
    if (cmdCont) {
        let discountBanner = (p.sovereignCritDiscount && hasAnyUnlockedCmd)
            ? `<div style="margin-bottom:12px; padding:8px 12px; background:rgba(14,165,233,0.12); border:1px solid rgba(125,211,252,0.5); color:#e0f2fe; font-size:0.8em; font-weight:600; text-align:center;">AUTORIDAD DEL SOBERANO: Tu próxima Habilidad Activa cuesta <b style="color:#7dd3fc;">-50% MP</b>.</div>`
            : '';

        let gridHtml = `<div class="sl-cmd-portrait-grid">`;

        Object.keys(COMMANDERS_META).forEach(key => {
            let meta = COMMANDERS_META[key];
            let st = p.shadowArmy[key];
            let rule = COMMANDER_REVEAL_RULES[key];
            let canExtractNow = rule ? rule.canExtract() : true;
            let showTeaser = rule ? ((p.level || 1) >= rule.teaserLvl) : true;

            // Oculto por completo si aún faltan más de 5 niveles y no está desbloqueado
            if (!st.unlocked && !canExtractNow && !showTeaser) return;

            let isSelected = (selectedCommanderInspectId === key);

            // Modo Teaser misterioso (entre -5 y -1 niveles antes de cumplir el requisito)
            if (!st.unlocked && !canExtractNow) {
                gridHtml += `
                <div class="sl-cmd-portrait-card locked-card ${isSelected ? 'is-flipped' : ''}" data-cmd-card="${key}" onclick="toggleCommanderCardInspect('${key}')">
                    <div class="sl-cmd-flip-inner">
                        <div class="sl-cmd-face-front">
                            <span class="sl-cmd-mini-badge locked">PRÓXIMO</span>
                            <div class="sl-cmd-portrait-figure static-shadow-pose">
                                ${getCommanderSVG('min_unknown', 'idle')}
                            </div>
                            <div class="sl-cmd-portrait-name">??? <span class="sl-censored-glitch">[ █████ ]</span></div>
                        </div>
                        <div class="sl-cmd-face-back">
                            <div class="sl-cmd-back-head">
                                <span style="font-size:0.74em; font-weight:700; color:#cbd5e1;">PRESENCIA <span class="sl-censored-glitch">[ █████ ]</span></span>
                                <span style="font-family:'Share Tech Mono', monospace; font-size:0.6em; color:#7dd3fc;">${meta.reqText}</span>
                            </div>
                            <div class="sl-cmd-back-scroll" style="color:#94a3b8; font-size:0.74em;">
                                ${rule.teaserHint}
                            </div>
                        </div>
                    </div>
                </div>`;
                return;
            }

            let isEquipped = p.equippedShadows.includes(key);
            let isCooldown = (key === 'tank' && st.cooldownUntil && now < st.cooldownUntil);
            let shortName = meta.name.replace('Comandante ', '').split(' ')[0].toUpperCase();
            let effCost = getEffectiveActiveCost(key);
            let dynTxt = getCommanderDynamicText(key);
            let upCost = (key === 'igris') ? 1 : 2;
            let activeTab = selectedCommanderBackTab[key] || 'passive';

            let topBadge = '';
            if (!st.unlocked) topBadge = `<span class="sl-cmd-mini-badge locked">${getHoloLockSVG(11, "#94a3b8")}</span>`;
            else if (isEquipped) topBadge = `<span class="sl-cmd-mini-badge active">EN CAMPO</span>`;
            else if (isCooldown) topBadge = `<span class="sl-cmd-mini-badge locked">24H</span>`;

            let skillContentHtml = (activeTab === 'active')
                ? `<div style="color:#e0f2fe; font-weight:700; font-size:0.74em; margin-bottom:3px;">${meta.activeName.toUpperCase()} (-${effCost}MP)</div><div>${dynTxt.active}</div>`
                : `<div style="color:#7dd3fc; font-weight:700; font-size:0.72em; margin-bottom:3px;">DRENAJE: -${meta.mpDrain} MP/MIN</div><div>${dynTxt.passive}</div>`;

            let isAriseCd = (!st.unlocked && st.ariseCooldownUntil && now < st.ariseCooldownUntil);
            let ariseCdMins = isAriseCd ? Math.ceil((st.ariseCooldownUntil - now) / 60000) : 0;
            let dockHtml = !st.unlocked
                ? `<div class="sl-cmd-action-dock" style="grid-template-columns: 1fr;" onclick="event.stopPropagation()">
                    <div class="sl-dock-chip ${isAriseCd ? '' : 'primary-chip'}" onclick="unlockCommanderWithCrystals('${key}')">${getHoloLockSVG(10, "#ffffff")} ${isAriseCd ? `REPOSO (${ariseCdMins}m)` : 'EXTRAER (4 CM)'}</div>
                   </div>`
                : `<div class="sl-cmd-action-dock" onclick="event.stopPropagation()">
                    <div class="sl-dock-chip ${isEquipped ? '' : 'primary-chip'}" onclick="${isCooldown ? '' : `toggleEquipCommander('${key}')`}">${isCooldown ? 'REPOSO' : (isEquipped ? 'GUARDAR' : '¡SURGE!')}</div>
                    <div class="sl-dock-chip" onclick="upgradeCommander('${key}')">+NV (${upCost}CM)</div>
                   </div>`;

            let cardStateClass = `${isEquipped ? 'equipped-card' : ''} ${isSelected ? 'is-flipped' : ''} ${!st.unlocked ? 'locked-card' : ''}`.trim();

            gridHtml += `
            <div class="sl-cmd-portrait-card ${cardStateClass}" data-cmd-card="${key}" onclick="toggleCommanderCardInspect('${key}')">
                <div class="sl-cmd-flip-inner">
                    <div class="sl-cmd-face-front">
                        ${topBadge}
                        <div class="sl-cmd-portrait-figure static-shadow-pose">${getCommanderSVG(key, 'idle')}</div>
                        <div class="sl-cmd-portrait-name">${shortName} <span style="color:#7dd3fc; font-size:0.85em;">NV.${st.level || 1}</span></div>
                    </div>
                    <div class="sl-cmd-face-back">
                        <div class="sl-cmd-back-head">
                            <span style="font-size:0.76em; font-weight:700; color:#f8fafc;">${shortName} NV.${st.level || 1}</span>
                            <div class="sl-cmd-back-tabs" onclick="event.stopPropagation()">
                                <span class="sl-cmd-back-tab ${activeTab === 'passive' ? 'active' : ''}" onclick="switchCmdBackTab(event, '${key}', 'passive')">PASIVA</span>
                                <span class="sl-cmd-back-tab ${activeTab === 'active' ? 'active' : ''}" onclick="switchCmdBackTab(event, '${key}', 'active')">ACTIVA</span>
                            </div>
                        </div>
                        <div class="sl-cmd-back-scroll">
                            ${skillContentHtml}
                            ${!st.unlocked ? `<div style="margin-top:4px; color:#93c5fd; font-size:0.9em;">Req: ${meta.reqText}</div>` : ''}
                        </div>
                        ${dockHtml}
                    </div>
                </div>
            </div>`;
        });

        // 6.ª TARJETA: MIN BYUNG-GYU (Aparece a -5 niveles de Isla de Jeju: Niv. 77+)
        let minObj = (p.shadowArmy && p.shadowArmy.min) ? p.shadowArmy.min : { unlocked: false, usedForever: false };
        let showMinCard = (p.level >= 77) || p.jejuCleared || minObj.unlocked || minObj.usedForever;

        if (showMinCard) {
            let isMinSelected = (selectedCommanderInspectId === 'min');
            if (minObj.usedForever) {
                gridHtml += `
                <div class="sl-cmd-portrait-card liberated-soul-card ${isMinSelected ? 'is-flipped' : ''}" data-cmd-card="min" onclick="toggleCommanderCardInspect('min')">
                    <div class="sl-cmd-flip-inner">
                        <div class="sl-cmd-face-front">
                            <span class="sl-cmd-mini-badge locked">LIBERADO</span>
                            <div class="sl-cmd-portrait-figure static-shadow-pose">${getCommanderSVG('min', 'idle')}</div>
                            <div class="sl-cmd-portrait-name">MIN BYUNG-GYU</div>
                        </div>
                        <div class="sl-cmd-face-back">
                            <div class="sl-cmd-back-head">
                                <span style="font-size:0.74em; font-weight:700; color:#94a3b8;">MIN BYUNG-GYU</span>
                                <span style="font-family:'Share Tech Mono', monospace; font-size:0.58em; color:#64748b;">EN PAZ</span>
                            </div>
                            <div class="sl-cmd-back-scroll" style="color:#94a3b8; font-size:0.71em; line-height:1.38;">
                                Cazador Sanador de Rango S que murió en la Isla de Jeju. Su alma fue tan noble que aceptó surgir una última vez para poder curar. No puedes usar su habilidad ya que su alma fue liberada.
                            </div>
                        </div>
                    </div>
                </div>`;
            } else if (p.jejuCleared || minObj.unlocked) {
                gridHtml += `
                <div class="sl-cmd-portrait-card equipped-card ${isMinSelected ? 'is-flipped' : ''}" data-cmd-card="min" onclick="toggleCommanderCardInspect('min')">
                    <div class="sl-cmd-flip-inner">
                        <div class="sl-cmd-face-front">
                            <span class="sl-cmd-mini-badge active">1 ÚNICO USO</span>
                            <div class="sl-cmd-portrait-figure static-shadow-pose">${getCommanderSVG('min', 'idle')}</div>
                            <div class="sl-cmd-portrait-name">MIN BYUNG-GYU <span style="color:#7dd3fc; font-size:0.82em;">R-S</span></div>
                        </div>
                        <div class="sl-cmd-face-back">
                            <div class="sl-cmd-back-head">
                                <span style="font-size:0.74em; font-weight:700; color:#f8fafc;">LUZ DE RESURRECCIÓN</span>
                                <span style="font-family:'Share Tech Mono', monospace; font-size:0.6em; color:#7dd3fc;">1 USO</span>
                            </div>
                            <div class="sl-cmd-back-scroll" style="font-size:0.7em;">
                                <div style="margin-bottom:3px;"><b style="color:#e0f2fe;">MILAGRO ÚNICO:</b> 100% HP/SP/MP, Escudo al máximo (<b style="color:#7dd3fc;">+800/800</b>), anula cualquier Penalización y otorga <b style="color:#7dd3fc;">+0.50 STR/INT, +1 Nv. Longevidad y Logro Oculto</b> antes de liberar su alma.</div>
                            </div>
                            <div class="sl-cmd-action-dock" style="grid-template-columns: 1fr;" onclick="event.stopPropagation()">
                                <div class="sl-dock-chip primary-chip" onclick="triggerMinByungGyuMiracle(false)">INVOCAR Y LIBERAR ALMA</div>
                            </div>
                        </div>
                    </div>
                </div>`;
            } else {
                gridHtml += `
                <div class="sl-cmd-portrait-card locked-card ${isMinSelected ? 'is-flipped' : ''}" data-cmd-card="min" onclick="toggleCommanderCardInspect('min')">
                    <div class="sl-cmd-flip-inner">
                        <div class="sl-cmd-face-front">
                            <span class="sl-cmd-mini-badge locked">ISLA JEJU</span>
                            <div class="sl-cmd-portrait-figure static-shadow-pose">${getCommanderSVG('min_unknown', 'idle')}</div>
                            <div class="sl-cmd-portrait-name">??? <span style="color:#64748b; font-size:0.82em;">RANGO S</span></div>
                        </div>
                        <div class="sl-cmd-face-back">
                            <div class="sl-cmd-back-head">
                                <span style="font-size:0.74em; font-weight:700; color:#cbd5e1;">ALMA DESCONOCIDA</span>
                                <span style="font-family:'Share Tech Mono', monospace; font-size:0.6em; color:#7dd3fc;">NIV. 82</span>
                            </div>
                            <div class="sl-cmd-back-scroll" style="color:#94a3b8; font-size:0.72em;">
                                Una cálida fluctuación de maná de Rango S resuena desde el sur. Despeja la incursión <b style="color:#e0f2fe;">Isla de Jeju (Niv. 82)</b> en el Sonar para revelar esta sombra.
                            </div>
                        </div>
                    </div>
                </div>`;
            }
        }

        gridHtml += `</div>`;
        _setGuardedHtml(cmdCont, discountBanner + gridHtml);
    }

    // 4. LEGIÓN DE INFANTERÍA + EXPEDICIONES
    if (infCont) {
        if (!p.infantryDisabled) p.infantryDisabled = {};
        let totalUnits = Object.values(p.infantry || {}).reduce((a, b) => a + b, 0);

        let expHtml = '';
        let nowMs = Date.now();
        if (p.activeExpedition && p.activeExpedition.endsAt) {
            let remMs = p.activeExpedition.endsAt - nowMs;
            let sentTotal = p.activeExpedition.sentTotal || totalUnits;
            let pTitle = p.activeExpedition.portalTitle || 'Portal Conquistado';
            let pRank = p.activeExpedition.portalRank || 'E';

            if (remMs <= 0) {
                expHtml = `
                <div class="card" style="flex-direction:column; align-items:stretch; margin-bottom:14px; border-color:#00e5ff !important;">
                    <div class="card-title" style="color:#f8fafc;">EXPEDICIÓN COMPLETADA [RANGO ${pRank}]</div>
                    <div class="card-desc" style="color:#bae6fd;">Tus <b>${sentTotal} sombras</b> han regresado de <b>[${pTitle}]</b> con el 100% del botín recolectado.</div>
                    <button class="btn btn-main" style="width:100%;" onclick="claimInfantryExpedition(false)">RECLAMAR 100% DEL BOTÍN</button>
                </div>`;
            } else {
                let minsLeft = Math.ceil(remMs / 60000);
                let hrs = Math.floor(minsLeft / 60);
                let mns = minsLeft % 60;
                let totalDurMs = (p.activeExpedition.hours || 2) * 3600000;
                let progressPct = Math.min(99, Math.max(1, Math.floor(((totalDurMs - remMs) / totalDurMs) * 100)));

                expHtml = `
                <div class="card" style="flex-direction:column; align-items:stretch; margin-bottom:14px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                        <span style="font-weight:700; color:#e0f2fe; font-size:0.95em;">FARMEANDO: ${pTitle}</span>
                        <span class="card-tag ${pRank}">RANGO ${pRank}</span>
                    </div>
                    <div class="card-desc" style="color:#94a3b8; margin-bottom:8px;">
                        <b>${sentTotal} sombras</b> en el portal (Sus pasivas están en pausa). Restante: <b style="color:#f8fafc;">${hrs}h ${mns}m</b> (${progressPct}%).
                    </div>
                    <div class="bar-wrap" style="height:5px; margin-bottom:10px;">
                        <div class="bar-fill xp-bar" style="width:${progressPct}%;"></div>
                    </div>
                    <button class="btn btn-red" style="width:100%; padding:9px;" onclick="recallInfantryExpeditionEarly()">
                        EXTRAER SOMBRAS AHORA (-20% BOTÍN EXTRAÍDO)
                    </button>
                </div>`;
            }
        } else {
            let clearedCount = Array.isArray(p.clearedDungeons) ? p.clearedDungeons.length : 0;
            expHtml = `
            <div class="card" style="flex-direction:column; align-items:stretch; margin-bottom:14px;">
                <div class="card-title" style="color:#f8fafc;">EXPEDICIONES DE RECOLECCIÓN (${totalUnits} UNIDADES)</div>
                <div class="card-desc" style="color:#94a3b8;">Envía tus sombras de soporte a farmear portales ya despejados (<b>${clearedCount} disponibles</b>). Mientras farmean en un portal, no otorgan sus pasivas en base.</div>
                <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; width:100%;">
                    <button class="btn btn-blue" style="padding:8px 4px; font-size:0.74em;" onclick="startInfantryExpedition(2)">2 HORAS</button>
                    <button class="btn btn-blue" style="padding:8px 4px; font-size:0.74em;" onclick="startInfantryExpedition(4)">4 HORAS</button>
                    <button class="btn btn-main" style="padding:8px 4px; font-size:0.74em;" onclick="startInfantryExpedition(8)">8 HORAS</button>
                </div>
            </div>`;
        }

        let rowsHtml = '';
        Object.keys(INFANTRY_META).forEach(k => {
            let inf = INFANTRY_META[k];
            let count = p.infantry[k] || 0;
            let sentCount = (p.activeExpedition && p.activeExpedition.sentUnits && p.activeExpedition.sentUnits[k]) ? p.activeExpedition.sentUnits[k] : 0;
            let availCount = Math.max(0, count - sentCount);
            let isOff = !!p.infantryDisabled[k];
            let isExpanded = (selectedInfantryInspectId === k);
            let gCostStr = (inf.goldCost || 200).toLocaleString('en-US');
            let statusBadge = sentCount > 0
                ? `${availCount}/${count} (${sentCount} EN PORTAL)`
                : `${count}/${inf.max}${isOff ? ' PAUSA' : ''}`;

            rowsHtml += `
            <div class="card" style="flex-direction:column; align-items:stretch; margin-bottom:8px; padding:11px 14px !important; opacity:${(isOff || (count > 0 && availCount === 0)) ? '0.6' : '1'}; cursor:pointer;" onclick="toggleInfantryCardInspect('${k}')">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
                    <div style="display:flex; align-items:center; gap:8px; flex:1; min-width:0; flex-wrap:wrap;">
                        <span style="font-weight:700; color:#f8fafc; font-size:0.95em;">${inf.name}</span>
                        <span style="font-family:'Share Tech Mono', monospace; font-size:0.7em; color:${sentCount > 0 ? '#7dd3fc' : '#a5b4fc'}; border:1px solid rgba(165,180,252,0.35); padding:1px 6px; background:rgba(30,41,59,0.6);">${statusBadge}</span>
                    </div>
                    <div style="display:flex; gap:6px; align-items:center; flex-shrink:0;" onclick="event.stopPropagation()">
                        ${count > 0 ? `<button class="btn btn-blue" style="padding:5px 8px; font-size:0.65em;" onclick="toggleInfantryUnit('${k}')">${isOff ? 'ACTIVAR' : 'PAUSAR'}</button>` : ''}
                        <button class="btn btn-main" style="padding:6px 10px; font-size:0.72em;" onclick="recruitInfantry('${k}', true)">+1 (${gCostStr}G)</button>
                    </div>
                </div>
                ${isExpanded ? `<div style="margin-top:8px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.2); font-size:0.8em; color:#94a3b8; line-height:1.45;">${inf.desc}</div>` : ''}
            </div>`;
        });

        _setGuardedHtml(infCont, expHtml + rowsHtml);
    }
}

const EXPEDITION_RANK_MULTS = { 'E': 1.0, 'D': 1.5, 'C': 2.2, 'B': 3.2, 'A': 4.8, 'S': 7.5, 'SSS': 12.0 };
let _pendingExpHours = 2;

function startInfantryExpedition(hours) {
    ensureShadowStructure();
    let totalUnits = Object.values(p.infantry || {}).reduce((a, b) => a + b, 0);
    if (totalUnits <= 0) {
        return systemNotify("Necesitas reclutar al menos 1 unidad de infantería para enviar una expedición.", "danger");
    }
    if (!Array.isArray(p.clearedDungeons) || p.clearedDungeons.length === 0) {
        return systemNotify("🔒 Aún no has despejado ningún portal. Conquista al menos 1 mazmorra en el Sonar para poder enviar sombras a recolectar botín.", "danger");
    }

    _pendingExpHours = hours;
    let clearedObjs = p.clearedDungeons
        .map(id => (typeof dungeonDB !== 'undefined') ? dungeonDB.find(d => d.id === id) : null)
        .filter(Boolean);

    if (clearedObjs.length === 0) {
        return systemNotify("🔒 No se encontraron portales despejados válidos.", "danger");
    }

        window._expPortalOptions = clearedObjs.map(d => {
        let rMult = EXPEDITION_RANK_MULTS[d.rank] || 1.0;
        return { value: d.id, label: `[Rango ${d.rank} • Botín x${rMult}] ${d.title}` };
    });
    let firstPortal = window._expPortalOptions[0];


    let unitSelectorsHtml = Object.keys(INFANTRY_META).map(k => {
        let meta = INFANTRY_META[k];
        let owned = p.infantry[k] || 0;
        if (owned <= 0) return '';
        return `
        <div style="background:rgba(4,12,28,0.9); border:1px solid rgba(125,211,252,0.35); padding:8px 10px; margin-bottom:6px; text-align:left;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:5px;">
                <span style="font-weight:700; color:#ffffff; font-size:0.86em;">${meta.name}</span>
                <span style="font-family:'Share Tech Mono', monospace; font-size:0.74em; color:#7dd3fc;">En base: ${owned}</span>
            </div>
            <div style="display:flex; gap:4px; align-items:center;">
                <button class="btn btn-blue" style="padding:4px 7px !important; font-size:0.62em !important;" onclick="setExpUnitInput('${k}', 0, ${owned})">NINGUNA</button>
                <button class="btn btn-blue" style="padding:4px 8px !important; font-size:0.72em !important;" onclick="stepExpUnitInput('${k}', -1, ${owned})">-</button>
                <input type="number" id="exp-unit-inp-${k}" class="input-dark" value="${owned}" min="0" max="${owned}" style="margin:0; padding:4px; text-align:center; font-family:'Share Tech Mono', monospace; font-size:0.9em; width:56px; flex:1;" oninput="updateExpeditionPreview()">
                <button class="btn btn-blue" style="padding:4px 8px !important; font-size:0.72em !important;" onclick="stepExpUnitInput('${k}', 1, ${owned})">+</button>
                <button class="btn btn-main" style="padding:4px 7px !important; font-size:0.62em !important;" onclick="setExpUnitInput('${k}', ${owned}, ${owned})">TODAS</button>
            </div>
        </div>`;
    }).join('');

    let modalHtml = `
        <div style="text-align:left; margin-bottom:10px;">
            <div style="font-family:'Share Tech Mono', monospace; font-size:0.72em; color:#bae6fd; margin-bottom:4px;">1. SELECCIONA PORTAL CONQUISTADO (${hours} HORAS):</div>
                    <input type="hidden" id="exp-portal-select" value="${firstPortal.value}">
            <div class="sl-holo-select-trigger" onclick="openExpeditionPortalPicker()">
                <span id="exp-portal-label">${firstPortal.label}</span>
                <span style="color:#7dd3fc;">▾</span>
            </div>

        </div>
        <div style="text-align:left; margin-bottom:6px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <span style="font-family:'Share Tech Mono', monospace; font-size:0.72em; color:#bae6fd;">2. SOMBRAS A DESPLEGAR:</span>
                <div style="display:flex; gap:4px;">
                    <button class="btn btn-blue" style="padding:2px 6px !important; font-size:0.58em !important;" onclick="setAllExpUnits(false)">VACIAR</button>
                    <button class="btn btn-main" style="padding:2px 6px !important; font-size:0.58em !important;" onclick="setAllExpUnits(true)">ENVIAR TODAS</button>
                </div>
            </div>
            <div style="max-height:190px; overflow-y:auto; padding-right:2px;">
                ${unitSelectorsHtml}
            </div>
        </div>
        <div id="exp-loot-preview" style="background:rgba(2,8,20,0.95); border:1px solid #00e5ff; padding:8px 10px; font-family:'Share Tech Mono', monospace; font-size:0.78em; color:#e0f2fe; margin-bottom:12px; line-height:1.4;"></div>
        <div style="display:flex; gap:8px;">
            <button class="btn btn-red" style="flex:1;" onclick="closeArtifactRitualModal()">CANCELAR</button>
            <button class="btn btn-main" style="flex:1.5;" onclick="confirmStartTacticalExpedition()">INICIAR EXTRACCIÓN</button>
        </div>
    `;

    if (typeof createArtifactRitualShell === "function") {
        createArtifactRitualShell("DESPLIEGUE DE LEGIÓN", `[ EXPEDICIÓN DE ${hours} HORAS A PORTAL ]`, modalHtml);
        updateExpeditionPreview();
    }
}

window.setExpUnitInput = function(key, val, maxOwned) {
    let inp = document.getElementById(`exp-unit-inp-${key}`);
    if (inp) {
        inp.value = Math.max(0, Math.min(maxOwned, val));
        updateExpeditionPreview();
    }
};

window.stepExpUnitInput = function(key, delta, maxOwned) {
    let inp = document.getElementById(`exp-unit-inp-${key}`);
    if (inp) {
        let cur = parseInt(inp.value) || 0;
        inp.value = Math.max(0, Math.min(maxOwned, cur + delta));
        updateExpeditionPreview();
    }
};

window.setAllExpUnits = function(sendAll) {
    Object.keys(INFANTRY_META).forEach(k => {
        let owned = p.infantry[k] || 0;
        let inp = document.getElementById(`exp-unit-inp-${k}`);
        if (inp) inp.value = sendAll ? owned : 0;
    });
    updateExpeditionPreview();
};

window.openExpeditionPortalPicker = function() {
    let opts = window._expPortalOptions || [];
    if (opts.length === 0) return;
    let cur = document.getElementById('exp-portal-select')?.value || opts[0].value;
    openSystemPickerModal('PORTAL DE EXPEDICIÓN', '[ ELIGE ZONA CONQUISTADA ]', opts, cur, (val, lbl) => {
        let inp = document.getElementById('exp-portal-select');
        let txt = document.getElementById('exp-portal-label');
        if (inp) inp.value = val;
        if (txt) txt.textContent = lbl;
        if (typeof updateExpeditionPreview === 'function') updateExpeditionPreview();
    });
};


function calculateExpeditionYield(sentUnits, hours, portalRank, ratio = 1.0, earlyPenalty = false) {
    let rMult = EXPEDITION_RANK_MULTS[portalRank] || 1.0;
    let sSoldiers = sentUnits.soldiers || 0;
    let sMages    = sentUnits.mages || 0;
    let sBears    = sentUnits.bears || 0;
    let sOrcs     = sentUnits.orcs || 0;
    let sAnts     = sentUnits.ants || 0;
    let totalSent = sSoldiers + sMages + sBears + sOrcs + sAnts;

    let rawGold = ((hours * 15) + ((sSoldiers * 4 + sBears * 6 + sOrcs * 10 + sAnts * 8 + sMages * 5) * hours)) * rMult * ratio;
    let rawMp   = (sMages * hours * 55) * (1 + (rMult - 1) * 0.35) * ratio;
    let rawDrops = Math.floor((1 + (totalSent / 12) + ((sBears + sAnts) / 8) + (hours / 4)) * (0.7 + rMult * 0.3) * ratio);

    if (earlyPenalty) {
        rawGold *= 0.80;
        rawMp   *= 0.80;
        rawDrops = Math.max(0, Math.floor(rawDrops * 0.80));
    }

    return {
        gold: Math.max(0, Math.floor(rawGold)),
        mp: Math.max(0, Math.floor(rawMp)),
        drops: Math.min(6, Math.max(0, rawDrops)),
        totalSent: totalSent
    };
}

window.updateExpeditionPreview = function() {
    let selEl = document.getElementById('exp-portal-select');
    let prevEl = document.getElementById('exp-loot-preview');
    if (!selEl || !prevEl) return;

    let dung = (typeof dungeonDB !== 'undefined') ? dungeonDB.find(d => d.id === selEl.value) : null;
    let pRank = dung ? dung.rank : 'E';

    let sent = {};
    Object.keys(INFANTRY_META).forEach(k => {
        let inp = document.getElementById(`exp-unit-inp-${k}`);
        let maxOwned = p.infantry[k] || 0;
        sent[k] = inp ? Math.max(0, Math.min(maxOwned, parseInt(inp.value) || 0)) : 0;
    });

    let est = calculateExpeditionYield(sent, _pendingExpHours, pRank, 1.0, false);
    if (est.totalSent <= 0) {
        prevEl.innerHTML = `<span style="color:#ff2a55;">Selecciona al menos 1 sombra de soporte para enviar al portal.</span>`;
    } else {
        prevEl.innerHTML = `ESTIMADO (${est.totalSent} SOMBRAS • RANGO ${pRank}):<br><span style="color:#39ff14;">+${est.gold} G</span> • <span style="color:#00e5ff;">+${est.mp} MP</span> • <span style="color:#c084fc;">~${Math.max(1, est.drops)} Botines</span>`;
    }
};

window.confirmStartTacticalExpedition = function() {
    let selEl = document.getElementById('exp-portal-select');
    let dung = (selEl && typeof dungeonDB !== 'undefined') ? dungeonDB.find(d => d.id === selEl.value) : null;
    if (!dung) return;

    let sent = {};
    let totalSent = 0;
    Object.keys(INFANTRY_META).forEach(k => {
        let inp = document.getElementById(`exp-unit-inp-${k}`);
        let maxOwned = p.infantry[k] || 0;
        let val = inp ? Math.max(0, Math.min(maxOwned, parseInt(inp.value) || 0)) : 0;
        sent[k] = val;
        totalSent += val;
    });

    if (totalSent <= 0) {
        return systemNotify("Debes asignar al menos 1 unidad de sombra para iniciar la expedición.", "danger");
    }

    p.activeExpedition = {
        hours: _pendingExpHours,
        portalId: dung.id,
        portalTitle: dung.title,
        portalRank: dung.rank,
        sentUnits: sent,
        sentTotal: totalSent,
        startedAt: Date.now(),
        endsAt: Date.now() + (_pendingExpHours * 3600000),
        notified: false
    };

    if (typeof closeArtifactRitualModal === "function") closeArtifactRitualModal();

    if (sent.bears > 0 && typeof calculateHunterMaxHP === "function") {
        let newMax = calculateHunterMaxHP();
        if (!p.magmaOverheal && p.hp > newMax) p.hp = newMax;
    }

    saveData();
    if (typeof updateHUD === "function") updateHUD();
    renderShadowSanctuary();
    systemNotify(`🗺️ ${totalSent} sombras enviadas a [${dung.title}] (Rango ${dung.rank}) por ${_pendingExpHours}h. Sus pasivas en base quedan en pausa hasta su regreso.`, "purple");
};

function evaluateInfantryExpeditions() {
    if (!p || !p.activeExpedition || p.activeExpedition.notified) return;
    if (Date.now() >= p.activeExpedition.endsAt) {
        if (p.stats && p.stats.int >= 2.0) {
            claimInfantryExpedition(false);
            systemNotify("[TOQUE DEL GOBERNANTE]: Tu Inteligencia recolectó automáticamente el botín de la Expedición de Infantería.", "gold");
            return;
        }
        p.activeExpedition.notified = true;
        saveData();
        if (typeof sendNativeSystemNotification === "function") {
            sendNativeSystemNotification("Expedición de Sombra Completada", "Tu legión de infantería ha regresado del portal con Oro, Minerales y Maná.");
        }
        systemNotify("¡Tu Legión de Infantería ha terminado de farmear el portal! Reclama el botín en el Santuario.", "gold");
    }
}

window.recallInfantryExpeditionEarly = function() {
    if (!p || !p.activeExpedition) return;
    claimInfantryExpedition(true);
};

function claimInfantryExpedition(isEarlyRecall = false) {
    if (!p || !p.activeExpedition) return;
    let exp = p.activeExpedition;
    let now = Date.now();
    let hrs = exp.hours || 2;
    let totalDurMs = hrs * 3600000;
    let elapsedMs = Math.max(0, now - (exp.startedAt || ( exp.endsAt - totalDurMs )));
    let completionRatio = isEarlyRecall ? Math.min(1, Math.max(0.05, elapsedMs / totalDurMs)) : 1.0;

    let sentUnits = exp.sentUnits || p.infantry || {};
    let pRank = exp.portalRank || 'E';
    let pTitle = exp.portalTitle || 'Portal Conquistado';

    let result = calculateExpeditionYield(sentUnits, hrs, pRank, completionRatio, isEarlyRecall);

    p.gold += result.gold;
    if (result.mp > 0) {
        let maxMP = p.stats ? Math.floor(1000 + ((p.stats.int - 1) * 1000)) : 1000;
        p.mp = Math.min(maxMP, (p.mp || 0) + result.mp);
    }

    if (!isEarlyRecall && hrs >= 8 && p.dungeonKeys) {
        let keyProp = 'rank' + (pRank === 'SSS' ? 'S' : pRank);
        p.dungeonKeys[keyProp] = (p.dungeonKeys[keyProp] || 0) + 1;
    }

    p.activeExpedition = null;

    let highRankDrop = ['A', 'S', 'SSS'].includes(pRank);
    if (typeof rollLootDrop === "function") {
        for (let i = 0; i < result.drops; i++) {
            rollLootDrop(highRankDrop);
        }
    }

    saveData();
    if (typeof updateHUD === "function") updateHUD();
    renderShadowSanctuary();

    if (isEarlyRecall) {
        let pctDone = Math.round(completionRatio * 100);
        systemNotify(`⚡ EXTRACCIÓN DE EMERGENCIA (${pctDone}% del tiempo, -20% penalización por prisa): Tus sombras regresaron de [${pTitle}] con +${result.gold} G${result.mp > 0 ? ', +' + result.mp + ' MP' : ''} y tus pasivas en base han sido restauradas.`, "stamina");
    } else {
        systemNotify(`🎁 Expedición en [${pTitle}] (Rango ${pRank}) completada: +${result.gold} G${result.mp > 0 ? ', +' + result.mp + ' MP' : ''}${hrs >= 8 ? ', +1 Llave de Portal' : ''} y tus sombras han restaurado sus pasivas.`, "gold");
    }
}

function toggleInfantryUnit(typeKey) {
    if (!p.infantryDisabled) p.infantryDisabled = {};
    p.infantryDisabled[typeKey] = !p.infantryDisabled[typeKey];

    if (typeKey === 'bears' && typeof calculateHunterMaxHP === "function") {
        let newMaxHP = calculateHunterMaxHP();
        if (!p.magmaOverheal && p.hp > newMaxHP) {
            p.hp = newMaxHP;
        }
    }

    saveData();
    if (typeof updateHUD === "function") updateHUD();
    renderShadowSanctuary();
}

function recruitInfantry(typeKey, useGold = true) {
    ensureShadowStructure();
    let meta = INFANTRY_META[typeKey];
    if (!meta) return;
    if ((p.infantry[typeKey] || 0) >= meta.max) {
        systemNotify(`Tu batallón de ${meta.name} ya está en su capacidad máxima (${meta.max}).`, "info");
        return;
    }
    let gCost = meta.goldCost || 200;
    if (p.gold < gCost) {
        systemNotify(`Necesitas ${gCost} G para contratar esta unidad.`, "danger");
        return;
    }
    p.gold -= gCost;
    p.infantry[typeKey] = (p.infantry[typeKey] || 0) + 1;
    if (typeof _evalArcInfantryFull === "function") _evalArcInfantryFull();
    saveData();
    if (typeof updateHUD === "function") updateHUD();
    systemNotify(`${meta.icon} +1 ${meta.name} incorporado a tu legión.`, "purple");
}

function toggleEquipCommander(cmdId) {
    ensureShadowStructure();
    let st = p.shadowArmy[cmdId];
    if (!st || !st.unlocked) {
        systemNotify("🔒 Aún no has desbloqueado a este Comandante de Sombra.", "danger");
        return;
    }

    if (cmdId === 'tank' && st.cooldownUntil && Date.now() < st.cooldownUntil) {
        let hrs = Math.ceil((st.cooldownUntil - Date.now()) / 3600000);
        systemNotify(`🧊 Tank está agotado tras protegerte 2 noches. Hibernación restante: ${hrs}h.`, "danger");
        return;
    }

    let idx = p.equippedShadows.indexOf(cmdId);
    if (idx !== -1) {
        p.equippedShadows.splice(idx, 1);
        st.active = false;
        systemNotify(`🌑 [${COMMANDERS_META[cmdId].name}] ha regresado a tu sombra. Ya no consume Maná.`, "info");
    } else {
        let maxSlots = getMaxShadowSlots();
        if (p.equippedShadows.length >= maxSlots) {
            systemNotify(`Límite de ranuras alcanzado (${maxSlots}/${maxSlots}). Guarda una sombra primero.`, "danger");
            return;
        }
        if ((p.mp || 0) < 30) {
            systemNotify("💧 Necesitas al menos 30 MP en tu núcleo para sostener la invocación de un Comandante.", "danger");
            return;
        }
        p.equippedShadows.push(cmdId);
        st.active = true;
        currentShowcaseCmd = cmdId;
        window._pendingThroneEmerge = cmdId;
        systemNotify(`🗣️ ¡SURGE! [${COMMANDERS_META[cmdId].name}] se ha desplegado (-${COMMANDERS_META[cmdId].mpDrain} MP/min).`, "purple");
    }

    saveData();
    if (typeof updateHUD === "function") updateHUD();
    if (typeof renderMiniArenaUnits === "function") renderMiniArenaUnits();
}

function playAriseExtractionAnim(cmdId, isSuccess, chancePct, onDone) {
    let meta = COMMANDERS_META[cmdId];
    if (!meta) {
        if (typeof onDone === "function") onDone();
        return;
    }
    let ov = document.createElement('div');
    ov.style.cssText = 'position:fixed; inset:0; background:radial-gradient(circle, rgba(16,6,36,0.96) 0%, #02040a 92%); z-index:13200; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:24px; text-align:center;';
    ov.innerHTML = `
        <div style="width:190px; height:190px; filter:drop-shadow(0 0 24px ${isSuccess ? '#a855f7' : '#ff2a55'}); animation:ultZoomIn 0.45s ease-out;">
            ${getCommanderSVG(cmdId)}
        </div>
        <div style="font-family:'Share Tech Mono', monospace; color:#c084fc; letter-spacing:3px; font-size:0.9em; margin-top:14px;">EXTRACCIÓN DE SOMBRA (${chancePct}% PROB.)</div>
        <h2 style="color:#ffffff; font-size:1.8em; text-shadow:0 0 18px ${isSuccess ? '#00e5ff' : '#ff2a55'}; margin:6px 0;">¡SURGE! // ${meta.name.toUpperCase()}</h2>
    `;
    document.body.appendChild(ov);
    if (typeof playSystemSound === "function") playSystemSound(isSuccess ? 'monarch_awakening' : 'danger');
    setTimeout(() => {
        ov.remove();
        if (typeof onDone === "function") onDone();
    }, 1500);
}

let _activeAriseSession = null;

function getAriseAttemptChance(attemptIdx) {
    const baseSteps = [45, 70, 95];
    const base = baseSteps[Math.min(2, Math.max(0, attemptIdx))];
    const intVal = (p && p.stats && Number.isFinite(p.stats.int)) ? p.stats.int : 1.0;
    const intBonus = Math.max(0, Math.floor((intVal - 1.0) * 6));
    const buffBonus = (p && p.extractionBuffUntil && Date.now() < p.extractionBuffUntil) ? 15 : 0;
    return Math.min(99, base + intBonus + buffBonus);
}

function renderAriseExtractionModalState(cmdId, feedbackText = '', feedbackTone = 'info', finishedState = null) {
    let ov = document.getElementById('sl-arise-extraction-overlay');
    if (!ov || !_activeAriseSession || _activeAriseSession.cmdId !== cmdId) return;
    let meta = COMMANDERS_META[cmdId];
    if (!meta) return;

    let attemptIdx = _activeAriseSession.attemptIdx;
    let results = _activeAriseSession.results;
    let chancePct = getAriseAttemptChance(attemptIdx);
    let cornerSVG = (typeof getBaroqueCornerSVG === "function") ? getBaroqueCornerSVG() : '';

    let pipsHtml = [0, 1, 2].map(i => {
        let cls = 'sl-arise-pip';
        if (results[i] === 'fail') cls += ' pip-fail';
        else if (results[i] === 'success') cls += ' pip-success';
        else if (i === attemptIdx && !finishedState) cls += ' pip-current';
        return `<span class="${cls}"></span>`;
    }).join('');

    let auraCls = finishedState === 'fail' ? 'aura-fail' : (finishedState === 'success' ? 'aura-success' : '');
    let subBracket = finishedState === 'fail'
        ? '[ EXTRACCIÓN FALLIDA — 3/3 INTENTOS AGOTADOS ]'
        : (finishedState === 'success'
            ? '[ LA SOMBRA HA RESPONDIDO A TU LLAMADO ]'
            : `[ INTENTO ${attemptIdx + 1} DE 3 — PROBABILIDAD: ${chancePct}% ]`);

    let toneColor = feedbackTone === 'fail' ? '#fca5a5' : (feedbackTone === 'success' ? '#7dd3fc' : '#cbd5e1');
    let feedbackHtml = feedbackText
        ? `<div class="sl-arise-feedback" style="color:${toneColor};">${feedbackText}</div>`
        : `<div class="sl-arise-feedback" style="color:#bae6fd;">El maná oscuro rodea los restos de <b>${meta.name}</b>. Pronuncia la orden de extracción.</div>`;

    let actionHtml = finishedState === 'fail'
        ? `<button type="button" class="btn btn-red" style="width:100%; padding:12px;" onclick="closeAriseExtractionModal()">[ CERRAR (ENFRIAMIENTO: 1 HORA) ]</button>`
        : `<button type="button" id="sl-arise-surge-btn" class="btn btn-main sl-arise-surge-btn" onclick="executeAriseAttempt('${cmdId}')">[ ¡SURGE! ]</button>`;

    let remainingHint = !finishedState
        ? `<div class="sl-arise-subhint">INTENTO ${attemptIdx + 1}/3 • 45% → 70% → 95% (+${Math.max(0, Math.floor((((p && p.stats) ? p.stats.int : 1) - 1) * 6))}% INT${(p && p.extractionBuffUntil && Date.now() < p.extractionBuffUntil) ? ' • +15% ORBE' : ''})</div>`
        : '';

    ov.innerHTML = `
        <div class="sl-holo-frame sl-arise-modal ${finishedState === 'fail' ? 'arise-shake' : ''}" style="width:100%; max-width:410px; cursor:default;">
            <div class="sl-holo-rail top"><span class="rail-core"></span></div>
            <div class="sl-holo-glass">
                <div class="sl-holo-inner-box" style="padding:20px 16px; text-align:center;">
                    <span class="sl-baroque-corner tl">${cornerSVG}</span>
                    <span class="sl-baroque-corner tr">${cornerSVG}</span>
                    <span class="sl-baroque-corner bl">${cornerSVG}</span>
                    <span class="sl-baroque-corner br">${cornerSVG}</span>
                    <div class="sl-holo-header-row" style="margin-bottom:8px;">
                        <div class="sl-excl-square"><span class="sl-excl-circle-inner">!</span></div>
                        <div class="sl-title-rect">EXTRACCIÓN DE SOMBRA</div>
                    </div>
                    <div class="sl-holo-subbracket" style="margin-bottom:10px; color:${finishedState === 'fail' ? '#fca5a5' : '#c084fc'};">
                        ${subBracket}
                    </div>
                    <div class="sl-arise-pips">${pipsHtml}</div>
                    <div class="sl-arise-silhouette ${auraCls}">
                        ${getCommanderSVG(cmdId)}
                    </div>
                    <div style="font-family:'Exo 2', sans-serif; font-size:1.15em; font-weight:700; color:#ffffff; letter-spacing:1.4px; margin-bottom:6px; text-shadow:0 0 12px rgba(168,85,247,0.8);">
                        ${meta.name.toUpperCase()}
                    </div>
                    ${feedbackHtml}
                    ${actionHtml}
                    ${remainingHint}
                </div>
            </div>
            <div class="sl-holo-rail bottom"><span class="rail-core"></span></div>
        </div>
    `;
}

window.openAriseExtractionModal = function(cmdId) {
    let old = document.getElementById('sl-arise-extraction-overlay');
    if (old) old.remove();

    let ov = document.createElement('div');
    ov.id = 'sl-arise-extraction-overlay';
    ov.className = 'sl-arise-overlay';
    document.body.appendChild(ov);

    _activeAriseSession = {
        cmdId: cmdId,
        attemptIdx: 0,
        results: ['pending', 'pending', 'pending'],
        busy: false
    };
    renderAriseExtractionModalState(cmdId);
    if (typeof playSystemSound === "function") playSystemSound('info');
};

window.closeAriseExtractionModal = function() {
    let ov = document.getElementById('sl-arise-extraction-overlay');
    if (ov) ov.remove();
    _activeAriseSession = null;
    if (typeof renderShadowSanctuary === "function") renderShadowSanctuary();
};

window.executeAriseAttempt = function(cmdId) {
    if (!_activeAriseSession || _activeAriseSession.cmdId !== cmdId || _activeAriseSession.busy) return;
    ensureShadowStructure();
    let st = p.shadowArmy[cmdId];
    let meta = COMMANDERS_META[cmdId];
    if (!st || !meta) {
        closeAriseExtractionModal();
        return;
    }

    _activeAriseSession.busy = true;
    let btn = document.getElementById('sl-arise-surge-btn');
    if (btn) {
        btn.disabled = true;
        btn.textContent = '[ INVOCANDO... ]';
    }

    let attemptIdx = _activeAriseSession.attemptIdx;
    let chancePct = getAriseAttemptChance(attemptIdx);
    let isSuccess = (Math.random() * 100) < chancePct;

    if (typeof playSystemSound === "function") playSystemSound(isSuccess ? 'monarch_awakening' : 'danger');
    if (navigator.vibrate) { try { navigator.vibrate(isSuccess ? [40, 50, 120] : [80, 40, 80]); } catch (e) {} }

    setTimeout(() => {
        if (!_activeAriseSession || _activeAriseSession.cmdId !== cmdId) return;
        let now = Date.now();
        if (isSuccess) {
            _activeAriseSession.results[attemptIdx] = 'success';
            if (cmdId === 'igris') p.igrisExtractedCanon = true;
            st.unlocked = true;
            st.ariseCooldownUntil = null;
            saveData();
            if (typeof updateHUD === "function") updateHUD();

            let ov = document.getElementById('sl-arise-extraction-overlay');
            if (ov) ov.remove();
            _activeAriseSession = null;

            playAriseExtractionAnim(cmdId, true, chancePct, () => {
                openShadowBestowNameModal(cmdId);
            });
            return;
        }

        _activeAriseSession.results[attemptIdx] = 'fail';
        if (attemptIdx < 2) {
            _activeAriseSession.attemptIdx = attemptIdx + 1;
            _activeAriseSession.busy = false;
            const nextChance = getAriseAttemptChance(_activeAriseSession.attemptIdx);
            const msg = attemptIdx === 0
                ? `La sombra de <b>${meta.name}</b> ha resistido el llamado (${chancePct}% prob.). Te quedan <b>2 intentos</b> (${nextChance}% en el siguiente).`
                : `La voluntad de <b>${meta.name}</b> flaquea (${chancePct}% prob.). <b>¡Último intento!</b> (${nextChance}% de éxito).`;
            renderAriseExtractionModalState(cmdId, msg, 'fail');
        } else {
            _activeAriseSession.busy = false;
            st.ariseCooldownUntil = now + (1 * 3600000);
            if (typeof _evalArcAriseFail === "function") _evalArcAriseFail();
            saveData();
            if (typeof updateHUD === "function") updateHUD();
            if (typeof renderShadowSanctuary === "function") renderShadowSanctuary();

            systemNotify(`💀 Los 3 intentos de extracción fallaron. El alma de [${meta.name}] regresó al vacío (enfriamiento: 1 Hora).`, "danger");
            renderAriseExtractionModalState(
                cmdId,
                `Las 3 invocaciones fallaron. El alma de <b>${meta.name}</b> se disipó en el vacío y reposará durante <b>1 Hora</b>.`,
                'fail',
                'fail'
            );
        }
    }, 520);
};

function unlockCommanderWithCrystals(cmdId) {
    ensureShadowStructure();
    let st = p.shadowArmy[cmdId];
    let meta = COMMANDERS_META[cmdId];
    if (!st || !meta) return;
    if (st.unlocked) {
        systemNotify(`${meta.name} ya forma parte de tu ejército.`, "info");
        return;
    }
    let rule = COMMANDER_REVEAL_RULES[cmdId];
    if (rule && !rule.canExtract()) {
        systemNotify(`Requisito canon bloqueado para ${meta.name}: ${meta.reqText}.`, "danger");
        return;
    }
    let now = Date.now();
    if (st.ariseCooldownUntil && now < st.ariseCooldownUntil) {
        let minsLeft = Math.ceil((st.ariseCooldownUntil - now) / 60000);
        systemNotify(`⏳ El alma de ${meta.name} sigue oculta en el vacío. Espera ${minsLeft} min.`, "danger");
        return;
    }
    if (_activeAriseSession && _activeAriseSession.cmdId === cmdId) {
        return;
    }
    if ((p.crystals || 0) < 4) {
        systemNotify("Necesitas 4 Cristales de Maná (CM) para iniciar la extracción real.", "danger");
        return;
    }
    p.crystals -= 4;
    saveData();
    if (typeof updateHUD === "function") updateHUD();

    openAriseExtractionModal(cmdId);
}

function openShadowBestowNameModal(cmdId) {
    let meta = COMMANDERS_META[cmdId];
    if (!meta) return;
    let st = p.shadowArmy[cmdId] || { level: 1 };

    let ov = document.createElement('div');
    ov.id = 'sl-bestow-name-overlay';
    ov.style.cssText = 'position:fixed; inset:0; background:rgba(2,6,16,0.92); backdrop-filter:blur(10px); z-index:13500; display:flex; justify-content:center; align-items:center; padding:20px;';
    ov.innerHTML = `
        <div class="sl-holo-frame" style="width:100%; max-width:400px;">
            <div class="sl-holo-rail top">
                <span class="rail-cap left"></span><span class="rail-core"></span><span class="rail-cap right"></span>
            </div>
            <div class="sl-holo-glass">
                <div class="sl-holo-inner-box" style="text-align:center; padding:22px 16px;">
                    <div class="sl-holo-header-row" style="margin-bottom:14px;">
                                         <div class="sl-excl-square"><span class="sl-excl-circle-inner">!</span></div>

                        <div class="sl-title-rect">NOTIFICACIÓN</div>
                    </div>
                    <div id="bestow-step-1">
                        <div style="color:#e0f2fe; font-size:0.95em; margin-bottom:6px;">[Habilidad: <b style="color:#00e5ff;">Extracción de Sombra</b> realizada con éxito.]</div>
                        <div style="color:#bae6fd; font-size:0.88em; margin-bottom:10px;">Nv.${st.level || 1} • ${meta.title}<br>Puedes asignarle un nombre a tu sombra.</div>
                        <input type="text" id="bestow-name-input" class="sl-name-bestow-input" value="" placeholder="[ Escribe su nombre... ]" maxlength="36" autocomplete="off">
                        <button class="btn btn-main" style="width:78%; padding:10px;" onclick="confirmShadowBestowName('${cmdId}')">CONFIRMAR NOMBRE</button>
                    </div>
                    <div id="bestow-step-2" style="display:none; padding:12px 0;">
                        <div style="font-family:'Exo 2', sans-serif; font-size:1.25em; font-weight:700; color:#ffffff; text-shadow:0 0 12px #00e5ff; margin-bottom:6px;" id="bestow-final-tag"></div>
                        <div style="color:#bae6fd; font-size:0.92em;">${meta.title}</div>
                    </div>
                </div>
            </div>
            <div class="sl-holo-rail bottom">
                <span class="rail-cap left"></span><span class="rail-core"></span><span class="rail-cap right"></span>
            </div>
        </div>
    `;
    document.body.appendChild(ov);
    let inp = document.getElementById('bestow-name-input');
    if (inp) setTimeout(() => inp.focus(), 120);
}

window.confirmShadowBestowName = function(cmdId) {
    let inp = document.getElementById('bestow-name-input');
    let rawVal = inp ? inp.value.trim() : '';
    if (!rawVal) {
        systemNotify("Escribe el nombre que deseas otorgarle a tu sombra.", "info");
        if (inp) inp.focus();
        return;
    }
    let st = p.shadowArmy[cmdId];
    if (st) st.customName = rawVal;
    COMMANDERS_META[cmdId].name = rawVal;

    let s1 = document.getElementById('bestow-step-1');
    let s2 = document.getElementById('bestow-step-2');
    let tag = document.getElementById('bestow-final-tag');
    if (tag) tag.innerText = `[${rawVal} Nv.${st ? (st.level || 1) : 1}]`;
    if (s1) s1.style.display = 'none';
    if (s2) s2.style.display = 'block';

    if (typeof playSystemSound === "function") playSystemSound('monarch_awakening');
    if (navigator.vibrate) navigator.vibrate([40, 60, 140]);
    saveData();
    if (typeof updateHUD === "function") updateHUD();

    setTimeout(() => {
        let ov = document.getElementById('sl-bestow-name-overlay');
        if (ov) ov.remove();
        systemNotify(`«Ese es tu nombre»: [${rawVal}] se ha unido a tu Panteón de Sombras.`, "purple");
    }, 1700);
};

function upgradeCommander(cmdId) {
    if (cmdId === 'igris') return feedIgris();
    if ((p.crystals || 0) < 2) {
        systemNotify("Requiere 2 Cristales de Maná (CM).", "danger");
        return;
    }
    p.crystals -= 2;
    p.shadowArmy[cmdId].level = (p.shadowArmy[cmdId].level || 1) + 1;
    saveData();
    if (typeof updateHUD === "function") updateHUD();
    systemNotify(`⬆️ [${COMMANDERS_META[cmdId].name}] ascendió a Nivel ${p.shadowArmy[cmdId].level}. Sus habilidades han aumentado de poder.`, "purple");
}

function castCommanderActive(cmdId) {
    ensureShadowStructure();
    let meta = COMMANDERS_META[cmdId];
    let st = p.shadowArmy[cmdId];
    if (!meta || !st || !st.unlocked) return;

    if (!p.equippedShadows.includes(cmdId)) {
        systemNotify(`Debes desplegar a ${meta.name} en una ranura activa antes de usar su habilidad.`, "danger");
        return;
    }

    let cost = getEffectiveActiveCost(cmdId);
    let currentDayStr = (typeof getBiologicalDayStr === "function") ? getBiologicalDayStr() : new Date().toDateString();
    let lvl = st.level || 1;
    let bonus = lvl - 1;

    if ((p.mp || 0) < cost) {
        systemNotify(`💧 Maná insuficiente en el núcleo (${Math.floor(p.mp || 0)}/${cost} MP).`, "danger");
        return;
    }

    p.sovereignCritDiscount = false;

    if (window.SLFX && typeof window.SLFX.impactPulse === 'function') {
        let throneEl = document.getElementById('throne-cmd-stage');
        let cardEl = document.querySelector(`.sl-cmd-portrait-card[data-cmd-card="${cmdId}"]`);
        let pulseTarget = (throneEl && throneEl.getBoundingClientRect().width > 0) ? throneEl : cardEl;
        if (pulseTarget) window.SLFX.impactPulse(pulseTarget, 'purple');
    }

    consumeMPFast(cost, () => {
        playCommanderUltCinematic(cmdId, () => {
            if (cmdId === 'igris') {
                let reducedTitle = null;
                let reducedMins = 0;
                if (p.activeMissions && typeof getTodayMissions === 'function') {
                    let todayList = getTodayMissions();
                    let fixedId = Object.keys(p.activeMissions).find(mid => {
                        let mObj = todayList.find(x => x.id === mid);
                        return mObj && (typeof isTelemetryMission !== 'function' || !isTelemetryMission(mObj));
                    });
                    if (fixedId) {
                        let mObj = todayList.find(x => x.id === fixedId);
                        let reqM = (typeof getEffectiveMissionRequiredMins === 'function') ? getEffectiveMissionRequiredMins(mObj) : (mObj.mins || 15);
                        reducedMins = Math.max(1, Math.round(reqM * 0.25));
                        p.activeMissions[fixedId] -= (reducedMins * 60000);
                        reducedTitle = mObj.title;
                        if (typeof updateActiveMissionTimersInPlace === 'function') updateActiveMissionTimersInPlace();
                        if (typeof renderRoutine === 'function') renderRoutine();
                    }
                }
                p.igrisAssaultUntil = Date.now() + (60 * 60000);
                let cutMsg = reducedTitle
                    ? `Tiempo de [${reducedTitle}] reducido -25% (-${reducedMins}m) y `
                    : '';
                systemNotify(`⚔️ ¡TAJO DEL CABALLERO (Niv.${lvl})! ${cutMsg}Asalto activo por 60 min (+50% EXP al sellar tu próxima misión o Focus sin salirte de la app).`, "purple");
               } else if (cmdId === 'tank') {
                let shieldAdd = 80 + (bonus * 15);
                let spAdd = Math.min(100, 30 + (bonus * 4));
                let shRes = (typeof grantHunterShield === 'function') ? grantHunterShield(shieldAdd) : { overflow: 0, msg: '' };
                p.tankCurfewDelayDay = currentDayStr;
                if (typeof animateSPChange === "function") animateSPChange(spAdd);
                else p.sp = Math.min(100, p.sp + spAdd);
                let extraTxt = shRes.overflow > 0 ? shRes.msg : `+${shieldAdd} Escudo Ártico.`;
                systemNotify(`¡ESTAMPIDA DEL CERO ABSOLUTO (Niv.${lvl})! ${extraTxt} -${spAdd} Fatiga y desgaste nocturno retrasado +45m hoy.`, "info");
            } else if (cmdId === 'iron') {
                let immMins = 20 + (bonus * 4);
                let spAdd = Math.min(100, 35 + (bonus * 4));
                p.ironImmunityUntil = Date.now() + (immMins * 60000);
                if (typeof animateSPChange === "function") animateSPChange(spAdd);
                else p.sp = Math.min(100, p.sp + spAdd);
                systemNotify(`🛡️ ¡GRITO DE PROVOCACIÓN (Niv.${lvl})! -${spAdd} Fatiga, Inmunidad total al daño por ${immMins} min y Micro-Misión Relámpago de 3 min con TRIPLE Oro.`, "gold");
                if (typeof checkFissureSpawn === "function") checkFissureSpawn(true);
            } else if (cmdId === 'tusk') {
                if (typeof activeDungeon !== 'undefined' && activeDungeon) {
                    systemNotify("🔥 ¡HIMNO DEL DRAGÓN DE FUEGO! Tusk incineró toda la fase de la mazmorra.", "gold");
                    if (typeof advancePhase === "function") advancePhase();
                } else {
                    let mList = typeof getTodayMissions === 'function' ? getTodayMissions() : [];
                    let pendingSubs = mList.filter(x => x.type === 'sub' && !p.completedToday.includes(x.id));
                    if (pendingSubs.length > 0 && p.tuskHalfSubDay !== currentDayStr) {
                        p.tuskHalfSubDay = currentDayStr;
                        systemNotify(`🔥 ¡HIMNO DEL DRAGÓN DE FUEGO (Niv.${lvl})! Tiempo requerido reducido a la mitad (50%) en tus ${pendingSubs.length} misiones domésticas/secundarias de hoy manteniendo 100% EXP y Oro.`, "gold");
                    } else {
                        let fbXp = 150 + (bonus * 30);
                        let fbGold = 65 + (bonus * 15);
                        if (typeof grantPlayerXP === "function") grantPlayerXP(fbXp);
                        else p.xp += fbXp;
                        p.gold += fbGold;
                        systemNotify(`🔥 ¡HIMNO DEL DRAGÓN DE FUEGO (Niv.${lvl})! Misiones secundarias ya listas: Tusk condensó +${fbXp} XP y +${fbGold} G.`, "gold");
                    }
                    if (typeof renderRoutine === "function") renderRoutine();
                }
            } else if (cmdId === 'beru') {
                let hHeal = 60 + (bonus * 10);
                p.beruSpeedUntil = Date.now() + (60 * 60000);
                let maxHP = (typeof calculateHunterMaxHP === "function") ? calculateHunterMaxHP() : 100;
                p.hp = Math.min(maxHP, p.hp + hHeal);
                p.sp = 100;
                if (Array.isArray(p.bosses)) {
                    p.bosses.forEach(b => {
                        if (b.start && !b.isQuickTask && b.phaseEndsAt) {
                            let stIdx = (b.pomoStep || 0) % 4;
                            if (stIdx === 1 || stIdx === 3) b.phaseEndsAt += (5 * 60000);
                        }
                    });
                    if (typeof renderBosses === "function") renderBosses();
                }
                systemNotify(`🐜 ¡VELOCIDAD DEL REY — ¡MI REY! (Niv.${lvl})! +${hHeal} HP, FATIGA en 0, +50% EXP y +50% Oro por 60m y +5m en tu receso Pomodoro actual.`, "purple");
            }
            saveData();
            if (typeof updateHUD === "function") updateHUD();
        });
    });
}

/* ==========================================================================
   8. EL MILAGRO DE 1 SOLO USO DE MIN BYUNG-GYU Y TÍTULOS DE PERFIL
   ========================================================================== */
function triggerMinByungGyuMiracle(fromDungeon = false, confirmed = false) {
    ensureShadowStructure();
    if (!p.shadowArmy.min.unlocked) {
        systemNotify("El alma de Min Byung-Gyu está sellada. Desbloquea la Mazmorra Rango S: Isla de Jeju.", "danger");
        return;
    }
    if (p.shadowArmy.min.usedForever) {
        systemNotify("El alma de Min Byung-Gyu ya descansa en paz eterna.", "info");
        return;
    }

    if (!fromDungeon && !confirmed && typeof createArtifactRitualShell === 'function') {
        let html = `
            <div style="width:92px; height:92px; margin:0 auto 8px auto; filter:drop-shadow(0 0 12px #6ee7b7);">${getCommanderSVG('min', 'idle')}</div>
            <div style="color:#e0f2fe; font-size:0.88em; line-height:1.5; margin-bottom:14px;">
                Solo puedes invocar a <b>Min Byung-Gyu</b> una única vez en toda tu historia.<br><br>
                Restaurará el <b>100% de HP/SP/MP</b>, fijará tu Escudo en <b>800/800</b>, otorgará <b>+0.50 STR/INT</b> y su alma será liberada para siempre.
            </div>
            <div style="display:flex; gap:8px;">
                <button class="btn btn-blue" style="flex:1;" onclick="closeArtifactRitualModal()">CONSERVAR</button>
                <button class="btn btn-main" style="flex:1.4;" onclick="closeArtifactRitualModal(); triggerMinByungGyuMiracle(false, true)">INVOCAR MILAGRO</button>
            </div>
        `;
        createArtifactRitualShell("ÚLTIMA INVOCACIÓN", "[ SANADOR RANGO S // MIN BYUNG-GYU ]", html);
        return;
    }

    let rescueBox = document.getElementById('raid-min-rescue');
    if (rescueBox) rescueBox.style.display = 'none';

        let grimoireOverlay = document.getElementById('min-grimoire-overlay');
    if (grimoireOverlay) grimoireOverlay.style.display = 'flex';

    if (typeof playSystemSound === "function") playSystemSound('monarch_awakening');
    if (navigator.vibrate) navigator.vibrate([90, 70, 220, 70, 340]);

    setTimeout(() => {
        if (grimoireOverlay) {
            grimoireOverlay.style.transition = 'opacity 0.55s ease';
            grimoireOverlay.style.opacity = '0';
            setTimeout(() => {
                grimoireOverlay.style.display = 'none';
                grimoireOverlay.style.opacity = '1';
                grimoireOverlay.style.transition = '';
            }, 560);
        }

        p.shadowArmy.min.usedForever = true;
        p.penaltyActive = false;
        p.deathSource = null;
        p.abyssCurseUntil = null;
        p.sleepDebt = false;
        document.body.classList.remove('penalty-active');

        let dmgOverlay = document.getElementById('damage-overlay');
        if (dmgOverlay) dmgOverlay.style.display = 'none';

        p.stats.int = +(p.stats.int + 0.50).toFixed(2);
        p.stats.str = +(p.stats.str + 0.50).toFixed(2);

        let maxHP = (typeof calculateHunterMaxHP === "function") ? calculateHunterMaxHP() : 100;
        let maxMP = Math.floor(1000 + ((p.stats.int - 1) * 1000));

        p.hp = maxHP;
        p.sp = 100;
        p.mp = maxMP;
        p.magmaOverheal = false;
        if (typeof grantHunterShield === 'function') grantHunterShield(800);
        else p.arcticShield = 800;

        if (typeof gainHunterSkillXP === "function") {
            gainHunterSkillXP('longevity', 50);
        }

                if (!p.titles.some(t => t.id === 'title_min_byung_gyu')) {
            p.titles.push({
                id: 'title_min_byung_gyu',
                name: 'Misericordia del Monarca',
                isAchievementOnly: true,
                desc: 'Extrajiste el alma de un sanador Rango S en la Isla de Jeju para obrar un milagro de resurrección y renunciaste a su poder para concederle la paz eterna. (Bono eterno: +5% recarga de MP y +0.50 STR/INT).'
            });
        }

        if (fromDungeon && typeof activeDungeon !== 'undefined' && activeDungeon) {
            let clashBox = document.getElementById('raid-boss-clash');
            if (clashBox) clashBox.style.display = 'none';
            if (typeof syncRaidVitalsUI === "function") syncRaidVitalsUI();
            if (typeof advancePhase === "function") advancePhase();
        }

        saveData();
        if (typeof updateHUD === "function") updateHUD();
        if (typeof renderRoutine === "function") renderRoutine();
        if (typeof renderShadowSanctuary === "function") renderShadowSanctuary();
        systemNotify("¡MILAGRO CONSUMADO! Vitalidad al 100%, Escudo al máximo (800/800), +0.50 STR/INT y el alma de Min Byung-Gyu descansa en paz.", "success");
    }, 3100);
}


function renderTitles() {
    const cont = document.getElementById('titles-container');
    if (!cont) return;
    ensureShadowStructure();

    if (!p.chorros4Unlocked) {
        p.fallenSoulsPendingNextLvl = false;
        if (Array.isArray(p.titles)) {
            p.titles = p.titles.filter(t => t.id !== 'title_fallen_souls');
        }
    }

        if (!p.titles || p.titles.length === 0) {
        _setGuardedHtml(cont, `<p style="color:var(--text-muted); font-size:0.9em;">Aún no has desbloqueado reliquias de título en tu expediente.</p>`);
        return;
    }

        const TITLE_GREEN_EFFECTS = {
        "t_weakest":          { label: "Punto de Partida:",       buff: "VOLUNTAD DEL RECEPTÁCULO ACTIVA" },
        "t_cartenon_survivor":{ label: "Templo de Cartenon:",     buff: "RESISTENCIA AL SISTEMA ACTIVADA" },
        "t_wolf_slayer":      { label: "Bestias y Enfoque:",      buff: "EFICIENCIA FOCUS +40% // EXP +5%" },
        "t_kasaka_bane":      { label: "Inmunidad de Pantano:",   buff: "TEMPLE CONTRA TOXINAS ACTIVO" },
        "t_silent_hunter":    { label: "Instinto de Asesino:",    buff: "REFLEJOS DE COMBATE AFILADOS" },
        "t_job_breaker":      { label: "Dominio de Ruta:",        buff: "COSTO DE FATIGA VIAL -20%" },
        "t_adversity":        { label: "Supervivencia Crítica:",  buff: "MITIGACIÓN DE RESACA +20%" },
        "t_red_gate":         { label: "Templo Glacial:",         buff: "ADAPTACIÓN A PORTALES ROJOS" },
        "t_s_rank_tenth":     { label: "Maná Inconmensurable:",   buff: "RANGO S CERTIFICADO" },
        "t_high_orc_bane":    { label: "Dominio Arcano:",         buff: "RESONANCIA DE ALTOS ORCOS" },
        "t_demon_hunter":     { label: "Sangre del Monarca:",     buff: "REGENERACIÓN MATUTINA +5 HP" },
        "t_jeju_savior":      { label: "Autoridad de Extracción:",buff: "PROBABILIDAD ¡SURGE! +10%" },
        "t_architect_slayer": { label: "Corazón Negro:",          buff: "NÚCLEO DE MANÁ EXPANDIDO" },
        "t_national_level":   { label: "Rango Nacional:",         buff: "AUTORIDAD SOBERANA ACTIVA" },
        "t_true_monarch":     { label: "Trono de Sombras:",       buff: "PODER ABSOLUTO DESBLOQUEADO" },
        "title_min_byung_gyu":{ label: "Bendición Eterna:",       buff: "RECARGA MP +5% // FUE & INT +0.50" },
        "title_legion":       { label: "Comandante Supremo:",     buff: "MORAL DE INFANTERÍA +25%" },
        "title_fallen_souls": { label: "Salmos 121:8:",           buff: "ESCUDO DE GRACIA +80 HP" }
    };

    const achIds = (typeof ACHIEVEMENT_ONLY_TITLE_IDS !== 'undefined')
        ? ACHIEVEMENT_ONLY_TITLE_IDS
        : ['title_min_byung_gyu', 'title_fallen_souls', 'title_legion'];

    let html = '';
        p.titles.forEach(t => {
        if (t && t.id === 'title_min_byung_gyu') t.name = 'Misericordia del Monarca';
        let cleanTitle = (t.name || "").replace(/^[^\wÁÉÍÓÚÑáéíóúñ¡!«"']+\s*/, '');

        let isAch = !!(t.isAchievementOnly || achIds.includes(t.id));
        let prefixTag = isAch ? 'Logro' : 'Título';
        let fx = TITLE_GREEN_EFFECTS[t.id] || { label: "Efecto Pasivo:", buff: "BONIFICACIÓN PERMANENTE ACTIVA" };
        html += `
        <div class="sl-title-anime-window">
            <div class="sl-title-bracket-box">[${prefixTag}: ${cleanTitle}]</div>
            <div class="sl-title-lore-line">${t.desc}</div>
            <div class="sl-title-green-buff">${fx.label} <b>${fx.buff}</b></div>
        </div>`;
    });
    _setGuardedHtml(cont, html);
}



function triggerDeathFromCombat(reason) {
    if (typeof triggerDeath === "function") {
        triggerDeath(reason, 'dungeon');
    }
}
