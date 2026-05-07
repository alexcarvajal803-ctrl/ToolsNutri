lucide.createIcons();

function reiniciarAnimaciones(container) {
    const animatedElements = container.querySelectorAll('.animate-fade-in');
    animatedElements.forEach(el => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = null;
    });
}

const NutriDatabase = {
    oncologico: {
        estados: [
            { key: 'normopeso', label: 'Normopeso', min: 25, max: 30, comment: 'Usar peso real.' },
            { key: 'obesos', label: 'Obesos y Sobrepeso', min: 25, max: 30, comment: 'Usar peso ideal máximo.' },
            { key: 'desnutrido', label: 'Desnutrido', min: 30, max: 40, comment: 'Valor meta, cuidar siempre un incremento progresivo del aporte para evitar un síndrome de realimentación.' },
            { key: 'critico3050', label: 'Paciente Critico IMC 30-50', min: 11, max: 14, comment: 'Usando peso real.' },
            { key: 'critico50', label: 'Paciente Critico IMC >50', min: 22, max: 25, comment: 'Usando peso ideal.' }
        ]
    },
    quemados: {
        factorActividad: [
            { val: 1.1, label: 'Encamado (1.1)' },
            { val: 1.2, label: 'En reposo (1.2)' },
            { val: 1.3, label: 'Deambula libremente (1.3)' }
        ],
        factorLesion: [
            { val: 1.0, label: 'Paciente no complicado (1.0)' },
            { val: 1.1, label: 'Estado post-operatorio (1.1)' },
            { val: 1.2, label: 'Fracturas (1.2)' },
            { val: 1.3, label: 'Tumor maligno (1.3)' },
            { val: 1.3, label: 'Sepsis (1.3)' },
            { val: 1.4, label: 'Peritonitis (1.4)' },
            { val: 1.5, label: 'Politraumatismo (1.5)' },
            { val: 1.6, label: 'Politraumatismo + sepsis (1.6)' },
            { val: 1.7, label: 'Quemaduras 30 - 50% (1.7)' },
            { val: 1.8, label: 'Quemaduras 50 - 70% (1.8)' },
            { val: 2.0, label: 'Quemaduras 70 - 90% (2.0)' },
            { val: 2.0, label: 'Abdomen abierto (2.0)' }
        ]
    },
    harris: {
        factorEstres: [
            { val: 1.0, label: 'Paciente no complicado (1.0)' },
            { val: 1.1, label: 'Estado post-operatorio (1.1)' },
            { val: 1.2, label: 'Fracturas (1.2)' },
            { val: 1.3, label: 'Sepsis (1.3)' },
            { val: 1.4, label: 'Peritonitis (1.4)' },
            { val: 1.5, label: 'Politraumatismo (1.5)' },
            { val: 1.6, label: 'Politraumatismo + sepsis (1.6)' },
            { val: 1.7, label: 'Quemaduras 30 - 50% (1.7)' },
            { val: 1.8, label: 'Quemaduras 50 - 70% (1.8)' },
            { val: 2.0, label: 'Quemaduras 70 - 90% (2.0)' }
        ],
        factorActividad: [
            { val: 1.0, label: 'Paralizado (1.0)' },
            { val: 1.2, label: 'Reposo absoluto / sedentario (1.2)' },
            { val: 1.3, label: 'Reposo relativo (1.3)' }
        ]
    },
    embarazadas: {
        incrementoPeso: {
            'bajo': { min: 400, mid: 500, max: 600, totalMax: 15 },
            'normal': { min: 330, mid: 380, max: 430, totalMax: 13 },
            'sobrepeso': { min: 230, mid: 280, max: 330, totalMax: 10 },
            'obesidad': { min: 200, mid: 215, max: 230, totalMax: 7 }
        }
    }
};

function poblarMenusDesdeDB() {
    const menuOnco = document.getElementById('select-estado-menu');
    if (menuOnco) {
        menuOnco.innerHTML = '';
        NutriDatabase.oncologico.estados.forEach((item, idx) => {
            const borderClass = idx < NutriDatabase.oncologico.estados.length - 1 ? ' border-b border-white/5' : '';
            menuOnco.innerHTML += '<li onclick="selectOption(\'' + item.key + '\', \'' + item.label + '\')" class="px-5 py-4 text-white font-bold cursor-pointer hover:bg-[#f59e0b] hover:text-neutral-950 transition-colors' + borderClass + '">' + item.label + '<span class="block text-[10px] font-normal text-neutral-400 mt-0.5">' + item.min + ' - ' + item.max + ' kcal/kg/dia</span></li>';
        });
    }

    const menuFA = document.getElementById('menu-fa');
    if (menuFA) {
        menuFA.innerHTML = '';
        NutriDatabase.quemados.factorActividad.forEach(item => {
            menuFA.innerHTML += '<li onclick="selectFactor(\'fa\', ' + item.val + ', \'' + item.label + '\')" class="px-4 py-3 text-white text-sm font-bold cursor-pointer hover:bg-[#f59e0b] hover:text-neutral-950 transition-colors border-b border-white/5">' + item.label + '</li>';
        });
    }

    const menuFL = document.getElementById('menu-fl');
    if (menuFL) {
        menuFL.innerHTML = '';
        NutriDatabase.quemados.factorLesion.forEach(item => {
            menuFL.innerHTML += '<li onclick="selectFactor(\'fl\', ' + item.val + ', \'' + item.label + '\')" class="px-4 py-3 text-white text-sm font-bold cursor-pointer hover:bg-[#f59e0b] hover:text-neutral-950 transition-colors border-b border-white/5">' + item.label + '</li>';
        });
    }
}
function poblarMenusHarris() {
    const menuFE = document.getElementById('menu-harris-fe');
    if (menuFE) {
        menuFE.innerHTML = '';
        NutriDatabase.harris.factorEstres.forEach(item => {
            menuFE.innerHTML += '<li onclick="selectHarrisFactor(\'fe\', ' + item.val + ', \'' + item.label + '\')" class="px-4 py-3 text-white text-sm font-bold cursor-pointer hover:bg-[#f59e0b] hover:text-neutral-950 transition-colors border-b border-white/5">' + item.label + '</li>';
        });
    }
    const menuAF = document.getElementById('menu-harris-af');
    if (menuAF) {
        menuAF.innerHTML = '';
        NutriDatabase.harris.factorActividad.forEach(item => {
            menuAF.innerHTML += '<li onclick="selectHarrisFactor(\'af\', ' + item.val + ', \'' + item.label + '\')" class="px-4 py-3 text-white text-sm font-bold cursor-pointer hover:bg-[#f59e0b] hover:text-neutral-950 transition-colors border-b border-white/5">' + item.label + '</li>';
        });
    }
}
window.onload = function() { poblarMenusDesdeDB(); poblarMenusHarris(); };

let currentGenderOnco = 'hombre';
let currentGenderQuemados = 'hombre';
let currentGenderPed = 'hombre';
let currentGenderMifflin = 'hombre';
let currentGenderHarris = 'hombre';
let currentFormulaQuemados = 'hb';
let currentFormulaVentilacion = 'ps2004';
let currentPediatricoIndicator = '';
let currentPNAC_CC = null;
let currentPNAC_Tomas = null;
let currentPNAC_Lactancia = null;
let selectedKcalValue = null;
let selectedKcalBtn = null;
let selectedFAValue = null;
let selectedFLValue = null;
let selectedEstadoInc = null;
let selectedIncValue = null;
let selectedIncBtn = null;
let selectedHarrisFE = null;
let selectedHarrisAF = null;
let selectedIMCAge = 'adulto';
let selectedPPTiempo = null;
let currentGenderTallaEst = 'hombre';

function navigateTo(viewId) {
    const views = ['view-index', 'view-dashboard', 'view-oncologico', 'view-quemados', 'view-ventilacion', 'view-mifflin', 'view-harris', 'view-compcorp', 'view-imc', 'view-pediatrico', 'view-pnac', 'view-construccion', 'view-embarazadas', 'view-embarazadas-inc', 'view-peso-ajustado', 'view-perdida-peso', 'view-talla-est'];
    views.forEach(v => {
        const el = document.getElementById(v);
        if(el) el.classList.add('hidden-view');
    });
    const target = document.getElementById('view-' + viewId);
    if(target) {
        target.classList.remove('hidden-view');
        reiniciarAnimaciones(target);
    }
}

function switchTab(tabId) {
    const categorias = ['clinica', 'antropometrico', 'pediatrico', 'embarazadas'];
    categorias.forEach(cat => {
        const tabElement = document.getElementById('tab-' + cat);
        const gridElement = document.getElementById('grid-' + cat);
        if (cat === tabId) {
            if (tabElement) { tabElement.classList.add('text-[#f59e0b]'); tabElement.classList.remove('text-neutral-400'); }
            if (gridElement) { gridElement.classList.remove('hidden'); gridElement.classList.add('grid'); reiniciarAnimaciones(gridElement); }
        } else {
            if (tabElement) { tabElement.classList.remove('text-[#f59e0b]'); tabElement.classList.add('text-neutral-400'); }
            if (gridElement) { gridElement.classList.add('hidden'); gridElement.classList.remove('grid'); }
        }
    });
}

function switchFormTab(tabName, module) {
    const btnDatos = document.getElementById('tab-form-datos-' + module);
    const btnResultados = document.getElementById('tab-form-resultados-' + module);
    const contentDatos = document.getElementById('content-datos-' + module);
    const contentResultados = document.getElementById('content-resultados-' + module);
    let activeBgClass = "bg-[#f59e0b]";
    if(module === 'vent') activeBgClass = "bg-cyan-400";
    if(module === 'emb' || module === 'emb-inc') activeBgClass = "bg-rose-400";
    if (tabName === 'datos') {
        btnDatos.className = 'flex-1 ' + activeBgClass + ' text-neutral-950 rounded-full py-3.5 font-extrabold text-sm tracking-widest transition-all shadow-md';
        btnResultados.className = "flex-1 text-neutral-500 hover:text-white rounded-full py-3.5 font-bold text-sm tracking-widest transition-all";
        contentDatos.classList.remove('hidden');
        contentResultados.classList.add('hidden');
        contentResultados.classList.remove('flex');
        reiniciarAnimaciones(contentDatos);
    } else {
        btnResultados.className = 'flex-1 ' + activeBgClass + ' text-neutral-950 rounded-full py-3.5 font-extrabold text-sm tracking-widest transition-all shadow-md';
        btnDatos.className = "flex-1 text-neutral-500 hover:text-white rounded-full py-3.5 font-bold text-sm tracking-widest transition-all";
        contentDatos.classList.add('hidden');
        contentResultados.classList.remove('hidden');
        contentResultados.classList.add('flex');
        reiniciarAnimaciones(contentResultados);
    }
}

