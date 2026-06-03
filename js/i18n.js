// js/i18n.js
const i18nDictionary = {
    en: {
        modeTotal: "Calculate Total", modeRate: "Find Rate", modeCharges: "Find Charges",
        finalBill: "Final Bill Amount", goldRate: "Gold Rate (per gram)", weight: "Weight", grams: "grams",
        makingCharges: "Making Charges", flatRs: "Flat ₹", otherCharges: "Other Charges (Hallmark etc.)",
        goldValue: "Gold Value", subtotal: "Subtotal", grandTotal: "Grand Total",
        preGst: "Back-calculated Pre-GST Subtotal", minusMaking: "Minus Making Charges", minusOther: "Minus Other Charges",
        impliedGoldValue: "Implied Gold Value", impliedGoldRate: "Implied Gold Rate", perGram: "Per gram",
        minusGold: "Minus Gold Value", impliedMaking: "Implied Making Charges", flatOrPerc: "Flat Amount | Percentage",
        settingsTitle: "Settings", gstRateLabel: "GST Rate (%)", gstHelp: "Standard GST on gold jewelry in India is 3%. Only change this if tax laws update.", saveBtn: "Save Changes", gstLabel: "GST",
        gstWarning: "Note: GST is modified from the standard 3%",
        printEstimate: "Print Estimate", estimateTitle: "Price Estimate", dateLabel: "Date"
    },
    hi: {
        modeTotal: "कुल हिसाब", modeRate: "भाव निकालें", modeCharges: "बनवाई निकालें",
        finalBill: "अंतिम बिल राशि", goldRate: "सोने का भाव (प्रति ग्राम)", weight: "वज़न", grams: "ग्राम",
        makingCharges: "बनवाई (मजूरी)", flatRs: "निश्चित ₹", otherCharges: "अन्य शुल्क (हॉलमार्क आदि)",
        goldValue: "सोने का मूल्य", subtotal: "कुल योग", grandTotal: "कुल राशि",
        preGst: "GST से पहले की राशि", minusMaking: "माइनस बनवाई", minusOther: "माइनस अन्य शुल्क",
        impliedGoldValue: "अनुमानित सोने का मूल्य", impliedGoldRate: "अनुमानित सोने का भाव", perGram: "प्रति ग्राम",
        minusGold: "माइनस सोने का मूल्य", impliedMaking: "अनुमानित बनवाई", flatOrPerc: "निश्चित राशि | प्रतिशत",
        settingsTitle: "सेटिंग्स", gstRateLabel: "जीएसटी दर (%)", gstHelp: "भारत में सोने पर मानक जीएसटी 3% है। टैक्स कानून बदलने पर ही इसे बदलें।", saveBtn: "सुरक्षित करें", gstLabel: "जीएसटी",
        gstWarning: "ध्यान दें: जीएसटी मानक 3% से बदल दिया गया है",
        printEstimate: "अनुमान प्रिंट करें", estimateTitle: "मूल्य अनुमान", dateLabel: "तारीख"
    },
    gu: {
        modeTotal: "કુલ હિસાબ", modeRate: "ભાવ શોધો", modeCharges: "ઘડાઈ શોધો",
        finalBill: "અંતિમ બિલ રકમ", goldRate: "સોનાનો ભાવ (પ્રતિ ગ્રામ)", weight: "વજન", grams: "ગ્રામ",
        makingCharges: "ઘડાઈ (મજૂરી)", flatRs: "ફિક્સ ₹", otherCharges: "અન્ય ચાર્જ (હોલમાર્ક વગેરે)",
        goldValue: "સોનાની કિંમત", subtotal: "કુલ રકમ", grandTotal: "ગ્રાન્ડ ટોટલ",
        preGst: "GST પહેલાંની રકમ", minusMaking: "બાદ ઘડાઈ", minusOther: "બાદ અન્ય ચાર્જ",
        impliedGoldValue: "અંદાજિત સોનાની કિંમત", impliedGoldRate: "અંદાજિત સોનાનો ભાવ", perGram: "પ્રતિ ગ્રામ",
        minusGold: "બાદ સોનાની કિંમત", impliedMaking: "અંદાજિત ઘડાઈ", flatOrPerc: "ફિક્સ રકમ | ટકાવારી",
        settingsTitle: "સેટિંગ્સ", gstRateLabel: "જીએસટી દર (%)", gstHelp: "ભારતમાં સોના પર માનક જીએસટી 3% છે. જો ટેક્સ કાયદા બદલાય તો જ આ બદલો.", saveBtn: "સાચવો", gstLabel: "જીએસટી",
        gstWarning: "નોંધ: જીએસટી માનક 3% થી બદલવામાં આવ્યો છે",
        printEstimate: "અંદાજ પ્રિન્ટ કરો", estimateTitle: "કિંમત અંદાજ", dateLabel: "તારીખ"
    }
};

function changeLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18nDictionary[lang] && i18nDictionary[lang][key]) {
            el.innerText = i18nDictionary[lang][key];
        }
    });
}

// Export to window for global access
window.changeLanguage = changeLanguage;
