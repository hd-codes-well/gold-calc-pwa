// js/calculator.js

/**
 * Calculates Mode 1: Standard Total
 */
function calculateTotal({ rate, weight, makingCharge, makingChargeType, otherCharge, gstRate = 3 }) {
    const goldValue = rate * weight;
    let makingValue = 0;

    if (makingChargeType === 'percent') {
        makingValue = goldValue * (makingCharge / 100);
    } else if (makingChargeType === 'pergram') {
        makingValue = weight * makingCharge;
    } else if (makingChargeType === 'flat') {
        makingValue = makingCharge;
    }

    const preGst = goldValue + makingValue + otherCharge;
    const gstValue = preGst * (gstRate / 100);
    const grandTotal = preGst + gstValue;

    return {
        goldValue,
        makingValue,
        preGst,
        gstValue,
        grandTotal
    };
}

/**
 * Calculates Mode 2: Find Rate
 */
function findRate({ grandTotal, weight, makingCharge, makingChargeType, otherCharge, gstRate = 3 }) {
    const preGst = grandTotal / (1 + (gstRate / 100));
    let goldValue = 0;
    let makingValue = 0;

    if (makingChargeType === 'percent') {
        // preGst = goldValue + (goldValue * makingCharge/100) + otherCharge
        // preGst - otherCharge = goldValue * (1 + makingCharge/100)
        goldValue = (preGst - otherCharge) / (1 + (makingCharge / 100));
        makingValue = goldValue * (makingCharge / 100);
    } else {
        if (makingChargeType === 'pergram') {
            makingValue = weight * makingCharge;
        } else if (makingChargeType === 'flat') {
            makingValue = makingCharge;
        }
        goldValue = preGst - makingValue - otherCharge;
    }

    const rate = weight > 0 ? goldValue / weight : 0;

    return {
        preGst,
        goldValue,
        makingValue,
        rate
    };
}

/**
 * Calculates Mode 3: Find Making Charges
 */
function findMakingCharges({ grandTotal, rate, weight, otherCharge, gstRate = 3 }) {
    const preGst = grandTotal / (1 + (gstRate / 100));
    const goldValue = rate * weight;
    const makingValue = preGst - goldValue - otherCharge;
    
    const impliedMakingFlat = makingValue;
    const impliedMakingPercent = goldValue > 0 ? (makingValue / goldValue) * 100 : 0;

    return {
        preGst,
        goldValue,
        impliedMakingFlat,
        impliedMakingPercent
    };
}

// Export for testing in Node environment, or attach to window in browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calculateTotal, findRate, findMakingCharges };
}