function selectGender(gender, module) {
    const btnHombre = document.getElementById('btn-hombre-' + module);
    const btnMujer = document.getElementById('btn-mujer-' + module);
    const inactiveClass = "cursor-pointer bg-neutral-900/60 border border-white/5 text-neutral-500 p-4 md:p-6 rounded-[2rem] flex flex-col items-center justify-center gap-2 md:gap-3 transition-all hover:bg-neutral-800 hover:text-white backdrop-blur-md";
    let activeClassHombre = "cursor-pointer bg-[#f59e0b] text-neutral-950 p-4 md:p-6 rounded-[2rem] flex flex-col items-center justify-center gap-2 md:gap-3 transition-all hover:scale-105 shadow-[0_10px_30px_-10px_rgba(245,158,11,0.4)] border border-[#f59e0b]";
    let activeClassMujer = activeClassHombre;
    if(module === 'ped') {
        activeClassHombre = "cursor-pointer bg-blue-500 text-white p-4 md:p-6 rounded-[2rem] flex flex-col items-center justify-center gap-2 md:gap-3 transition-all hover:scale-105 shadow-[0_10px_30px_-10px_rgba(59,130,246,0.4)] border border-blue-500";
        activeClassMujer = "cursor-pointer bg-pink-500 text-white p-4 md:p-6 rounded-[2rem] flex flex-col items-center justify-center gap-2 md:gap-3 transition-all hover:scale-105 shadow-[0_10px_30px_-10px_rgba(236,72,153,0.4)] border border-pink-500";
    }
    if (gender === 'hombre') {
        if(module === 'onco') currentGenderOnco = 'hombre';
        if(module === 'quemados') currentGenderQuemados = 'hombre';
        if(module === 'ped') currentGenderPed = 'hombre';
        if(module === 'mifflin') currentGenderMifflin = 'hombre';
        if(module === 'harris') currentGenderHarris = 'hombre';
        if(module === 'talla-est') currentGenderTallaEst = 'hombre';
        btnHombre.className = activeClassHombre;
        btnHombre.querySelector('span').className = "font-extrabold tracking-wide uppercase text-sm";
        btnMujer.className = inactiveClass;
        btnMujer.querySelector('span').className = "font-bold tracking-wide uppercase text-sm";
    } else {
        if(module === 'onco') currentGenderOnco = 'mujer';
        if(module === 'quemados') currentGenderQuemados = 'mujer';
        if(module === 'ped') currentGenderPed = 'mujer';
        if(module === 'mifflin') currentGenderMifflin = 'mujer';
        if(module === 'harris') currentGenderHarris = 'mujer';
        if(module === 'talla-est') currentGenderTallaEst = 'mujer';
        btnMujer.className = activeClassMujer;
        btnMujer.querySelector('span').className = "font-extrabold tracking-wide uppercase text-sm";
        btnHombre.className = inactiveClass;
        btnHombre.querySelector('span').className = "font-bold tracking-wide uppercase text-sm";
    }
}

function selectQuemadosFormula(formula) {
    currentFormulaQuemados = formula;
    const btnHb = document.getElementById('btn-form-hb');
    const btnToronto = document.getElementById('btn-form-toronto');
    const formHb = document.getElementById('form-hb');
    const formToronto = document.getElementById('form-toronto');
    const inactiveClass = "cursor-pointer bg-neutral-900/60 border border-white/5 text-neutral-500 p-5 rounded-[1.5rem] flex items-center justify-center transition-all hover:bg-neutral-800 hover:text-white backdrop-blur-md text-center hover:scale-[1.02]";
    const activeClass = "cursor-pointer bg-[#f59e0b] text-neutral-950 p-5 rounded-[1.5rem] flex items-center justify-center transition-all shadow-[0_5px_20px_-5px_rgba(245,158,11,0.4)] border border-[#f59e0b] text-center hover:scale-[1.02]";
    if(formula === 'hb'){
        btnHb.className = activeClass; btnHb.querySelector('span').className = "font-extrabold text-base tracking-wide uppercase";
        btnToronto.className = inactiveClass; btnToronto.querySelector('span').className = "font-bold text-base tracking-wide uppercase";
        formHb.classList.remove('hidden'); formHb.classList.add('block'); formToronto.classList.add('hidden');
    } else {
        btnToronto.className = activeClass; btnToronto.querySelector('span').className = "font-extrabold text-base tracking-wide uppercase";
        btnHb.className = inactiveClass; btnHb.querySelector('span').className = "font-bold text-base tracking-wide uppercase";
        formToronto.classList.remove('hidden'); formToronto.classList.add('block'); formHb.classList.add('hidden');
    }
}

function selectVentilacionFormula(formula) {
    currentFormulaVentilacion = formula;
    const btnPs2004 = document.getElementById('btn-form-ps2004');
    const btnPs60 = document.getElementById('btn-form-ps60');
    const inactiveClass = "cursor-pointer bg-neutral-900/60 border border-white/5 text-neutral-500 p-5 rounded-[1.5rem] flex flex-col items-center justify-center transition-all hover:bg-neutral-800 hover:text-white backdrop-blur-md text-center hover:scale-[1.02]";
    const activeClass = "cursor-pointer bg-cyan-400 text-neutral-950 p-5 rounded-[1.5rem] flex flex-col items-center justify-center transition-all shadow-[0_5px_20px_-5px_rgba(34,211,238,0.4)] border border-cyan-400 text-center hover:scale-[1.02]";
    if(formula === 'ps2004'){
        btnPs2004.className = activeClass; btnPs2004.querySelector('span').className = "font-extrabold text-base tracking-wide uppercase";
        btnPs60.className = inactiveClass; btnPs60.querySelector('span:first-child').className = "font-bold text-base tracking-wide uppercase";
    } else {
        btnPs60.className = activeClass; btnPs60.querySelector('span:first-child').className = "font-extrabold text-base tracking-wide uppercase";
        btnPs2004.className = inactiveClass; btnPs2004.querySelector('span').className = "font-bold text-base tracking-wide uppercase";
    }
}

function toggleDropdown(type) {
    let menu = document.getElementById('menu-' + type) || document.getElementById('select-estado-menu');
    let icon = document.getElementById('icon-' + type) || document.getElementById('select-estado-icon');
    let wrapper = document.getElementById('wrapper-' + type) || document.getElementById('custom-select-wrapper');
    let borderColor = 'border-[#f59e0b]/50';
    if(type === 'estado-inc') borderColor = 'border-rose-400/50';
    if (!menu) return;
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        if(wrapper) wrapper.classList.add(borderColor);
        setTimeout(() => { menu.classList.remove('opacity-0', '-translate-y-2'); if(icon) icon.classList.add('rotate-180'); }, 10);
    } else {
        menu.classList.add('opacity-0', '-translate-y-2');
        if(icon) icon.classList.remove('rotate-180');
        if(wrapper) wrapper.classList.remove(borderColor);
        setTimeout(() => { menu.classList.add('hidden'); }, 300);
    }
}

function closeDropdownSafe(type) {
    let menu = document.getElementById('menu-' + type) || document.getElementById('select-estado-menu');
    let icon = document.getElementById('icon-' + type) || document.getElementById('select-estado-icon');
    let wrapper = document.getElementById('wrapper-' + type) || document.getElementById('custom-select-wrapper');
    let borderColor = 'border-[#f59e0b]/50';
    if(type === 'estado-inc') borderColor = 'border-rose-400/50';
    if (menu && !menu.classList.contains('hidden')) {
        menu.classList.add('opacity-0', '-translate-y-2');
        if(icon) icon.classList.remove('rotate-180');
        if(wrapper) wrapper.classList.remove(borderColor);
        setTimeout(() => { menu.classList.add('hidden'); }, 300);
    }
}

document.addEventListener('click', function(event) {
    const types = ['estado', 'fa', 'fl', 'harris-fe', 'harris-af', 'ped-ind', 'pnac-cc', 'pnac-tomas', 'pnac-lactancia', 'estado-inc', 'pp-tiempo'];
    types.forEach(type => {
        const containerId = type === 'estado' ? 'custom-select-container' : 'container-' + type;
        const container = document.getElementById(containerId);
        if (container && !container.contains(event.target)) { closeDropdownSafe(type); }
    });
});

function selectOptionPPTiempo(value, text) {
    const textSpan = document.getElementById('text-pp-tiempo');
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    selectedPPTiempo = value;
    closeDropdownSafe('pp-tiempo');
}

function selectOption(value, text) {
    const textSpan = document.getElementById('select-estado-text');
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    closeDropdownSafe('estado');
    const container = document.getElementById('dynamic-kcal-container');
    const btnContainer = document.getElementById('kcal-buttons');
    const commentText = document.getElementById('estado-comment-text');
    if (!value) { container.classList.add('hidden'); return; }
    const data = NutriDatabase.oncologico.estados.find(e => e.key === value);
    btnContainer.innerHTML = ''; selectedKcalBtn = null; selectedKcalValue = null;
    for (let i = data.min; i <= data.max; i++) {
        const btn = document.createElement('button');
        btn.className = "shrink-0 min-w-[3.5rem] h-14 rounded-[1rem] border border-white/10 bg-neutral-900/60 font-extrabold text-lg text-white flex items-center justify-center hover:border-[#f59e0b]/50 hover:bg-[#f59e0b]/10 transition-all focus:outline-none";
        btn.innerText = i;
        btn.onclick = () => {
            if (selectedKcalBtn) { selectedKcalBtn.className = "shrink-0 min-w-[3.5rem] h-14 rounded-[1rem] border border-white/10 bg-neutral-900/60 font-extrabold text-lg text-white flex items-center justify-center hover:border-[#f59e0b]/50 hover:bg-[#f59e0b]/10 transition-all focus:outline-none"; }
            btn.className = "shrink-0 min-w-[3.5rem] h-14 rounded-[1rem] border border-[#f59e0b] bg-[#f59e0b] font-extrabold text-lg text-neutral-950 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all transform scale-110 focus:outline-none";
            selectedKcalBtn = btn; selectedKcalValue = i;
        };
        btnContainer.appendChild(btn);
    }
    commentText.innerText = data.comment; container.classList.remove('hidden');
}

function selectFactor(type, value, text) {
    const textSpan = document.getElementById('text-' + type);
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    if (type === 'fa') selectedFAValue = value;
    if (type === 'fl') selectedFLValue = value;
    closeDropdownSafe(type);
}

function selectPediatricoIndicador(value, text) {
    const textSpan = document.getElementById('text-ped-ind');
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    currentPediatricoIndicator = value; closeDropdownSafe('ped-ind');
    const containerInputs = document.getElementById('ped-dynamic-inputs');
    const grpEdad = document.getElementById('input-group-edad');
    const grpPeso = document.getElementById('input-group-peso');
    const grpTalla = document.getElementById('input-group-talla');
    const grpImc = document.getElementById('input-group-imc');
    const btnCalc = document.getElementById('btn-calcular-ped');
    containerInputs.classList.remove('hidden'); btnCalc.classList.remove('hidden');
    grpEdad.classList.add('hidden'); grpPeso.classList.add('hidden'); grpTalla.classList.add('hidden'); grpImc.classList.add('hidden');
    if (value === 'te') { grpEdad.classList.remove('hidden'); grpTalla.classList.remove('hidden'); grpTalla.className = "col-span-2 bg-neutral-900/60 border border-white/5 p-5 rounded-[2rem] backdrop-blur-md focus-within:border-[#f59e0b]/50 transition-all"; }
    else if (value === 'pe') { grpEdad.classList.remove('hidden'); grpPeso.classList.remove('hidden'); grpPeso.className = "col-span-2 bg-neutral-900/60 border border-white/5 p-5 rounded-[2rem] backdrop-blur-md focus-within:border-[#f59e0b]/50 transition-all"; }
    else if (value === 'pt') { grpPeso.classList.remove('hidden'); grpTalla.classList.remove('hidden'); grpPeso.className = "col-span-2 md:col-span-1 bg-neutral-900/60 border border-white/5 p-5 rounded-[2rem] backdrop-blur-md focus-within:border-[#f59e0b]/50 transition-all"; grpTalla.className = "col-span-2 md:col-span-1 bg-neutral-900/60 border border-white/5 p-5 rounded-[2rem] backdrop-blur-md focus-within:border-[#f59e0b]/50 transition-all"; }
    else if (value === 'imce') { grpEdad.classList.remove('hidden'); grpImc.classList.remove('hidden'); grpImc.className = "col-span-2 bg-neutral-900/60 border border-white/5 p-5 rounded-[2rem] backdrop-blur-md focus-within:border-[#f59e0b]/50 transition-all"; }
}

function selectPNAC(type, value, text) {
    const textSpan = document.getElementById('text-pnac-' + type);
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    if (type === 'cc') currentPNAC_CC = value;
    if (type === 'tomas') currentPNAC_Tomas = value;
    closeDropdownSafe('pnac-' + type);
}

function selectPNACLactancia(value, text) {
    const textSpan = document.getElementById('text-pnac-lactancia');
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    currentPNAC_Lactancia = value; closeDropdownSafe('pnac-lactancia');
    const tomasFormula = document.getElementById('wrapper-pnac-tomas-formula');
    if(value === 'lmp' || value === 'ac') { tomasFormula.classList.remove('hidden'); } else { tomasFormula.classList.add('hidden'); }
}

