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

    // Print Feature with Grid Slots
    const printSlotGrid = document.getElementById('print-slot-grid');
    if (printSlotGrid) {
        for (let i = 0; i < 16; i++) {
            const btn = document.createElement('button');
            btn.className = "aspect-[1/1.414] bg-slate-200 dark:bg-zinc-700 hover:bg-amber-500 hover:text-white rounded border border-slate-300 dark:border-zinc-600 flex items-center justify-center text-xs font-bold transition-colors";
            btn.innerText = i + 1;
            btn.onclick = () => executePrint(i);
            printSlotGrid.appendChild(btn);
        }
    }

    const modalPrintSlots = document.getElementById('modal-print-slots');
    const btnClosePrint = document.getElementById('btn-close-print');
    const modalOverlayPrint = document.getElementById('modal-overlay-print');

    const closePrintSlots = () => {
        if (!modalPrintSlots) return;
        modalPrintSlots.querySelector('.glass').classList.remove('modal-enter-active');
        modalPrintSlots.querySelector('.glass').classList.add('modal-exit-active');
        setTimeout(() => {
            modalPrintSlots.classList.add('hidden');
        }, 150);
    };

    if (btnClosePrint) btnClosePrint.addEventListener('click', closePrintSlots);
    if (modalOverlayPrint) modalOverlayPrint.addEventListener('click', closePrintSlots);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalPrintSlots && !modalPrintSlots.classList.contains('hidden')) {
            closePrintSlots();
        }
    });

    window.printEstimate = function() {
        if (currentMode !== 1 || !modalPrintSlots) return;
        
        modalPrintSlots.classList.remove('hidden');
        modalPrintSlots.querySelector('.glass').classList.remove('modal-exit-active');
        setTimeout(() => {
            modalPrintSlots.querySelector('.glass').classList.add('modal-enter-active');
        }, 10);
    };

    window.executePrint = function(slotIndex) {
        const rate = getNum(inGoldRate);
        const weight = getNum(inWeight);
        const makingCharge = getNum(inMakingCharges);
        const otherCharge = getNum(inOtherCharges);

        const res = calculateTotal({ rate, weight, makingCharge, makingChargeType, otherCharge, gstRate });

        document.getElementById('print-rate').innerText = formatRupee(rate);
        document.getElementById('print-weight').innerText = weight + " g";
        document.getElementById('print-gold-value').innerText = formatRupee(res.goldValue);
        document.getElementById('print-making').innerText = formatRupee(res.makingValue);
        document.getElementById('print-other').innerText = formatRupee(otherCharge);
        document.getElementById('print-subtotal').innerText = formatRupee(res.preGst);
        document.getElementById('print-gst-rate-val').innerText = gstRate;
        document.getElementById('print-gst').innerText = formatRupee(res.gstValue);
        document.getElementById('print-grand').innerText = formatRupee(res.grandTotal);

        // Calculate positioning for 1/16th A4 (4x4 grid) using percentages
        // This adapts perfectly to whatever safe printable area iOS Safari provides
        const col = slotIndex % 4;
        const row = Math.floor(slotIndex / 4);
        
        const left = col * 25;
        const top = row * 25;

        const receipt = document.getElementById('print-receipt');
        receipt.style.left = left + '%';
        receipt.style.top = top + '%';

        closePrintSlots();
        
        setTimeout(() => {
            window.print();
        }, 200);
    };

    // Initialize initial state
    updateCalculations();
});
