// tests/calculator.test.js
const { calculateTotal, findRate, findMakingCharges } = require('../js/calculator');

// Helper to round to 2 decimals for floating point comparisons
const round2 = (num) => Math.round(num * 100) / 100;

describe('Calculator Engine', () => {
    
    describe('Mode 1: Calculate Total', () => {
        it('calculates correctly with percentage making charge', () => {
            const res = calculateTotal({ rate: 7000, weight: 10, makingCharge: 10, makingChargeType: 'percent', otherCharge: 50, gstRate: 3 });
            // Gold = 70000, Making = 7000, Other = 50 -> preGst = 77050
            // GST = 2311.5, Grand = 79361.5
            expect(round2(res.goldValue)).toBe(70000);
            expect(round2(res.makingValue)).toBe(7000);
            expect(round2(res.preGst)).toBe(77050);
            expect(round2(res.gstValue)).toBe(2311.50);
            expect(round2(res.grandTotal)).toBe(79361.50);
        });

        it('calculates correctly with per gram making charge', () => {
            const res = calculateTotal({ rate: 7000, weight: 10, makingCharge: 500, makingChargeType: 'pergram', otherCharge: 50, gstRate: 3 });
            // Gold = 70000, Making = 5000, Other = 50 -> preGst = 75050
            // GST = 2251.5, Grand = 77301.5
            expect(round2(res.makingValue)).toBe(5000);
            expect(round2(res.grandTotal)).toBe(77301.50);
        });

        it('calculates correctly with flat making charge', () => {
            const res = calculateTotal({ rate: 7000, weight: 10, makingCharge: 2000, makingChargeType: 'flat', otherCharge: 50, gstRate: 3 });
            // Gold = 70000, Making = 2000, Other = 50 -> preGst = 72050
            // GST = 2161.5, Grand = 74211.5
            expect(round2(res.makingValue)).toBe(2000);
            expect(round2(res.grandTotal)).toBe(74211.50);
        });
    });

    describe('Mode 2: Find Rate', () => {
        it('back-calculates rate with percentage making charge', () => {
            // Using reverse of Mode 1 test 1 (GrandTotal = 79361.5)
            const res = findRate({ grandTotal: 79361.5, weight: 10, makingCharge: 10, makingChargeType: 'percent', otherCharge: 50, gstRate: 3 });
            expect(round2(res.preGst)).toBe(77050);
            expect(round2(res.goldValue)).toBe(70000);
            expect(round2(res.rate)).toBe(7000);
        });

        it('back-calculates rate with per gram making charge', () => {
            // Using reverse of Mode 1 test 2 (GrandTotal = 77301.5)
            const res = findRate({ grandTotal: 77301.5, weight: 10, makingCharge: 500, makingChargeType: 'pergram', otherCharge: 50, gstRate: 3 });
            expect(round2(res.goldValue)).toBe(70000);
            expect(round2(res.rate)).toBe(7000);
        });
        
        it('back-calculates rate with flat making charge', () => {
            // Using reverse of Mode 1 test 3 (GrandTotal = 74211.5)
            const res = findRate({ grandTotal: 74211.5, weight: 10, makingCharge: 2000, makingChargeType: 'flat', otherCharge: 50, gstRate: 3 });
            expect(round2(res.goldValue)).toBe(70000);
            expect(round2(res.rate)).toBe(7000);
        });
    });

    describe('Mode 3: Find Making Charges', () => {
        it('back-calculates making charges correctly', () => {
            // Using reverse of Mode 1 test 1 (GrandTotal = 79361.5, Gold = 70000)
            const res = findMakingCharges({ grandTotal: 79361.5, rate: 7000, weight: 10, otherCharge: 50, gstRate: 3 });
            expect(round2(res.preGst)).toBe(77050);
            expect(round2(res.goldValue)).toBe(70000);
            expect(round2(res.impliedMakingFlat)).toBe(7000);
            expect(round2(res.impliedMakingPercent)).toBe(10.00);
        });
        
        it('handles zero values safely to prevent NaN/Infinity', () => {
            // Edge case: Gold Rate is 0, trying to find making charges
            const res = findMakingCharges({ grandTotal: 1030, rate: 0, weight: 10, otherCharge: 0, gstRate: 3 });
            // PreGst = 1000, GoldValue = 0, MakingValue = 1000
            expect(round2(res.impliedMakingFlat)).toBe(1000);
            expect(round2(res.impliedMakingPercent)).toBe(0); // Should fallback to 0 instead of Infinity
        });
    });
});