function selectOptionIncEmb(value, text) {
    const textSpan = document.getElementById('text-estado-inc');
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    selectedEstadoInc = value; closeDropdownSafe('estado-inc');
    const container = document.getElementById('dynamic-inc-container');
    const btnContainer = document.getElementById('inc-buttons');
    if (!value) { container.classList.add('hidden'); return; }
    const data = NutriDatabase.embarazadas.incrementoPeso[value];
    btnContainer.innerHTML = ''; selectedIncBtn = null; selectedIncValue = null;
    const opciones = [data.min, data.mid, data.max];
    opciones.forEach(incVal => {
        const btn = document.createElement('button');
        btn.className = "shrink-0 min-w-[3.5rem] px-4 h-14 rounded-[1rem] border border-white/10 bg-neutral-900/60 font-extrabold text-lg text-white flex items-center justify-center hover:border-rose-400/50 hover:bg-rose-400/10 transition-all focus:outline-none";
        btn.innerText = incVal;
        btn.onclick = () => {
            if (selectedIncBtn) { selectedIncBtn.className = "shrink-0 min-w-[3.5rem] px-4 h-14 rounded-[1rem] border border-white/10 bg-neutral-900/60 font-extrabold text-lg text-white flex items-center justify-center hover:border-rose-400/50 hover:bg-rose-400/10 transition-all focus:outline-none"; }
            btn.className = "shrink-0 min-w-[3.5rem] px-4 h-14 rounded-[1rem] border border-rose-400 bg-rose-400 font-extrabold text-lg text-neutral-950 flex items-center justify-center shadow-[0_0_15px_rgba(251,113,133,0.4)] transition-all transform scale-110 focus:outline-none";
            selectedIncBtn = btn; selectedIncValue = incVal;
        };
        btnContainer.appendChild(btn);
    });
    container.classList.remove('hidden');
}

function formatResult(num) {
    const truncated = Math.floor(num * 100) / 100;
    if (truncated % 1 === 0) return truncated.toString();
    return truncated.toFixed(2).replace('.', ',');
}

