// js/ui.js

document.addEventListener('DOMContentLoaded', () => {
    // State
    let currentMode = 1;
    let makingChargeType = 'percent'; // 'percent', 'pergram', 'flat'
    let gstRate = 3; // Fixed 3% for V1

    // Input Elements
    const inGrandTotal = document.getElementById('in-grand-total');
    const inGoldRate = document.getElementById('in-gold-rate');
    const inWeight = document.getElementById('in-weight');
    const inMakingCharges = document.getElementById('in-making-charges');
    const inOtherCharges = document.getElementById('in-other-charges');
    const inputs = [inGrandTotal, inGoldRate, inWeight, inMakingCharges, inOtherCharges];

    // Making Charge Toggles
    const btnPercent = document.getElementById('btn-mc-percent');
    const btnPerGram = document.getElementById('btn-mc-pergram');
    const btnFlat = document.getElementById('btn-mc-flat');
    const mcUnit = document.getElementById('mc-unit');

    // Tab Buttons
    const tabMode1 = document.getElementById('tab-mode1');
    const tabMode2 = document.getElementById('tab-mode2');
    const tabMode3 = document.getElementById('tab-mode3');

    // Settings Elements
    const btnSettings = document.getElementById('btn-settings');
    const btnCloseSettings = document.getElementById('btn-close-settings');
    const btnSaveSettings = document.getElementById('btn-save-settings');
    const modalSettings = document.getElementById('modal-settings');
    const modalOverlay = document.getElementById('modal-overlay');
    const inGstRate = document.getElementById('in-gst-rate');
    const outM1GstRate = document.getElementById('out-m1-gst-rate');
    const gstWarning = document.getElementById('gst-warning');

    // Number Parsing Helper
    const getNum = (el) => parseFloat(el.value) || 0;

    // Formatting Helpers
    const formatRupee = (num) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(num);
    const formatDec = (num) => new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

    // Update the UI Calculations
    function updateCalculations() {
        const grandTotal = getNum(inGrandTotal);
        const rate = getNum(inGoldRate);
        const weight = getNum(inWeight);
        const makingCharge = getNum(inMakingCharges);
        const otherCharge = getNum(inOtherCharges);

        outM1GstRate.innerText = gstRate;

        // Toggle GST Warning Banner
        if (gstRate !== 3) {
            gstWarning.classList.remove('hidden');
        } else {
            gstWarning.classList.add('hidden');
        }

        if (currentMode === 1) {
            const res = calculateTotal({ rate, weight, makingCharge, makingChargeType, otherCharge, gstRate });
            document.getElementById('out-m1-gold').innerText = formatRupee(res.goldValue);
            document.getElementById('out-m1-making').innerText = '+ ' + formatRupee(res.makingValue);
            document.getElementById('out-m1-other').innerText = '+ ' + formatRupee(otherCharge);
            document.getElementById('out-m1-subtotal').innerText = formatRupee(res.preGst);
            document.getElementById('out-m1-gst').innerText = '+ ' + formatRupee(res.gstValue);
            document.getElementById('out-m1-grand').innerText = formatRupee(res.grandTotal);
        } else if (currentMode === 2) {
            const res = findRate({ grandTotal, weight, makingCharge, makingChargeType, otherCharge, gstRate });
            document.getElementById('out-m2-pregst').innerText = formatRupee(res.preGst);
            document.getElementById('out-m2-minus-making').innerText = '- ' + formatRupee(res.makingValue);
            document.getElementById('out-m2-minus-other').innerText = '- ' + formatRupee(otherCharge);
            document.getElementById('out-m2-implied-gold').innerText = formatRupee(res.goldValue);
            document.getElementById('out-m2-rate').innerText = formatRupee(res.rate);
        } else if (currentMode === 3) {
            const res = findMakingCharges({ grandTotal, rate, weight, otherCharge, gstRate });
            document.getElementById('out-m3-pregst').innerText = formatRupee(res.preGst);
            document.getElementById('out-m3-minus-gold').innerText = '- ' + formatRupee(res.goldValue);
            document.getElementById('out-m3-minus-other').innerText = '- ' + formatRupee(otherCharge);
            document.getElementById('out-m3-making-flat').innerText = formatRupee(res.impliedMakingFlat);
            document.getElementById('out-m3-making-percent').innerText = formatDec(res.impliedMakingPercent) + '%';
        }
    }

    // Set Making Charge Toggle logic
    function setMakingChargeType(type) {
        makingChargeType = type;
        
        const inactiveClass = "px-3 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white transition-colors";
        const activeClass = "px-3 py-1 text-[11px] font-bold bg-[#F2F2F7] dark:bg-zinc-700 text-slate-800 dark:text-white rounded shadow-sm";

        btnPercent.className = type === 'percent' ? activeClass : inactiveClass;
        btnPerGram.className = type === 'pergram' ? activeClass : inactiveClass;
        btnFlat.className = type === 'flat' ? activeClass : inactiveClass;

        if(type === 'percent') mcUnit.innerText = '%';
        else if(type === 'pergram') mcUnit.innerText = '₹/g';
        else mcUnit.innerText = '₹';

        updateCalculations();
    }

    // Switch Application Modes
    function switchMode(mode) {
        currentMode = mode;

        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.className = "tab-btn flex-1 py-1.5 px-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white whitespace-nowrap transition-all";
        });
        
        const activeClass = "tab-btn flex-1 py-1.5 px-2 bg-[#F2F2F7] dark:bg-zinc-700 shadow-sm text-xs font-bold text-slate-800 dark:text-white rounded-[8px] whitespace-nowrap transition-all";
        document.getElementById(`tab-mode${mode}`).className = activeClass;

        ['grand-total', 'gold-rate', 'weight', 'making-charges', 'other-charges'].forEach(id => {
            document.getElementById(`wrap-${id}`).classList.add('hidden');
        });
        ['mode1', 'mode2', 'mode3'].forEach(id => {
            document.getElementById(`footer-${id}`).classList.replace('block', 'hidden');
        });

        document.getElementById(`footer-mode${mode}`).classList.replace('hidden', 'block');

        if (mode === 1) { 
            document.getElementById('wrap-gold-rate').classList.remove('hidden');
            document.getElementById('wrap-weight').classList.remove('hidden');
            document.getElementById('wrap-making-charges').classList.remove('hidden');
            document.getElementById('wrap-other-charges').classList.remove('hidden');
        } else if (mode === 2) { 
            document.getElementById('wrap-grand-total').classList.remove('hidden');
            document.getElementById('wrap-weight').classList.remove('hidden');
            document.getElementById('wrap-making-charges').classList.remove('hidden');
            document.getElementById('wrap-other-charges').classList.remove('hidden');
        } else if (mode === 3) { 
            document.getElementById('wrap-grand-total').classList.remove('hidden');
            document.getElementById('wrap-gold-rate').classList.remove('hidden');
            document.getElementById('wrap-weight').classList.remove('hidden');
            document.getElementById('wrap-other-charges').classList.remove('hidden');
        }

        updateCalculations();
    }

    // Bind Event Listeners
    inputs.forEach(input => input.addEventListener('input', updateCalculations));
    
    btnPercent.addEventListener('click', () => setMakingChargeType('percent'));
    btnPerGram.addEventListener('click', () => setMakingChargeType('pergram'));
    btnFlat.addEventListener('click', () => setMakingChargeType('flat'));

    tabMode1.addEventListener('click', () => switchMode(1));
    tabMode2.addEventListener('click', () => switchMode(2));
    tabMode3.addEventListener('click', () => switchMode(3));

    // Settings Modal Logic
    const openSettings = () => {
        modalSettings.classList.remove('hidden');
        // Add active classes for animation immediately
        const modalInner = modalSettings.querySelector('.modal-enter');
        if(modalInner) {
            modalInner.classList.remove('modal-exit-active');
            modalInner.classList.add('modal-enter-active');
        }
        inGstRate.value = gstRate;
    };
    const closeSettings = () => {
        const modalInner = modalSettings.querySelector('.modal-enter');
        if(modalInner) {
            modalInner.classList.remove('modal-enter-active');
            modalInner.classList.add('modal-exit-active');
        }
        setTimeout(() => {
            modalSettings.classList.add('hidden');
        }, 150); // wait for exit animation
    };

    btnSettings.addEventListener('click', openSettings);
    btnCloseSettings.addEventListener('click', closeSettings);
    modalOverlay.addEventListener('click', closeSettings);
    btnSaveSettings.addEventListener('click', () => {
        const newRate = parseFloat(inGstRate.value);
        if (!isNaN(newRate) && newRate >= 0) {
            gstRate = newRate;
            updateCalculations();
        }
        closeSettings();
    });

    // Initialize initial state
    updateCalculations();
});
