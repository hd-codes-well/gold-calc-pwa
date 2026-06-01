# Product Requirements Document (PRD): Gold Ornament Calculator PWA

## 1. Overview
**Product Name:** Gold Calculator
**Platform:** Progressive Web App (PWA) - Target: Android (Primary), iOS (Secondary)
**Tech Stack:** HTML5, Vanilla JavaScript, Tailwind CSS, Firebase Hosting
**Objective:** A highly lightweight, instantly loading calculator specifically designed for the Indian market to calculate the final retail price of gold ornaments, including weight, making charges (VA), hallmarking, and GST.

## 2. Target Audience
*   **Primary:** Everyday consumers in India verifying jewelry store estimates before/during purchase.
*   **Secondary:** Small-scale jewelers needing a quick, reliable calculation tool on their phones.

## 3. Core Features & Requirements
*   **PWA Installability:** Must prompt users to "Add to Home Screen".
*   **Offline Support:** Must work entirely offline via Service Workers once loaded.
*   **Instant Load:** Zero heavy frameworks; must load in under 1 second on 3G networks.
*   **Responsive UI:** Mobile-first design, optimized for thumb reachability.
*   **Localization:** Native translations for English, Hindi (हिंदी), and Gujarati (ગુજરાતી) to cater to the primary demographic.

## 4. Calculation Logic & Modes
The app operates in three distinct calculation modes to allow forward and reverse calculations based on the jewelry shop's quote.

**Common Variables across all modes:**
*   **Weight:** In grams.
*   **Other Charges (Hallmark etc.):** Flat fee (₹).
*   **GST:** Configurable via settings (Default 3%) applied to (Gold Value + Making Charges + Other Charges).
*   **Making Charges (VA):** Toggle between Percentage (%), Per Gram (₹/g), OR Flat Amount (₹).

**Mode 1: Standard Calculator (Calculate Total Price)**
*   *User Inputs:* Gold Rate, Weight, Making Charges, Other Charges.
*   *App Calculates:* Grand Total, Subtotal, GST amount.

**Mode 2: Find Gold Rate (Reverse Calculate Rate)**
*   *User Inputs:* Grand Total, Weight, Making Charges, Other Charges.
*   *App Calculates:* Implied Gold Rate per gram the shop is charging.

**Mode 3: Find Making Charges (Reverse Calculate VA)**
*   *User Inputs:* Grand Total, Gold Rate, Weight, Other Charges.
*   *App Calculates:* Implied Making Charges the shop is charging (shown as both % and ₹).

## 5. User Interface (UI) Flow
**Screen 1: The Calculator (Single Page Application)**
*   Header: App Title, Settings Gear (for GST config), & Reset Button.
*   **Mode Selector Tabs:** "Calculate Total" | "Find Gold Rate" | "Find Making Charges"
*   Input Section (Fields dynamically change based on active mode):
    *   *Visible based on mode:* Grand Total (₹), Gold Rate per Gram (₹), Weight (grams), Making Charges (%, ₹/g, or Flat ₹), Other Charges (₹).
*   Results Section (Updates in real-time as user types):
    *   Dynamic breakdown based on the mode (e.g., in Mode 1: Subtotal, GST, Grand Total. In Mode 2: Implied Gold Rate).

## 6. Future / Out of Scope for V1
*   Old gold exchange calculations.
*   Multiple item cart/list.
*   Saving historical calculations.