function calcularOncologico() {
    const btn = document.querySelector('button[onclick="calcularOncologico()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const peso = parseFloat(document.getElementById('onco-peso').value);
    const contentResultados = document.getElementById('content-resultados-onco');
    if(isNaN(peso) || !selectedKcalValue) { alert("Por favor ingrese el Peso y seleccione el Rango Factorial (Kcal)."); return; }
    const resultadoKcal = peso * selectedKcalValue;
    const resFormateado = formatResult(resultadoKcal);
    const formulaStr = peso + ' kg x ' + selectedKcalValue + ' kcal/kg/dia';
    // Get selected estado info
    const estadoText = document.getElementById('select-estado-text').innerText;
    const estadoComment = document.getElementById('estado-comment-text').innerText;

    contentResultados.innerHTML = '' +
        '<div class="w-24 h-24 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)]"><i data-lucide="check" class="w-12 h-12"></i></div>' +
        '<div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">Requerimiento</h3>' +
        '<p class="text-6xl font-extrabold text-white tracking-tighter">' + resFormateado + '</p>' +
        '<p class="text-lg text-[#f59e0b] font-bold mt-2">Kcal/dia</p></div>' +

        // Datos ingresados
        '<div class="w-full bg-neutral-900/40 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-sm">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-3 border-b border-white/5 pb-2 flex items-center gap-2"><i data-lucide="clipboard-list" class="w-4 h-4"></i>Datos Ingresados</p>' +
        '<div class="grid grid-cols-2 gap-2 text-sm text-white">' +
        '<p><span class="text-neutral-400">Peso:</span> ' + peso + ' kg</p>' +
        '<p><span class="text-neutral-400">Factor:</span> ' + selectedKcalValue + ' kcal/kg/dia</p>' +
        '</div>' +
        '<div class="mt-3 pt-3 border-t border-white/5">' +
        '<p class="text-sm text-white"><span class="text-neutral-400">Estado Nutricional:</span> ' + estadoText + '</p>' +
        '</div>' +
        '</div>' +

        // Comentario del estado nutricional
        '<div class="w-full bg-[#f59e0b]/10 border border-[#f59e0b]/20 p-4 rounded-[1.25rem] flex items-start gap-3 text-left">' +
        '<i data-lucide="info" class="w-5 h-5 text-[#f59e0b] shrink-0 mt-0.5"></i>' +
        '<p class="text-sm font-medium text-amber-100/90 leading-relaxed">' + estadoComment + '</p></div>' +

        // Formula
        '<div class="w-full bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i>Formula Utilizada</p>' +
        '<p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap">Peso x Rango Factorial = <span class="text-[#f59e0b]">' + formulaStr + '</span></p></div>' +

        // Fuente
        '<p class="text-[10px] text-neutral-500 text-center leading-relaxed">Fuente: Adaptacion de Muscaritoli M, 2021. ESPEN Practical Guideline: Clinical nutrition in cancer, 2021.</p>' +

        '<button onclick="switchFormTab(\'datos\', \'onco\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'onco');
}

function calcularQuemados() {
    const btn = document.querySelector('button[onclick="calcularQuemados()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const contentResultados = document.getElementById('content-resultados-quemados');
    let resultadoFinal = 0; let formulaUsada = ''; let formulaStr = '';
    if (currentFormulaQuemados === 'hb') {
        const edad = parseFloat(document.getElementById('hb-edad').value);
        const peso = parseFloat(document.getElementById('hb-peso').value);
        const talla = parseFloat(document.getElementById('hb-talla').value);
        if(isNaN(edad) || isNaN(peso) || isNaN(talla) || selectedFAValue === null || selectedFLValue === null) { alert("Complete Edad, Peso, Talla y seleccione ambos Factores de Actividad/Estres para Harris-Benedict."); return; }
        let geb = 0;
        if(currentGenderQuemados === 'hombre') { geb = 66.47 + (13.75 * peso) + (5.00 * talla) - (6.76 * edad); }
        else { geb = 655.1 + (9.56 * peso) + (1.85 * talla) - (4.67 * edad); }
        resultadoFinal = geb * selectedFAValue * selectedFLValue;
        formulaUsada = 'Harris-Benedict Mod.';
        formulaStr = 'GEB (' + formatResult(geb) + ') x FA (' + selectedFAValue + ') x FL (' + selectedFLValue + ')';
    } else {
        const sqc = parseFloat(document.getElementById('toronto-sqc').value);
        const kcal = parseFloat(document.getElementById('toronto-kcal').value);
        const temp = parseFloat(document.getElementById('toronto-temp').value);
        const dias = parseFloat(document.getElementById('toronto-dias').value);
        const hb = parseFloat(document.getElementById('toronto-hb').value);
        if(isNaN(sqc) || isNaN(kcal) || isNaN(temp) || isNaN(dias) || isNaN(hb)) { alert("Por favor complete todos los campos de Toronto."); return; }
        resultadoFinal = -4343 + (10.5 * sqc) + (0.23 * kcal) + (0.84 * hb) + (114 * temp) - (4.5 * dias);
        formulaUsada = 'Formula de Toronto';
        formulaStr = '-4343 + (10.5 x ' + sqc + ') + (0.23 x ' + kcal + ') + (0.84 x ' + hb + ') + (114 x ' + temp + ') - (4.5 x ' + dias + ')';
    }
    const resFormateado = formatResult(resultadoFinal);
    contentResultados.innerHTML = '<div class="w-24 h-24 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)]"><i data-lucide="check" class="w-12 h-12"></i></div><div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">' + formulaUsada + '</h3><p class="text-6xl font-extrabold text-white tracking-tighter">' + resFormateado + '</p><p class="text-lg text-[#f59e0b] font-bold mt-2">Kcal/dia</p></div><div class="w-full mt-4 bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Formula Utilizada</p><p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + '</span></p></div><button onclick="switchFormTab(\'datos\', \'quemados\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'quemados');
}

function calcularVentilacion() {
    const btn = document.querySelector('button[onclick="calcularVentilacion()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const contentResultados = document.getElementById('content-resultados-vent');
    const mifflin = parseFloat(document.getElementById('vent-mifflin').value);
    const tmax = parseFloat(document.getElementById('vent-tmax').value);
    const ve = parseFloat(document.getElementById('vent-ve').value);
    if(isNaN(mifflin) || isNaN(tmax) || isNaN(ve)) { alert("Por favor complete Mifflin, T. Maxima y Ventilacion Minuto."); return; }
    let resultadoFinal = 0; let formulaUsada = ''; let formulaStr = '';
    if (currentFormulaVentilacion === 'ps2004') {
        resultadoFinal = (mifflin * 0.96) + (tmax * 167) + (ve * 31) - 6212;
        formulaUsada = 'Penn State 2004';
        formulaStr = '(' + mifflin + ' x 0.96) + (' + tmax + ' x 167) + (' + ve + ' x 31) - 6212';
    } else {
        resultadoFinal = (mifflin * 0.71) + (tmax * 85) + (ve * 64) - 3085;
        formulaUsada = 'Penn State (>60a, IMC>30)';
        formulaStr = '(' + mifflin + ' x 0.71) + (' + tmax + ' x 85) + (' + ve + ' x 64) - 3085';
    }
    const resFormateado = formatResult(resultadoFinal);
    contentResultados.innerHTML = '<div class="w-24 h-24 rounded-full bg-cyan-400/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.3)]"><i data-lucide="check" class="w-12 h-12"></i></div><div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">' + formulaUsada + '</h3><p class="text-6xl font-extrabold text-white tracking-tighter">' + resFormateado + '</p><p class="text-lg text-cyan-400 font-bold mt-2">GET (Kcal/dia)</p></div><div class="w-full mt-4 bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Formula Utilizada</p><p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-cyan-400">' + formulaStr + '</span></p></div><button onclick="switchFormTab(\'datos\', \'vent\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'vent');
}

function calcularMifflin() {
    const btn = document.querySelector('button[onclick="calcularMifflin()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const edad = parseFloat(document.getElementById('mifflin-edad').value);
    const peso = parseFloat(document.getElementById('mifflin-peso').value);
    const talla = parseFloat(document.getElementById('mifflin-talla').value);
    const contentResultados = document.getElementById('content-resultados-mifflin');
    if(isNaN(edad) || isNaN(peso) || isNaN(talla)) { alert("Por favor complete Edad, Peso y Talla."); return; }
    let tmb = 0; let formulaStr = '';
    if (currentGenderMifflin === 'hombre') { tmb = (10 * peso) + (6.25 * talla) - (5 * edad) + 5; formulaStr = '(10 x ' + peso + ') + (6.25 x ' + talla + ') - (5 x ' + edad + ') + 5'; }
    else { tmb = (10 * peso) + (6.25 * talla) - (5 * edad) - 161; formulaStr = '(10 x ' + peso + ') + (6.25 x ' + talla + ') - (5 x ' + edad + ') - 161'; }
    const resFormateado = formatResult(tmb);
    contentResultados.innerHTML = '<div class="w-24 h-24 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)]"><i data-lucide="check" class="w-12 h-12"></i></div><div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">Tasa Metabolica Basal</h3><p class="text-6xl font-extrabold text-white tracking-tighter">' + resFormateado + '</p><p class="text-lg text-[#f59e0b] font-bold mt-2">Kcal/dia</p></div><div class="w-full mt-4 bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Formula Utilizada</p><p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + '</span></p></div><button onclick="switchFormTab(\'datos\', \'mifflin\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'mifflin');
}

function selectHarrisFactor(type, value, text) {
    const textSpan = document.getElementById('text-harris-' + type);
    textSpan.innerText = text; textSpan.classList.remove('text-neutral-500'); textSpan.classList.add('text-white');
    if (type === 'fe') selectedHarrisFE = value;
    if (type === 'af') selectedHarrisAF = value;
    closeDropdownSafe('harris-' + type);
}

function calcularHarrisBenedict() {
    const btn = document.querySelector('button[onclick="calcularHarrisBenedict()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const edad = parseFloat(document.getElementById('harris-edad').value);
    const peso = parseFloat(document.getElementById('harris-peso').value);
    const talla = parseFloat(document.getElementById('harris-talla').value);
    const contentResultados = document.getElementById('content-resultados-harris');
    if(isNaN(edad) || isNaN(peso) || isNaN(talla)) { alert("Por favor complete Edad, Peso y Talla."); return; }
    if(selectedHarrisFE === null || selectedHarrisAF === null) { alert("Por favor seleccione Factor de Estres y Factor de Actividad Fisica."); return; }
    let geb = 0; let formulaStr = '';
    const sexoLabel = currentGenderHarris === 'hombre' ? 'Hombre' : 'Mujer';
    if (currentGenderHarris === 'hombre') {
        geb = 66.5 + (13.75 * peso) + (5.003 * talla) - (6.775 * edad);
        formulaStr = '66.5 + (13.75 x ' + peso + ') + (5.003 x ' + talla + ') - (6.775 x ' + edad + ')';
    } else {
        geb = 655.1 + (9.563 * peso) + (1.850 * talla) - (4.676 * edad);
        formulaStr = '655.1 + (9.563 x ' + peso + ') + (1.850 x ' + talla + ') - (4.676 x ' + edad + ')';
    }
    const get = geb * selectedHarrisFE * selectedHarrisAF;
    const gebFormateado = formatResult(geb);
    const getFormateado = formatResult(get);
    // Get label texts for the factors
    const feItem = NutriDatabase.harris.factorEstres.find(i => i.val === selectedHarrisFE);
    const afItem = NutriDatabase.harris.factorActividad.find(i => i.val === selectedHarrisAF);
    const feLabel = feItem ? feItem.label : selectedHarrisFE;
    const afLabel = afItem ? afItem.label : selectedHarrisAF;

    contentResultados.innerHTML = '' +
        '<div class="w-20 h-20 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)] mb-2"><i data-lucide="heart-pulse" class="w-10 h-10"></i></div>' +

        // Datos Ingresados
        '<div class="w-full bg-neutral-900/40 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-sm">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-3 border-b border-white/5 pb-2 flex items-center gap-2"><i data-lucide="clipboard-list" class="w-4 h-4"></i>Datos Ingresados</p>' +
        '<div class="grid grid-cols-2 gap-2 text-sm text-white">' +
        '<p><span class="text-neutral-400">Sexo:</span> ' + sexoLabel + '</p>' +
        '<p><span class="text-neutral-400">Edad:</span> ' + edad + ' anos</p>' +
        '<p><span class="text-neutral-400">Peso:</span> ' + peso + ' kg</p>' +
        '<p><span class="text-neutral-400">Talla:</span> ' + talla + ' cm</p>' +
        '</div>' +
        '<div class="mt-3 pt-3 border-t border-white/5 grid grid-cols-1 gap-2 text-sm text-white">' +
        '<p><span class="text-neutral-400">F. Estres:</span> ' + feLabel + '</p>' +
        '<p><span class="text-neutral-400">F. Actividad:</span> ' + afLabel + '</p>' +
        '</div>' +
        '</div>' +

        // GEB
        '<div class="w-full bg-neutral-900/60 p-5 rounded-2xl border border-white/5 text-center">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Gasto Energetico Basal (GEB)</p>' +
        '<p class="text-5xl font-extrabold text-white tracking-tighter">' + gebFormateado + '</p>' +
        '<p class="text-sm text-[#f59e0b] font-bold mt-1">Kcal/dia</p>' +
        '</div>' +

        // GET
        '<div class="w-full bg-[#f59e0b]/10 p-5 rounded-2xl border border-[#f59e0b]/30 text-center">' +
        '<p class="text-[10px] text-[#f59e0b] font-bold uppercase tracking-widest mb-2">Gasto Energetico Total (GET)</p>' +
        '<p class="text-5xl font-extrabold text-[#f59e0b] tracking-tighter">' + getFormateado + '</p>' +
        '<p class="text-sm text-amber-100/80 font-bold mt-1">Kcal/dia</p>' +
        '<p class="text-[10px] text-neutral-400 mt-2 font-mono">GEB (' + gebFormateado + ') x FE (' + selectedHarrisFE + ') x FA (' + selectedHarrisAF + ')</p>' +
        '</div>' +

        // Formula
        '<div class="w-full bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i>Formula Harris-Benedict (' + sexoLabel + ')</p>' +
        '<p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + '</span></p>' +
        '</div>' +

        '<button onclick="switchFormTab(\'datos\', \'harris\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';

    lucide.createIcons(); switchFormTab('resultados', 'harris');
}

/**
 * Calcula la edad evaluada en meses aplicando redondeo por dias.
 * Si dias >= 16, se redondea al mes siguiente.
 * Si dias <= 15, se evalua con el mes actual.
 */
function calcularEdadEvaluada(anios, meses, dias) {
    let totalMeses = (anios * 12) + meses;
    if (dias >= 16) {
        totalMeses += 1;
    }
    return totalMeses;
}

/**
 * Obtiene la tabla de datos OMS correcta segun indicador, sexo y edad.
 * Retorna { datos, unidad, nombreIndicador, valorKey }
 */
function obtenerDatosOMS(indicador, sexo, edadMeses, valorMedido) {
    const esNina = (sexo === 'mujer');

    if (indicador === 'pe') {
        // Peso para la Edad
        let tabla;
        if (edadMeses <= 60) {
            tabla = esNina ? pesoEdadNinas0a5 : pesoEdadNinos0a5;
        } else if (edadMeses <= 120) {
            tabla = esNina ? pesoEdadNinas5a10 : pesoEdadNinos5a10;
        }
        if (!tabla) return null;
        const registro = tabla.find(d => d.meses === edadMeses);
        if (!registro) return null;
        return { registro, unidad: 'kg', nombreIndicador: 'Peso para la Edad (P/E)' };

    } else if (indicador === 'te') {
        // Talla/Longitud para la Edad
        let tabla;
        if (edadMeses <= 24) {
            tabla = esNina ? longitudEdadNinas0a24 : longitudEdadNinos0a24;
        } else if (edadMeses <= 60) {
            tabla = esNina ? estaturaEdadNinas24a60 : estaturaEdadNinos24a60;
        } else if (edadMeses <= 228) {
            tabla = esNina ? estaturaEdadNinas5a19 : estaturaEdadNinos5a19;
        }
        if (!tabla) return null;
        const registro = tabla.find(d => d.meses === edadMeses);
        if (!registro) return null;
        return { registro, unidad: 'cm', nombreIndicador: edadMeses <= 24 ? 'Longitud para la Edad (L/E)' : 'Estatura para la Edad (T/E)' };

    } else if (indicador === 'pt') {
        // Peso para la Talla/Longitud
        const talla = valorMedido; // Talla en cm
        let tabla;
        // Determinar si usar tabla de longitud (acostado <2a) o estatura (de pie >=2a)
        // Usamos la talla para encontrar en la tabla correcta
        if (esNina) {
            // Intentar primero en pesoLongitud (45-110), luego pesoEstatura (65-120)
            let reg = pesoLongitudNinas45a110.find(d => d.longitud === talla);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Longitud (P/L)' };
            reg = pesoEstaturaNinas65a120.find(d => d.estatura === talla);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Estatura (P/T)' };
            // Buscar valor mas cercano en incrementos de 0.5
            const tallaCercana = Math.round(talla * 2) / 2;
            reg = pesoLongitudNinas45a110.find(d => d.longitud === tallaCercana);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Longitud (P/L)' };
            reg = pesoEstaturaNinas65a120.find(d => d.estatura === tallaCercana);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Estatura (P/T)' };
        } else {
            let reg = pesoLongitudNinos45a110.find(d => d.longitud === talla);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Longitud (P/L)' };
            reg = pesoEstaturaNinos65a120.find(d => d.estatura === talla);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Estatura (P/T)' };
            const tallaCercana = Math.round(talla * 2) / 2;
            reg = pesoLongitudNinos45a110.find(d => d.longitud === tallaCercana);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Longitud (P/L)' };
            reg = pesoEstaturaNinos65a120.find(d => d.estatura === tallaCercana);
            if (reg) return { registro: reg, unidad: 'kg', nombreIndicador: 'Peso para la Estatura (P/T)' };
        }
        return null;

    } else if (indicador === 'imce') {
        // IMC para la Edad
        let tabla;
        if (edadMeses >= 61 && edadMeses <= 228) {
            tabla = esNina ? imcEdadNinas5a19 : imcEdadNinos5a19;
        }
        if (!tabla) return null;
        const registro = tabla.find(d => d.meses === edadMeses);
        if (!registro) return null;
        return { registro, unidad: 'kg/m²', nombreIndicador: 'IMC para la Edad (IMC/E)' };
    }

    return null;
}

/**
 * Calcula el Z-Score exacto usando la formula LMS de la OMS.
 * z = [(y/M)^L - 1] / (L * S) cuando L != 0
 * z = ln(y/M) / S             cuando L = 0
 */
function calcularZScoreLMS(valor, L, M, S) {
    if (L === 0) {
        return Math.log(valor / M) / S;
    } else {
        return (Math.pow(valor / M, L) - 1) / (L * S);
    }
}

/**
 * Clasifica el resultado Z-Score en bandas de Desviacion Estandar.
 * Retorna { clasificacion, color, descripcion, esExacto }
 */
function clasificarDE(zScore, registro) {
    const z = zScore;
    const abs = Math.abs(z);

    // Verificar si calza exactamente en una DE (tolerancia de 0.05)
    const tolerancia = 0.05;

    if (Math.abs(abs - 1) < tolerancia) {
        const signo = z > 0 ? '+' : '-';
        return {
            clasificacion: signo + '1 DE (exacto)',
            color: z > 0 ? 'text-yellow-400' : 'text-yellow-400',
            descripcion: 'El resultado calza exactamente en ' + signo + '1 Desviacion Estandar',
            esExacto: true
        };
    }
    if (Math.abs(abs - 2) < tolerancia) {
        const signo = z > 0 ? '+' : '-';
        return {
            clasificacion: signo + '2 DE (exacto)',
            color: z > 0 ? 'text-orange-400' : 'text-orange-400',
            descripcion: 'El resultado calza exactamente en ' + signo + '2 Desviacion Estandar',
            esExacto: true
        };
    }

    if (z >= -1 && z <= 1) {
        return {
            clasificacion: 'Normal',
            color: 'text-emerald-400',
            descripcion: 'Entre -1 DE y +1 DE (Mediana)',
            esExacto: false
        };
    } else if (z > 1 && z < 2) {
        return {
            clasificacion: '+1 DE',
            color: 'text-yellow-400',
            descripcion: 'Entre +1 DE y +2 DE',
            esExacto: false
        };
    } else if (z >= 2) {
        return {
            clasificacion: '+2 DE',
            color: 'text-orange-400',
            descripcion: 'Superior a +2 DE',
            esExacto: false
        };
    } else if (z < -1 && z > -2) {
        return {
            clasificacion: '-1 DE',
            color: 'text-yellow-400',
            descripcion: 'Entre -2 DE y -1 DE',
            esExacto: false
        };
    } else {
        // z <= -2
        return {
            clasificacion: '-2 DE',
            color: 'text-orange-400',
            descripcion: 'Inferior a -2 DE',
            esExacto: false
        };
    }
}

function calcularPediatrico() {
    const btn = document.querySelector('button[onclick="calcularPediatrico()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const contentResultados = document.getElementById('content-resultados-ped');

    if (!currentPediatricoIndicator) {
        alert("Por favor seleccione un Indicador (T/E, P/E, etc).");
        return;
    }

    // Obtener valores de entrada
    let edadMesesEvaluada = 0;
    let edadTexto = '';
    let valorMedido = 0;
    let valorLabel = '';

    const indicador = currentPediatricoIndicator;
    const sexo = currentGenderPed === 'hombre' ? 'hombre' : 'mujer';
    const sexoLabel = sexo === 'hombre' ? 'Nino' : 'Nina';

    // Calcular edad evaluada (para indicadores que necesitan edad)
    if (indicador === 'te' || indicador === 'pe' || indicador === 'imce') {
        const anios = parseInt(document.getElementById('ped-edad-y').value) || 0;
        const meses = parseInt(document.getElementById('ped-edad-m').value) || 0;
        const dias = parseInt(document.getElementById('ped-edad-d').value) || 0;

        if (anios === 0 && meses === 0 && dias === 0 && indicador !== 'imce') {
            // 0 meses es valido para recien nacidos en P/E y T/E
        }

        edadMesesEvaluada = calcularEdadEvaluada(anios, meses, dias);

        // Construir texto descriptivo de la edad
        const aniosEval = Math.floor(edadMesesEvaluada / 12);
        const mesesEval = edadMesesEvaluada % 12;
        let edadDesc = '';
        if (aniosEval > 0) edadDesc += aniosEval + (aniosEval === 1 ? ' ano' : ' anos');
        if (mesesEval > 0) edadDesc += (edadDesc ? ' y ' : '') + mesesEval + (mesesEval === 1 ? ' mes' : ' meses');
        if (!edadDesc) edadDesc = '0 meses (Recien Nacido)';

        if (dias >= 16) {
            edadTexto = 'Edad ingresada: ' + anios + 'a ' + meses + 'm ' + dias + 'd → Evaluada como: ' + edadDesc + ' (' + edadMesesEvaluada + ' meses)';
        } else {
            edadTexto = 'Edad ingresada: ' + anios + 'a ' + meses + 'm ' + dias + 'd → Evaluada como: ' + edadDesc + ' (' + edadMesesEvaluada + ' meses)';
        }

        // Mostrar en el campo de la interfaz
        const edadEvalEl = document.getElementById('ped-edad-evaluada');
        if (edadEvalEl) {
            edadEvalEl.textContent = 'Se evaluara con: ' + edadDesc + ' (' + edadMesesEvaluada + ' meses)';
            edadEvalEl.classList.remove('hidden');
        }
    }

    // Obtener valor medido segun indicador
    if (indicador === 'pe') {
        valorMedido = parseFloat(document.getElementById('ped-peso').value);
        valorLabel = 'Peso';
        if (isNaN(valorMedido) || valorMedido <= 0) { alert("Por favor ingrese el Peso del paciente."); return; }
    } else if (indicador === 'te') {
        valorMedido = parseFloat(document.getElementById('ped-talla').value);
        valorLabel = edadMesesEvaluada <= 24 ? 'Longitud' : 'Estatura';
        if (isNaN(valorMedido) || valorMedido <= 0) { alert("Por favor ingrese la Talla del paciente."); return; }
    } else if (indicador === 'pt') {
        valorMedido = parseFloat(document.getElementById('ped-peso').value);
        const talla = parseFloat(document.getElementById('ped-talla').value);
        valorLabel = 'Peso';
        if (isNaN(valorMedido) || valorMedido <= 0) { alert("Por favor ingrese el Peso del paciente."); return; }
        if (isNaN(talla) || talla <= 0) { alert("Por favor ingrese la Talla del paciente."); return; }
    } else if (indicador === 'imce') {
        valorMedido = parseFloat(document.getElementById('ped-imc').value);
        valorLabel = 'IMC';
        if (isNaN(valorMedido) || valorMedido <= 0) { alert("Por favor ingrese el IMC del paciente."); return; }
    }

    // Obtener los datos de la tabla OMS
    let resultado;
    if (indicador === 'pt') {
        const talla = parseFloat(document.getElementById('ped-talla').value);
        resultado = obtenerDatosOMS(indicador, sexo, edadMesesEvaluada, talla);
    } else {
        resultado = obtenerDatosOMS(indicador, sexo, edadMesesEvaluada, valorMedido);
    }

    if (!resultado) {
        contentResultados.innerHTML = '<div class="w-24 h-24 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]"><i data-lucide="alert-triangle" class="w-12 h-12"></i></div><div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">Sin Datos</h3><p class="text-lg text-white mt-4">No se encontraron datos OMS para los parametros ingresados.</p><p class="text-sm text-neutral-400 mt-2">Verifique que la edad, talla o indicador esten dentro del rango de las tablas disponibles.</p></div><button onclick="switchFormTab(\'datos\', \'ped\')" class="mt-8 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none">VOLVER A DATOS</button>';
        lucide.createIcons();
        switchFormTab('resultados', 'ped');
        return;
    }

    const { registro, unidad, nombreIndicador } = resultado;
    const { L, M, S } = registro;

    // Calcular Z-Score exacto
    const zScore = calcularZScoreLMS(valorMedido, L, M, S);
    const zScoreFormateado = zScore.toFixed(2);

    // Clasificar el resultado DE
    const clasificacion = clasificarDE(zScore, registro);

    // Construir la formula mostrada
    let formulaStr = '';
    if (L === 0) {
        formulaStr = 'z = ln(' + valorMedido + ' / ' + M + ') / ' + S;
    } else {
        formulaStr = 'z = [(' + valorMedido + ' / ' + M + ')^' + L + ' - 1] / (' + L + ' × ' + S + ')';
    }

    // Construir datos ingresados
    let datosHtml = '';
    if (indicador === 'te' || indicador === 'pe' || indicador === 'imce') {
        datosHtml += '<p><span class="text-neutral-400">Edad evaluada:</span> ' + edadMesesEvaluada + ' meses</p>';
    }
    datosHtml += '<p><span class="text-neutral-400">Sexo:</span> ' + sexoLabel + '</p>';
    datosHtml += '<p><span class="text-neutral-400">' + valorLabel + ':</span> ' + valorMedido + ' ' + unidad + '</p>';
    if (indicador === 'pt') {
        const talla = parseFloat(document.getElementById('ped-talla').value);
        datosHtml += '<p><span class="text-neutral-400">Talla:</span> ' + talla + ' cm</p>';
    }

    // Construir la barra de referencia
    let referenciaHtml = '<div class="grid grid-cols-5 gap-1 text-[10px] font-bold text-center mt-1">';
    referenciaHtml += '<div class="text-neutral-400">-2DE<br><span class="text-white">' + registro.menos2DE + '</span></div>';
    referenciaHtml += '<div class="text-neutral-400">-1DE<br><span class="text-white">' + registro.menos1DE + '</span></div>';
    referenciaHtml += '<div class="text-neutral-400">Med.<br><span class="text-white">' + registro.mediana + '</span></div>';
    referenciaHtml += '<div class="text-neutral-400">+1DE<br><span class="text-white">' + registro.mas1DE + '</span></div>';
    referenciaHtml += '<div class="text-neutral-400">+2DE<br><span class="text-white">' + registro.mas2DE + '</span></div>';
    referenciaHtml += '</div>';

    // Calcular posicion del marcador en la barra (de -3 a +3 DE)
    let barPos = ((zScore + 3) / 6) * 100;
    if (barPos < 0) barPos = 0;
    if (barPos > 100) barPos = 100;

    // Color del marcador segun clasificacion
    let markerColor = 'bg-emerald-400';
    if (clasificacion.clasificacion.includes('1 DE')) markerColor = 'bg-yellow-400';
    if (clasificacion.clasificacion.includes('2 DE')) markerColor = 'bg-orange-400';

    // Texto exacto si calza justo en una DE
    let exactoHtml = '';
    if (clasificacion.esExacto) {
        exactoHtml = '<div class="bg-blue-500/10 border border-blue-500/30 p-4 rounded-xl flex items-start gap-3 text-left"><i data-lucide="info" class="w-5 h-5 text-blue-400 shrink-0 mt-0.5"></i><p class="text-sm font-medium text-blue-200/90 leading-relaxed">' + clasificacion.descripcion + '</p></div>';
    }

    // Edad evaluada info
    let edadInfoHtml = '';
    if (indicador !== 'pt' && edadTexto) {
        edadInfoHtml = '<div class="bg-neutral-900/40 border border-white/5 p-3 rounded-xl text-left"><p class="text-[10px] text-[#f59e0b]/70 font-bold">' + edadTexto + '</p></div>';
    }

    contentResultados.innerHTML = '' +
        '<div class="w-20 h-20 rounded-full ' + (zScore >= -1 && zScore <= 1 ? 'bg-emerald-400/20 border-emerald-400' : (Math.abs(zScore) <= 2 ? 'bg-yellow-400/20 border-yellow-400' : 'bg-orange-400/20 border-orange-400')) + ' border-2 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)] mb-2"><i data-lucide="activity" class="w-10 h-10 ' + clasificacion.color + '"></i></div>' +
        '<div><h3 class="text-sm font-bold text-neutral-400 mb-1 uppercase tracking-widest">' + nombreIndicador + '</h3>' +
        '<p class="text-5xl font-extrabold text-white tracking-tighter">' + zScoreFormateado + '</p>' +
        '<p class="text-sm text-neutral-400 font-bold mt-1">Puntaje Z (Z-Score)</p></div>' +

        // Clasificacion DE
        '<div class="w-full bg-neutral-900/60 p-5 rounded-2xl border border-white/5 text-center">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Clasificacion Desviacion Estandar</p>' +
        '<p class="text-3xl font-extrabold ' + clasificacion.color + '">' + clasificacion.clasificacion + '</p>' +
        '<p class="text-sm text-neutral-400 mt-1">' + clasificacion.descripcion + '</p>' +

        // Barra visual
        '<div class="w-full mt-4 relative">' +
        '<div class="w-full h-3 rounded-full overflow-hidden flex">' +
        '<div class="flex-1 bg-orange-500/40"></div>' +
        '<div class="flex-1 bg-yellow-500/30"></div>' +
        '<div class="flex-[2] bg-emerald-500/30"></div>' +
        '<div class="flex-1 bg-yellow-500/30"></div>' +
        '<div class="flex-1 bg-orange-500/40"></div>' +
        '</div>' +
        '<div class="absolute top-0 w-4 h-4 rounded-full ' + markerColor + ' border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-[2px]" style="left: ' + barPos + '%;"></div>' +
        '<div class="flex justify-between text-[9px] font-bold text-neutral-500 mt-2"><span>-3</span><span>-2</span><span>-1</span><span>M</span><span>+1</span><span>+2</span><span>+3</span></div>' +
        '</div>' +
        '</div>' +

        // Referencia OMS
        '<div class="w-full bg-neutral-900/60 p-4 rounded-2xl border border-white/5">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2">Referencia OMS (' + unidad + ')</p>' +
        referenciaHtml +
        '</div>' +

        // Datos ingresados
        '<div class="w-full bg-neutral-900/40 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-sm">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 border-b border-white/5 pb-2">Datos Ingresados</p>' +
        '<div class="grid grid-cols-2 gap-2 text-sm text-white">' + datosHtml + '</div>' +
        '</div>' +

        edadInfoHtml +

        // Formula
        '<div class="w-full bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-md">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i>Formula Z-Score (LMS)</p>' +
        '<p class="text-xs font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + ' = ' + zScoreFormateado + '</span></p>' +
        '<p class="text-[9px] text-neutral-500 mt-2">L=' + L + ' | M=' + M + ' | S=' + S + '</p>' +
        '</div>' +

        exactoHtml +

        '<button onclick="switchFormTab(\'datos\', \'ped\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';

    lucide.createIcons();
    switchFormTab('resultados', 'ped');
}

function calcularPNAC() {
    const btn = document.querySelector('button[onclick="calcularPNAC()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const peso = parseFloat(document.getElementById('pnac-peso').value);
    const tarro = parseFloat(document.getElementById('pnac-tarro').value) || 900;
    const contentResultados = document.getElementById('content-resultados-pnac');
    if(isNaN(peso) || !currentPNAC_CC || !currentPNAC_Tomas || !currentPNAC_Lactancia) { alert("Por favor complete Peso, Tipo de Lactancia, CC/Dia y Cantidad de Tomas para calcular el PNAC."); return; }
    let lactanciaLabel = "Formula Exclusiva (FE)";
    if (currentPNAC_Lactancia === 'lmp') lactanciaLabel = "Lactancia M. Predominante (LMP)";
    if (currentPNAC_Lactancia === 'ac') lactanciaLabel = "Alimentacion Complementaria (AC)";
    let tomas_formula = currentPNAC_Tomas;
    let tomasFormulaHtml = '';
    if (currentPNAC_Lactancia === 'lmp' || currentPNAC_Lactancia === 'ac') {
        const inputTomasFormula = parseFloat(document.getElementById('pnac-tomas-formula').value);
        if(isNaN(inputTomasFormula) || inputTomasFormula <= 0) { alert("Por favor ingrese la cantidad de tomas de formula al dia."); return; }
        if(inputTomasFormula > currentPNAC_Tomas) { alert("Las tomas de formula no pueden ser mayores que las tomas totales al dia."); return; }
        tomas_formula = inputTomasFormula;
        tomasFormulaHtml = '<p><span class="text-neutral-400">Tomas Formula:</span> ' + tomas_formula + '</p>';
    }
    const cc_diarios = currentPNAC_CC * peso;
    const cc_por_toma = cc_diarios / currentPNAC_Tomas;
    const gramos_por_toma = (cc_por_toma * 4.3) / 30;
    const cucharadas_por_toma = gramos_por_toma / 4.3;
    const gramos_diarios = gramos_por_toma * tomas_formula;
    const gramos_mensuales = gramos_diarios * 30;
    const tarros_mensuales = gramos_mensuales / tarro;
    contentResultados.innerHTML = '<div class="w-20 h-20 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)] mb-2"><i data-lucide="package-check" class="w-10 h-10"></i></div><div class="w-full mb-6 bg-neutral-900/40 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-sm"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 border-b border-white/5 pb-2">Datos Ingresados</p><div class="grid grid-cols-2 gap-2 text-sm text-white"><p><span class="text-neutral-400">Peso:</span> ' + peso + ' kg</p><p><span class="text-neutral-400">CC/Dia:</span> ' + currentPNAC_CC + ' cc</p><p><span class="text-neutral-400">Tomas Totales:</span> ' + currentPNAC_Tomas + '</p><p><span class="text-neutral-400">Lactancia:</span> ' + lactanciaLabel + '</p>' + tomasFormulaHtml + '<p><span class="text-neutral-400">Envase:</span> ' + tarro + ' g</p></div></div><div class="w-full grid grid-cols-2 gap-4 text-left"><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">CC / Toma</p><p class="text-3xl font-extrabold text-white">' + formatResult(cc_por_toma) + ' <span class="text-sm text-[#f59e0b]">ml</span></p></div><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Cucharadas / Toma</p><p class="text-3xl font-extrabold text-white">' + formatResult(cucharadas_por_toma) + ' <span class="text-sm text-[#f59e0b]">cuch.</span></p></div><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Gramos / Toma</p><p class="text-2xl font-extrabold text-white">' + formatResult(gramos_por_toma) + ' <span class="text-sm text-[#f59e0b]">g</span></p></div><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Gramos / Dia</p><p class="text-2xl font-extrabold text-white">' + formatResult(gramos_diarios) + ' <span class="text-sm text-[#f59e0b]">g</span></p></div><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Gramos / Mes</p><p class="text-2xl font-extrabold text-white">' + formatResult(gramos_mensuales) + ' <span class="text-sm text-[#f59e0b]">g</span></p></div><div class="bg-[#f59e0b]/10 p-4 rounded-2xl border border-[#f59e0b]/30"><p class="text-[10px] text-[#f59e0b] font-bold uppercase tracking-widest mb-1">Envases / Mes</p><p class="text-2xl font-extrabold text-[#f59e0b]">' + formatResult(tarros_mensuales) + ' <span class="text-sm">tarros</span></p></div></div><button onclick="switchFormTab(\'datos\', \'pnac\')" class="mt-6 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'pnac');
}

function calcularEmbarazadaDiag() {
    const btn = document.querySelector('button[onclick="calcularEmbarazadaDiag()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const contentResultados = document.getElementById('content-resultados-emb');
    const talla = parseFloat(document.getElementById('emb-talla').value);
    const pesoPre = parseFloat(document.getElementById('emb-peso-pre').value);
    const pesoGest = parseFloat(document.getElementById('emb-peso-gest').value);
    const semana = parseInt(document.getElementById('emb-semana').value);
    if(isNaN(talla) || isNaN(pesoPre) || isNaN(pesoGest) || isNaN(semana)) { alert("Por favor complete todos los datos del formulario."); return; }
    if(semana < 6 || semana > 40) { alert("Por favor ingrese una semana gestacional entre 6 y 40."); return; }
    const tallaMetros = talla / 100;
    const imcPre = pesoPre / (tallaMetros * tallaMetros);
    const imcGest = pesoGest / (tallaMetros * tallaMetros);
    let diagPre = ''; let colorPre = '';
    if(imcPre < 18.5) { diagPre = 'Bajo Peso'; colorPre = 'text-yellow-400'; }
    else if(imcPre <= 24.9) { diagPre = 'Normal'; colorPre = 'text-emerald-400'; }
    else if(imcPre <= 29.9) { diagPre = 'Sobrepeso'; colorPre = 'text-orange-400'; }
    else { diagPre = 'Obesidad'; colorPre = 'text-red-500'; }
    if (typeof baseDatosIMC === 'undefined') { alert("Atencion: No se encontro el archivo 'CurvaEmbarazada.js'."); return; }
    const bounds = baseDatosIMC.find(row => row.semana === semana);
    if (!bounds) { alert('No hay datos registrados para la semana ' + semana + ' en CurvaEmbarazada.js.'); return; }
    let diagGest = ''; let colorGest = ''; let limitLow = 0, limitHigh = 0;
    if (imcGest < bounds.limiteBajoPeso) { diagGest = 'Bajo Peso'; colorGest = 'text-yellow-400'; limitLow = 15.0; limitHigh = bounds.limiteBajoPeso; }
    else if (imcGest <= bounds.limiteNormal) { diagGest = 'Normal'; colorGest = 'text-emerald-400'; limitLow = bounds.limiteBajoPeso; limitHigh = bounds.limiteNormal; }
    else if (imcGest <= bounds.limiteSobrepeso) { diagGest = 'Sobrepeso'; colorGest = 'text-orange-400'; limitLow = bounds.limiteNormal; limitHigh = bounds.limiteSobrepeso; }
    else { diagGest = 'Obesidad'; colorGest = 'text-red-500'; limitLow = bounds.limiteSobrepeso; limitHigh = bounds.inicioObesidad + 5; }
    let porcentajePos = ((imcGest - limitLow) / (limitHigh - limitLow)) * 100;
    if(porcentajePos < 0) porcentajePos = 0; if(porcentajePos > 100) porcentajePos = 100;
    contentResultados.innerHTML = '<div class="w-20 h-20 rounded-full bg-rose-400/20 border-2 border-rose-400 flex items-center justify-center text-rose-400 shadow-[0_0_30px_rgba(251,113,133,0.3)] mb-2"><i data-lucide="activity" class="w-10 h-10"></i></div><div class="w-full grid grid-cols-1 gap-4 text-left mt-2"><div class="bg-neutral-900/60 p-5 rounded-2xl border border-white/5 flex items-center justify-between"><div><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">IMC Pregestacional</p><p class="text-3xl font-extrabold text-white">' + formatResult(imcPre) + '</p></div><div class="text-right"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Diagnostico</p><p class="text-xl font-bold ' + colorPre + '">' + diagPre + '</p></div></div><div class="bg-neutral-900/60 p-5 rounded-2xl border border-white/5 flex flex-col gap-4"><div class="flex items-center justify-between"><div><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">IMC Gestacional (Sem ' + semana + ')</p><p class="text-3xl font-extrabold text-white">' + formatResult(imcGest) + '</p></div><div class="text-right"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Diagnostico Actual</p><p class="text-xl font-bold ' + colorGest + ' uppercase tracking-wider">' + diagGest + '</p></div></div><div class="w-full mt-2"><div class="flex justify-between text-[10px] font-bold text-neutral-400 mb-1"><span>Limite Inferior</span><span>Estas al ' + Math.round(porcentajePos) + '% de este rango</span><span>Limite Superior</span></div><div class="w-full h-3 bg-neutral-950 rounded-full overflow-hidden border border-white/5"><div class="h-full bg-rose-400 rounded-full" style="width: ' + porcentajePos + '%;"></div></div></div></div></div><button onclick="switchFormTab(\'datos\', \'emb\')" class="mt-6 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'emb');
}

function calcularIncrementoEmb() {
    const btn = document.querySelector('button[onclick="calcularIncrementoEmb()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const pesoPre = parseFloat(document.getElementById('inc-peso-pre').value);
    const pesoAct = parseFloat(document.getElementById('inc-peso-act').value);
    const semAct = parseInt(document.getElementById('inc-sem-act').value);
    const semProx = parseInt(document.getElementById('inc-sem-prox').value);
    const contentResultados = document.getElementById('content-resultados-emb-inc');
    if(isNaN(pesoPre) || isNaN(pesoAct) || isNaN(semAct) || isNaN(semProx) || !selectedIncValue || !selectedEstadoInc) { alert("Complete todos los campos y seleccione el incremento semanal."); return; }
    if(semProx <= semAct) { alert("La semana de proximo control debe ser mayor a la actual."); return; }
    let incKg = selectedIncValue / 1000;
    let gananciaActual = pesoAct - pesoPre;
    let semanasAlControl = semProx - semAct;
    let subidaEsperada = semanasAlControl * incKg;
    let pesoAlControl = pesoAct + subidaEsperada;
    let semanasA40 = 40 - semAct;
    let pesoA40 = pesoAct + (semanasA40 * incKg);
    let gananciaEsperadaProximo = gananciaActual + subidaEsperada;
    let maxTotal = NutriDatabase.embarazadas.incrementoPeso[selectedEstadoInc].totalMax;
    let warningHtml = '';
    if (gananciaActual > maxTotal) {
        warningHtml = '<div class="bg-red-500/10 border border-red-500/30 p-4 rounded-xl flex items-start gap-3 mt-4 text-left"><i data-lucide="alert-triangle" class="w-5 h-5 text-red-500 shrink-0 mt-0.5"></i><p class="text-sm font-medium text-red-200/90 leading-relaxed"><strong class="text-red-400">Atencion:</strong> La ganancia actual (' + formatResult(gananciaActual) + ' kg) ya ha superado el limite total recomendado de ' + maxTotal + ' kg para todo el embarazo.</p></div>';
    } else if (gananciaEsperadaProximo > maxTotal) {
        warningHtml = '<div class="bg-orange-500/10 border border-orange-500/30 p-4 rounded-xl flex items-start gap-3 mt-4 text-left"><i data-lucide="alert-triangle" class="w-5 h-5 text-orange-500 shrink-0 mt-0.5"></i><p class="text-sm font-medium text-orange-200/90 leading-relaxed"><strong class="text-orange-400">Advertencia:</strong> Para el proximo control la ganancia estimada seria de ' + formatResult(gananciaEsperadaProximo) + ' kg, superando el limite total recomendado de ' + maxTotal + ' kg en <span class="font-bold">' + formatResult(gananciaEsperadaProximo - maxTotal) + ' kg</span>.</p></div>';
    } else {
        warningHtml = '<div class="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl flex items-start gap-3 mt-4 text-left"><i data-lucide="check-circle" class="w-5 h-5 text-emerald-500 shrink-0 mt-0.5"></i><p class="text-sm font-medium text-emerald-200/90 leading-relaxed">La proyeccion de peso se mantiene dentro del limite maximo permitido de ' + maxTotal + ' kg.</p></div>';
    }
    contentResultados.innerHTML = '<div class="w-20 h-20 rounded-full bg-rose-400/20 border-2 border-rose-400 flex items-center justify-center text-rose-400 shadow-[0_0_30px_rgba(251,113,133,0.3)] mb-2"><i data-lucide="trending-up" class="w-10 h-10"></i></div><div class="w-full grid grid-cols-2 gap-4 text-left"><div class="col-span-2 bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Peso Esperado a las 40 Sem.</p><p class="text-3xl font-extrabold text-white">' + formatResult(pesoA40) + ' <span class="text-sm text-rose-400">kg</span></p></div><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Proximo Control (Sem ' + semProx + ')</p><p class="text-2xl font-extrabold text-white">' + formatResult(pesoAlControl) + ' <span class="text-sm text-rose-400">kg</span></p></div><div class="bg-neutral-900/60 p-4 rounded-2xl border border-white/5"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-1">Debera subir</p><p class="text-2xl font-extrabold text-white">' + formatResult(subidaEsperada) + ' <span class="text-sm text-rose-400">kg</span></p></div></div>' + warningHtml + '<button onclick="switchFormTab(\'datos\', \'emb-inc\')" class="mt-6 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); switchFormTab('resultados', 'emb-inc');
}

function calcularCompCorp() {
    const btn = document.querySelector('button[onclick="calcularCompCorp()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const cbCm = parseFloat(document.getElementById('cc-cb').value);
    const pb = parseFloat(document.getElementById('cc-pb').value);
    const pt = parseFloat(document.getElementById('cc-pt').value);
    const contentResultados = document.getElementById('content-resultados-compcorp');
    if(isNaN(cbCm) || isNaN(pb) || isNaN(pt)) { alert("Por favor complete Circunferencia Braquial, Pliegue Bicipital y Pliegue Tricipital."); return; }

    // Convertir CB de cm a mm
    const cbMm = cbCm * 10;

    // 1. CMB = CB(mm) - (π/2)(PT + PB) → mm
    const cmb = cbMm - (Math.PI / 2) * (pt + pb);

    // 2. AMB = CMB² / (4π) → mm²
    const amb = (cmb * cmb) / (4 * Math.PI);

    // 3. ABT = CB(cm)² / (4π) → cm² ... y lo pasamos a mm² (*100) para poder restarlo
    const abt_cm2 = (cbCm * cbCm) / (4 * Math.PI);
    const abt = abt_cm2 * 100;

    // 4. AGB = ABT - AMB → mm²
    const agb = abt - amb;

    const cmbF = formatResult(cmb);
    const ambF = formatResult(amb);
    const abt_cm2F = formatResult(abt_cm2);
    const abtF = formatResult(abt);
    const agbF = formatResult(agb);

    contentResultados.innerHTML = '' +
        '<div class="w-20 h-20 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)] mb-2"><i data-lucide="ruler" class="w-10 h-10"></i></div>' +

        // Datos ingresados
        '<div class="w-full bg-neutral-900/40 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-sm">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-3 border-b border-white/5 pb-2 flex items-center gap-2"><i data-lucide="clipboard-list" class="w-4 h-4"></i>Datos Ingresados</p>' +
        '<div class="grid grid-cols-3 gap-2 text-sm text-white">' +
        '<p><span class="text-neutral-400">CB:</span> ' + cbCm + ' cm</p>' +
        '<p><span class="text-neutral-400">P. Bicip:</span> ' + pb + ' mm</p>' +
        '<p><span class="text-neutral-400">P. Tricip:</span> ' + pt + ' mm</p>' +
        '</div></div>' +

        // CMB
        '<div class="w-full bg-neutral-900/60 p-5 rounded-2xl border border-white/5 text-left relative overflow-hidden">' +
        '<div class="absolute top-0 right-0 bg-[#f59e0b] text-neutral-950 text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest">Paso 1</div>' +
        '<div class="flex items-center justify-between mb-3"><p class="text-[10px] text-[#f59e0b] font-bold uppercase tracking-widest">Circunferencia Muscular Braquial (CMB)</p></div>' +
        '<p class="text-4xl font-extrabold text-white tracking-tighter">' + cmbF + ' <span class="text-lg text-[#f59e0b]">mm</span></p>' +
        '<p class="text-[10px] text-neutral-400 mt-2 font-mono">CB(' + cbMm + ' mm) - (π/2) × (' + pt + ' + ' + pb + ')</p>' +
        '</div>' +

        // AMB
        '<div class="w-full bg-neutral-900/60 p-5 rounded-2xl border border-white/5 text-left relative overflow-hidden">' +
        '<div class="absolute top-0 right-0 bg-[#f59e0b] text-neutral-950 text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest">Paso 2</div>' +
        '<div class="flex items-center justify-between mb-3"><p class="text-[10px] text-[#f59e0b] font-bold uppercase tracking-widest">Área Muscular Braquial (AMB)</p></div>' +
        '<p class="text-4xl font-extrabold text-white tracking-tighter">' + ambF + ' <span class="text-lg text-[#f59e0b]">mm²</span></p>' +
        '<p class="text-[10px] text-neutral-400 mt-2 font-mono">CMB²(' + cmbF + '²) / (4π)</p>' +
        '</div>' +

        // ABT
        '<div class="w-full bg-neutral-900/60 p-5 rounded-2xl border border-white/5 text-left relative overflow-hidden">' +
        '<div class="absolute top-0 right-0 bg-[#f59e0b] text-neutral-950 text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest">Paso 3</div>' +
        '<div class="flex items-center justify-between mb-3"><p class="text-[10px] text-[#f59e0b] font-bold uppercase tracking-widest">Área Braquial Total (ABT)</p></div>' +
        '<p class="text-4xl font-extrabold text-white tracking-tighter">' + abtF + ' <span class="text-lg text-[#f59e0b]">mm²</span></p>' +
        '<p class="text-[10px] text-neutral-400 mt-2 font-mono">CB²(' + cbCm + ' cm)² / (4π) = ' + abt_cm2F + ' cm² (×100 = mm²)</p>' +
        '</div>' +

        // AGB
        '<div class="w-full bg-[#f59e0b]/10 p-5 rounded-2xl border border-[#f59e0b]/30 text-left relative overflow-hidden">' +
        '<div class="absolute top-0 right-0 bg-[#f59e0b] text-neutral-950 text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest">Paso 4</div>' +
        '<div class="flex items-center justify-between mb-3"><p class="text-[10px] text-[#f59e0b] font-bold uppercase tracking-widest">Área Grasa Braquial (AGB)</p></div>' +
        '<p class="text-4xl font-extrabold text-[#f59e0b] tracking-tighter">' + agbF + ' <span class="text-lg">mm²</span></p>' +
        '<p class="text-[10px] text-neutral-400 mt-2 font-mono">ABT(' + abtF + ') - AMB(' + ambF + ')</p>' +
        '</div>' +

        '<button onclick="switchFormTab(\'datos\', \'compcorp\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';

    lucide.createIcons(); switchFormTab('resultados', 'compcorp');
}

function selectIMCAge(type) {
    selectedIMCAge = type;
    const btnAdulto = document.getElementById('btn-imc-adulto');
    const btnMayor = document.getElementById('btn-imc-mayor');
    const activeClass = "bg-[#f59e0b] text-neutral-950 py-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-2 transition-all shadow-md";
    const inactiveClass = "bg-neutral-900/60 text-white hover:bg-white/5 py-4 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-2 transition-all";

    if (type === 'adulto') {
        btnAdulto.className = activeClass;
        btnAdulto.querySelector('span').className = "font-extrabold text-sm tracking-wide uppercase";
        const iconAdulto = btnAdulto.querySelector('svg, i');
        if (iconAdulto) iconAdulto.classList.remove('text-neutral-400');
        
        btnMayor.className = inactiveClass;
        btnMayor.querySelector('span').className = "font-bold text-sm tracking-wide uppercase text-neutral-400";
        const iconMayor = btnMayor.querySelector('svg, i');
        if (iconMayor) iconMayor.classList.add('text-neutral-400');
    } else {
        btnMayor.className = activeClass;
        btnMayor.querySelector('span').className = "font-extrabold text-sm tracking-wide uppercase";
        const iconMayor = btnMayor.querySelector('svg, i');
        if (iconMayor) iconMayor.classList.remove('text-neutral-400');
        
        btnAdulto.className = inactiveClass;
        btnAdulto.querySelector('span').className = "font-bold text-sm tracking-wide uppercase text-neutral-400";
        const iconAdulto = btnAdulto.querySelector('svg, i');
        if (iconAdulto) iconAdulto.classList.add('text-neutral-400');
    }
}

function calcularIMC() {
    const btn = document.querySelector('button[onclick="calcularIMC()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    let talla = parseFloat(document.getElementById('imc-talla').value);
    const peso = parseFloat(document.getElementById('imc-peso').value);
    const contentResultados = document.getElementById('content-resultados-imc');
    
    if(isNaN(talla) || isNaN(peso) || talla <= 0 || peso <= 0) { 
        alert("Por favor ingrese valores validos para talla y peso."); 
        return; 
    }

    // Si el usuario ingresa la talla en cm (ej: 174 en vez de 1.74), la convertimos a metros
    if (talla > 3) {
        talla = talla / 100;
    }

    const imc = peso / (talla * talla);
    const imcF = formatResult(imc);
    
    let grado = "";
    let color = "";
    let icon = "";
    let boundaryWarning = "";

    // Funcion auxiliar para detectar cuando se esta muy cerca de un umbral (diferencia <= 0.2)
    const isClose = (val, target) => Math.abs(val - target) <= 0.2;

    if (selectedIMCAge === 'adulto') {
        if (imc < 18.5) {
            grado = "Bajo peso"; color = "text-blue-400"; icon = "arrow-down-to-line";
            if (isClose(imc, 18.5)) boundaryWarning = "El resultado esta muy cerca del limite de Normopeso (18.5).";
        } else if (imc >= 18.5 && imc <= 24.9) {
            grado = "Normopeso"; color = "text-emerald-400"; icon = "check-circle-2";
            if (isClose(imc, 18.5)) boundaryWarning = "El resultado esta muy cerca del limite de Bajo peso (18.5).";
            if (isClose(imc, 24.9)) boundaryWarning = "El resultado esta muy cerca del limite de Sobrepeso (25.0).";
        } else if (imc >= 25 && imc <= 29.9) {
            grado = "Sobrepeso"; color = "text-yellow-400"; icon = "alert-triangle";
            if (isClose(imc, 25)) boundaryWarning = "El resultado esta muy cerca del limite de Normopeso (24.9).";
            if (isClose(imc, 29.9)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad 1 (30.0).";
        } else if (imc >= 30 && imc <= 34.9) {
            grado = "Obesidad 1"; color = "text-orange-500"; icon = "alert-circle";
            if (isClose(imc, 30)) boundaryWarning = "El resultado esta muy cerca del limite de Sobrepeso (29.9).";
            if (isClose(imc, 34.9)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad 2 (35.0).";
        } else if (imc >= 35 && imc <= 39.9) {
            grado = "Obesidad 2"; color = "text-rose-500"; icon = "alert-octagon";
            if (isClose(imc, 35)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad 1 (34.9).";
            if (isClose(imc, 39.9)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad 3 (40.0).";
        } else {
            grado = "Obesidad 3"; color = "text-red-600"; icon = "x-octagon";
            if (isClose(imc, 40)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad 2 (39.9).";
        }
    } else {
        // Adulto Mayor >65
        if (imc < 23) {
            grado = "Bajo peso"; color = "text-blue-400"; icon = "arrow-down-to-line";
            if (isClose(imc, 23)) boundaryWarning = "El resultado esta muy cerca del limite de Normopeso (23.0).";
        } else if (imc >= 23 && imc <= 27.9) {
            grado = "Normopeso"; color = "text-emerald-400"; icon = "check-circle-2";
            if (isClose(imc, 23)) boundaryWarning = "El resultado esta muy cerca del limite de Bajo peso (23.0).";
            if (isClose(imc, 27.9)) boundaryWarning = "El resultado esta muy cerca del limite de Sobrepeso (28.0).";
        } else if (imc >= 28 && imc <= 31.9) {
            grado = "Sobrepeso"; color = "text-yellow-400"; icon = "alert-triangle";
            if (isClose(imc, 28)) boundaryWarning = "El resultado esta muy cerca del limite de Normopeso (27.9).";
            if (isClose(imc, 31.9)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad (32.0).";
        } else if (imc >= 32 && imc <= 39.9) {
            // Evaluated >32 up to 39.9
            grado = "Obesidad"; color = "text-orange-500"; icon = "alert-circle";
            if (isClose(imc, 32)) boundaryWarning = "El resultado esta muy cerca del limite de Sobrepeso (31.9).";
            if (isClose(imc, 39.9)) boundaryWarning = "El resultado esta muy cerca del limite de Obesidad 2/3 (≥40).";
        } else {
            // >= 40
            grado = "Obesidad"; color = "text-rose-500"; icon = "alert-octagon";
            if (isClose(imc, 40)) boundaryWarning = "El resultado esta muy cerca del limite inferior de Obesidad (39.9).";
        }
    }

    let warningHtml = "";
    if (boundaryWarning) {
        warningHtml = '<div class="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl flex items-start gap-3 mt-4 text-left w-full"><i data-lucide="info" class="w-5 h-5 text-amber-500 shrink-0 mt-0.5"></i><p class="text-sm font-medium text-amber-200/90 leading-relaxed">' + boundaryWarning + '</p></div>';
    }

    contentResultados.innerHTML = '' +
        '<div class="w-24 h-24 rounded-full bg-neutral-900/60 border border-white/10 flex items-center justify-center shadow-lg mb-2 relative"><div class="absolute inset-0 rounded-full opacity-20 ' + color.replace('text-', 'bg-') + ' blur-xl"></div><i data-lucide="' + icon + '" class="w-12 h-12 ' + color + ' relative z-10"></i></div>' +
        '<h3 class="text-4xl font-black tracking-tighter text-white mt-4">' + imcF + '</h3>' +
        '<p class="text-lg font-bold ' + color + ' uppercase tracking-widest mt-1">' + grado + '</p>' +
        '<div class="w-full bg-neutral-900/40 border border-white/5 rounded-[1.5rem] p-4 text-left backdrop-blur-sm mt-6">' +
        '<p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-3 border-b border-white/5 pb-2 flex items-center gap-2"><i data-lucide="clipboard-list" class="w-4 h-4"></i>Datos Evaluados</p>' +
        '<div class="grid grid-cols-2 gap-4 text-sm text-white">' +
        '<p><span class="text-neutral-400">Tipo:</span> ' + (selectedIMCAge === 'adulto' ? 'Adulto' : 'Persona Mayor') + '</p>' +
        '<p><span class="text-neutral-400">Peso:</span> ' + peso + ' kg</p>' +
        '<p class="col-span-2"><span class="text-neutral-400">Talla:</span> ' + talla + ' m</p>' +
        '</div></div>' +
        warningHtml +
        '<button onclick="switchFormTab(\'datos\', \'imc\')" class="mt-6 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';

    lucide.createIcons(); 
    switchFormTab('resultados', 'imc');
}

function calcularPesoAjustado() {
    const btn = document.querySelector('button[onclick="calcularPesoAjustado()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const pesoActual = parseFloat(document.getElementById('pa-peso-actual').value);
    const pesoIdeal = parseFloat(document.getElementById('pa-peso-ideal').value);
    const contentResultados = document.getElementById('content-resultados-peso-ajustado');
    
    if(isNaN(pesoActual) || isNaN(pesoIdeal)) { alert("Por favor complete Peso Actual y Peso Ideal."); return; }
    
    const pesoAjustado = pesoIdeal + ((pesoActual - pesoIdeal) * 0.25);
    const resFormateado = formatResult(pesoAjustado);
    const formulaStr = pesoIdeal + ' + [(' + pesoActual + ' - ' + pesoIdeal + ') x 0.25]';
    
    contentResultados.innerHTML = '<div class="w-24 h-24 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)]"><i data-lucide="check" class="w-12 h-12"></i></div><div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">Peso Ajustado</h3><p class="text-6xl font-extrabold text-white tracking-tighter">' + resFormateado + '</p><p class="text-lg text-[#f59e0b] font-bold mt-2">KG</p></div><div class="w-full mt-4 bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Formula Utilizada</p><p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + '</span></p></div><button onclick="switchFormTab(\'datos\', \'peso-ajustado\')" class="mt-4 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); 
    switchFormTab('resultados', 'peso-ajustado');
}

function calcularPerdidaPeso() {
    const btn = document.querySelector('button[onclick="calcularPerdidaPeso()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    const pesoHabitual = parseFloat(document.getElementById('pp-peso-habitual').value);
    const pesoActual = parseFloat(document.getElementById('pp-peso-actual').value);
    const contentResultados = document.getElementById('content-resultados-perdida-peso');
    
    if(isNaN(pesoHabitual) || isNaN(pesoActual) || !selectedPPTiempo) { alert("Por favor complete Peso Habitual, Peso Actual y seleccione el Tiempo."); return; }
    
    const pp = ((pesoHabitual - pesoActual) / pesoHabitual) * 100;
    const resFormateado = formatResult(pp);
    const formulaStr = '((' + pesoHabitual + ' - ' + pesoActual + ') / ' + pesoHabitual + ') x 100';
    
    let color = "text-emerald-400";
    let icon = "check-circle-2";
    let evaluacion = "Perdida No Significativa";
    
    // Limits
    let limSig = 0;
    let limSev = 0;
    let labelTiempo = "";
    
    if (selectedPPTiempo === '1_mes') { limSig = 5; labelTiempo = "1 mes"; }
    else if (selectedPPTiempo === '2_meses') { limSig = 6.25; labelTiempo = "2 meses"; }
    else if (selectedPPTiempo === '3_meses') { limSig = 7.5; labelTiempo = "3 meses"; }
    else if (selectedPPTiempo === '4_meses') { limSig = 8.33; labelTiempo = "4 meses"; }
    else if (selectedPPTiempo === '5_meses') { limSig = 9.17; labelTiempo = "5 meses"; }
    else if (selectedPPTiempo === '6_meses') { limSig = 10; labelTiempo = "6 meses"; }
    
    // Evaluation 
    if (pp < limSig && pp >= 0) {
        evaluacion = "Perdida No Significativa";
        color = "text-emerald-400";
        icon = "activity";
    } else if (pp === limSig || (pp > limSig && pp <= limSig + 0.1)) {
        evaluacion = "Perdida Significativa";
        color = "text-yellow-400";
        icon = "alert-triangle";
    } else if (pp > limSig) {
        evaluacion = "Perdida Severa";
        color = "text-rose-500";
        icon = "alert-octagon";
    } else {
        evaluacion = "Ganancia de Peso";
        color = "text-blue-400";
        icon = "trending-up";
    }

    contentResultados.innerHTML = '' +
        '<div class="w-24 h-24 rounded-full bg-neutral-900/60 border border-white/10 flex items-center justify-center shadow-lg mb-2 relative"><div class="absolute inset-0 rounded-full opacity-20 ' + color.replace('text-', 'bg-') + ' blur-xl"></div><i data-lucide="' + icon + '" class="w-12 h-12 ' + color + ' relative z-10"></i></div>' +
        '<h3 class="text-5xl font-black tracking-tighter text-white mt-4">' + resFormateado + '%</h3>' +
        '<p class="text-lg font-bold ' + color + ' uppercase tracking-widest mt-2">' + evaluacion + '</p>' +
        '<p class="text-sm text-neutral-400 mt-1 uppercase tracking-widest font-bold">Tiempo: ' + labelTiempo + '</p>' +
        '<div class="w-full mt-6 bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Formula Utilizada (%PP)</p><p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + '</span></p></div>' +
        '<button onclick="switchFormTab(\'datos\', \'perdida-peso\')" class="mt-6 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); 
    switchFormTab('resultados', 'perdida-peso');
}

function calcularTallaEstimada() {
    const btn = document.querySelector('button[onclick="calcularTallaEstimada()"]');
    if (btn) { btn.classList.add('scale-95'); setTimeout(() => { btn.classList.remove('scale-95'); }, 150); }
    
    const car = parseFloat(document.getElementById('test-car').value);
    const edad = parseInt(document.getElementById('test-edad').value);
    const contentResultados = document.getElementById('content-resultados-talla-est');
    
    if(isNaN(car) || isNaN(edad)) { alert("Por favor complete CAR y Edad."); return; }
    if(edad < 6 || edad > 80) { alert("La edad debe estar entre 6 y 80 anos para esta formula."); return; }
    
    let talla = 0;
    let error = 0;
    let formulaStr = "";
    
    if (currentGenderTallaEst === 'hombre') {
        if (edad >= 6 && edad <= 18) {
            talla = (car * 2.22) + 40.54;
            error = 8.42;
            formulaStr = "(" + car + " x 2.22) + 40.54";
        } else if (edad >= 19 && edad <= 59) {
            talla = (car * 1.88) + 71.85;
            error = 7.94;
            formulaStr = "(" + car + " x 1.88) + 71.85";
        } else { // 60-80
            talla = (car * 2.08) + 59.01;
            error = 7.77;
            formulaStr = "(" + car + " x 2.08) + 59.01";
        }
    } else { // mujer
        if (edad >= 6 && edad <= 18) {
            talla = (car * 2.15) + 43.21;
            error = 7.79;
            formulaStr = "(" + car + " x 2.15) + 43.21";
        } else if (edad >= 19 && edad <= 59) {
            talla = (car * 1.86) - (edad * 0.05) + 70.25;
            error = 7.20;
            formulaStr = "(" + car + " x 1.86) - (" + edad + " x 0.05) + 70.25";
        } else { // 60-80
            talla = (car * 1.91) - (edad * 0.17) + 75;
            error = 8.82;
            formulaStr = "(" + car + " x 1.91) - (" + edad + " x 0.17) + 75";
        }
    }
    
    const resFormateado = formatResult(talla);
    const sexoLabel = currentGenderTallaEst === 'hombre' ? 'Hombre' : 'Mujer';
    
    contentResultados.innerHTML = '' +
        '<div class="w-24 h-24 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b] flex items-center justify-center text-[#f59e0b] shadow-[0_0_30px_rgba(245,158,11,0.3)]"><i data-lucide="check" class="w-12 h-12"></i></div>' +
        '<div><h3 class="text-xl font-bold text-neutral-400 mb-2 uppercase tracking-widest">Talla Estimada</h3>' +
        '<p class="text-6xl font-extrabold text-white tracking-tighter">' + resFormateado + '</p>' +
        '<p class="text-lg text-[#f59e0b] font-bold mt-2">CM</p></div>' +
        '<div class="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl flex items-start gap-3 mt-4 text-left w-full"><i data-lucide="info" class="w-5 h-5 text-amber-500 shrink-0 mt-0.5"></i><p class="text-sm font-medium text-amber-200/90 leading-relaxed">El valor calculado tiene un margen de error de <strong>&plusmn;' + error + ' cm</strong> segun la poblacion estudiada.</p></div>' +
        '<div class="w-full mt-4 bg-neutral-900/60 border border-white/5 rounded-[1.5rem] p-5 text-left backdrop-blur-md"><p class="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><i data-lucide="info" class="w-4 h-4"></i> Formula Utilizada (' + sexoLabel + ')</p><p class="text-sm font-mono text-neutral-300 bg-black/40 p-3 rounded-xl overflow-x-auto whitespace-nowrap"><span class="text-[#f59e0b]">' + formulaStr + '</span></p></div>' +
        '<button onclick="switchFormTab(\'datos\', \'talla-est\')" class="mt-6 px-8 py-3 rounded-full border border-white/20 text-white font-bold hover:bg-white/10 transition-colors focus:outline-none w-full">VOLVER A DATOS</button>';
    lucide.createIcons(); 
    switchFormTab('resultados', 'talla-est');
}
