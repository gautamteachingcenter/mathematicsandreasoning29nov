/**
 * =========================================================================
 * 🎓 GAUTAM TEACHING CENTRE (GTC) - OFFICIAL CBT QUESTION BANK
 * File: js/questions.js
 * Subject: गणित एवं तर्कशक्ति (Mathematics & Reasoning - Moderate to High)
 * Topics: Square & Rectangle (4), Cube & Cuboid (4), SI & CI (4),
 *         Profit & Loss (4), Percentage (3), BODMAS (3),
 *         Formula-Based Algebra (3), Reasoning (5)
 * Total Questions: 30 (100% Clean Unicode — Zero LaTeX)
 *
 * Verified Official Answer Key (30 Questions):
 * Q01-Q10: B C A D B | A C D B C
 * Q11-Q20: A D B C A | D B C A D
 * Q21-Q30: B C A D B | C A D B C
 * =========================================================================
 */

const questions = [
  // =======================================================================
  // 📐 1. वर्ग एवं आयत (Square & Rectangle) [Q1 - Q4]
  // =======================================================================

  // Q1 Target Key: B (900 मी²)
  {
    id: 1,
    topic: "वर्ग एवं आयत (Square & Rectangle)",
    question_hi: "एक आयताकार पार्क की लंबाई 50 मी और चौड़ाई 30 मी है। इसके बाहर चारों ओर 5 मी चौड़ा एक समान रास्ता बनाया गया है। इस रास्ते का क्षेत्रफल कितना होगा?",
    question_en: "A rectangular park is 50 m long and 30 m wide. A uniform path of width 5 m is built all around outside it. What is the area of this path?",
    options_hi: ["(a) 800 मी²", "(b) 900 मी²", "(c) 850 मी²", "(d) 1000 मी²"],
    options_en: ["(a) 800 m²", "(b) 900 m²", "(c) 850 m²", "(d) 1000 m²"],
    answer: "(b)",
    formula_hi: "बाहरी रास्ते का क्षेत्रफल = 2w(L + B + 2w)  [जहाँ w = रास्ते की चौड़ाई]",
    formula_en: "Area of Outer Path = 2w(L + B + 2w)  [where w = width of path]",
    solution_hi: "<b>1. पार्क का आंतरिक क्षेत्रफल:</b><br>• लंबाई (L) = 50 मी, चौड़ाई (B) = 30 मी<br>• आंतरिक क्षेत्रफल = 50 × 30 = 1500 मी²<br><br><b>2. रास्ते सहित बाहरी क्षेत्रफल:</b><br>• बाहरी लंबाई = 50 + (5 + 5) = 60 मी<br>• बाहरी चौड़ाई = 30 + (5 + 5) = 40 मी<br>• बाहरी क्षेत्रफल = 60 × 40 = 2400 मी²<br><br><b>3. रास्ते का क्षेत्रफल:</b><br>• 2400 − 1500 = <b>900 मी²</b>",
    solution_en: "<b>1. Inner Area of Park:</b><br>• L = 50 m, B = 30 m ⇒ Inner Area = 50 × 30 = 1500 m²<br><br><b>2. Outer Dimensions (including path):</b><br>• Outer L = 50 + 2(5) = 60 m, Outer B = 30 + 2(5) = 40 m<br>• Outer Area = 60 × 40 = 2400 m²<br><br><b>3. Area of Path:</b><br>• 2400 − 1500 = <b>900 m²</b>",
    trick_hi: "सीधा सूत्र लगाएं: 2w(L + B + 2w) = 2×5(50 + 30 + 10) = 10 × 90 = 900 मी²!",
    trick_en: "Direct formula: 2w(L + B + 2w) = 10 × 90 = 900 m²!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="65" y="12" width="220" height="90" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <rect x="95" y="30" width="160" height="54" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="175" y="54" font-size="11.5" font-weight="800" fill="#166534" text-anchor="middle">पार्क: 50 मी × 30 मी</text>
      <text x="175" y="72" font-size="11" font-weight="800" fill="#15803d" text-anchor="middle">क्षेत्रफल = 1500 मी²</text>
      <text x="175" y="25" font-size="10.5" font-weight="800" fill="#92400e" text-anchor="middle">बाहरी रास्ता (w = 5 मी) ➔ क्षेत्रफल = 900 मी²</text>
      <text x="175" y="97" font-size="10.5" font-weight="800" fill="#b45309" text-anchor="middle">बाहरी माप: 60 मी × 40 मी = 2400 मी²</text>
    </svg>`
  },

  // Q2 Target Key: C (20 सेमी)
  {
    id: 2,
    topic: "वर्ग एवं आयत (Square & Rectangle)",
    question_hi: "एक वर्ग का विकर्ण 10√2 सेमी है। एक दूसरे वर्ग का क्षेत्रफल पहले वर्ग के क्षेत्रफल का दोगुना है। दूसरे वर्ग के विकर्ण की लंबाई क्या होगी?",
    question_en: "The diagonal of a square is 10√2 cm. The area of a second square is double the area of the first square. What is the length of the diagonal of the second square?",
    options_hi: ["(a) 15 सेमी", "(b) 20√2 सेमी", "(c) 20 सेमी", "(d) 10√2 सेमी"],
    options_en: ["(a) 15 cm", "(b) 20√2 cm", "(c) 20 cm", "(d) 10√2 cm"],
    answer: "(c)",
    formula_hi: "वर्ग का क्षेत्रफल = (विकर्ण)² / 2  ⇒  यदि क्षेत्रफल दोगुना हो तो d₂ = √2 × d₁",
    formula_en: "Area of Square = (Diagonal)² / 2  ⇒  For double area, d₂ = √2 × d₁",
    solution_hi: "<b>1. पहले वर्ग का क्षेत्रफल:</b><br>• विकर्ण (d₁) = 10√2 सेमी<br>• क्षेत्रफल (A₁) = (10√2)² / 2 = 200 / 2 = 100 सेमी²<br><br><b>2. दूसरे वर्ग का क्षेत्रफल एवं विकर्ण:</b><br>• प्रश्नानुसार, A₂ = 2 × A₁ = 2 × 100 = 200 सेमी²<br>• d₂² / 2 = 200 ⇒ d₂² = 400 ⇒ d₂ = √400 = <b>20 सेमी</b>",
    solution_en: "<b>1. Area of First Square:</b><br>• A₁ = (10√2)² / 2 = 200 / 2 = 100 cm²<br><br><b>2. Diagonal of Second Square:</b><br>• A₂ = 2 × 100 = 200 cm²<br>• d₂² / 2 = 200 ⇒ d₂² = 400 ⇒ d₂ = <b>20 cm</b>",
    trick_hi: "यदि क्षेत्रफल k गुना हो, तो विकर्ण √k गुना हो जाता है: 10√2 × √2 = 20 सेमी!",
    trick_en: "If area becomes k times, diagonal becomes √k times: 10√2 × √2 = 20 cm!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="35" y="22" width="65" height="65" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <line x1="35" y1="87" x2="100" y2="22" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2"/>
      <text x="67" y="103" font-size="10.5" font-weight="800" fill="#1e40af" text-anchor="middle">d₁ = 10√2 (A=100)</text>
      <text x="155" y="58" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">× 2 क्षेत्रफल ➔</text>
      <rect x="215" y="12" width="85" height="85" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <line x1="215" y1="97" x2="300" y2="12" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 2"/>
      <text x="257" y="110" font-size="11" font-weight="900" fill="#065f46" text-anchor="middle">d₂ = 20 सेमी (A=200)</text>
    </svg>`
  },

  // Q3 Target Key: A (128 सेमी²)
  {
    id: 3,
    topic: "वर्ग एवं आयत (Square & Rectangle)",
    question_hi: "एक तार को मोड़कर 144 सेमी² क्षेत्रफल वाला एक वर्ग बनाया जाता है। यदि उसी तार को मोड़कर एक ऐसा आयत बनाया जाए जिसकी लंबाई 16 सेमी हो, तो उस आयत का क्षेत्रफल कितना होगा?",
    question_en: "A wire is bent to form a square of area 144 cm². If the same wire is rebent to form a rectangle of length 16 cm, what will be the area of the rectangle?",
    options_hi: ["(a) 128 सेमी²", "(b) 136 सेमी²", "(c) 144 सेमी²", "(d) 120 सेमी²"],
    options_en: ["(a) 128 cm²", "(b) 136 cm²", "(c) 144 cm²", "(d) 120 cm²"],
    answer: "(a)",
    formula_hi: "तार की लंबाई समान रहती है ⇒ आयत का परिमाप = वर्ग का परिमाप",
    formula_en: "Length of wire stays constant ⇒ Perimeter of Rectangle = Perimeter of Square",
    solution_hi: "<b>1. वर्ग की भुजा एवं तार की कुल लंबाई:</b><br>• वर्ग की भुजा (a) = √144 = 12 सेमी<br>• तार की लंबाई (परिमाप) = 4 × 12 = 48 सेमी<br><br><b>2. आयत की चौड़ाई एवं क्षेत्रफल:</b><br>• 2(L + B) = 48 ⇒ L + B = 24<br>• 16 + B = 24 ⇒ B = 8 सेमी<br>• आयत का क्षेत्रफल = L × B = 16 × 8 = <b>128 सेमी²</b>",
    solution_en: "<b>1. Side & Perimeter of Square:</b><br>• Side (a) = √144 = 12 cm ⇒ Wire Length = 4 × 12 = 48 cm<br><br><b>2. Breadth & Area of Rectangle:</b><br>• 2(16 + B) = 48 ⇒ 16 + B = 24 ⇒ B = 8 cm<br>• Area = 16 × 8 = <b>128 cm²</b>",
    trick_hi: "अर्ध-परिमाप (L + B) = 2 × वर्ग की भुजा = 24; अतः B = 24 − 16 = 8 और क्षेत्रफल = 16 × 8 = 128 सेमी²!",
    trick_en: "L + B = 2a = 24 ➔ B = 24 − 16 = 8 ➔ Area = 16 × 8 = 128 cm²!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="25" y="20" width="75" height="75" rx="4" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="62" y="55" font-size="11" font-weight="800" fill="#3730a3" text-anchor="middle">a = 12</text>
      <text x="62" y="72" font-size="10.5" font-weight="800" fill="#4f46e5" text-anchor="middle">P = 48 सेमी</text>
      <text x="150" y="60" font-size="11.5" font-weight="900" fill="#0f172a" text-anchor="middle">समान तार ➔</text>
      <rect x="195" y="28" width="130" height="58" rx="4" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
      <text x="260" y="53" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">L = 16, B = 8</text>
      <text x="260" y="72" font-size="12" font-weight="900" fill="#059669" text-anchor="middle">क्षेत्रफल = 128 सेमी²</text>
    </svg>`
  },

  // Q4 Target Key: D (120 सेमी²)
  {
    id: 4,
    topic: "वर्ग एवं आयत (Square & Rectangle)",
    question_hi: "एक आयत का परिमाप 46 सेमी और उसके विकर्ण की लंबाई 17 सेमी है। उस आयत का क्षेत्रफल कितना होगा?",
    question_en: "The perimeter of a rectangle is 46 cm and the length of its diagonal is 17 cm. What is the area of the rectangle?",
    options_hi: ["(a) 135 सेमी²", "(b) 112 सेमी²", "(c) 140 सेमी²", "(d) 120 सेमी²"],
    options_en: ["(a) 135 cm²", "(b) 112 cm²", "(c) 140 cm²", "(d) 120 cm²"],
    answer: "(d)",
    formula_hi: "(L + B)² = (L² + B²) + 2LB  ⇒  क्षेत्रफल (LB) = [(L + B)² − d²] / 2",
    formula_en: "(L + B)² = (L² + B²) + 2LB  ⇒  Area (LB) = [(L + B)² − d²] / 2",
    solution_hi: "<b>1. दिए गए मान:</b><br>• परिमाप = 2(L + B) = 46 ⇒ L + B = 23 सेमी<br>• विकर्ण (d) = √(L² + B²) = 17 ⇒ L² + B² = 17² = 289<br><br><b>2. बीजगणितीय सूत्र का प्रयोग:</b><br>• (L + B)² = L² + B² + 2LB<br>• 23² = 289 + 2LB ⇒ 529 − 289 = 2LB<br>• 2LB = 240 ⇒ LB = <b>120 सेमी²</b>",
    solution_en: "<b>1. Given Relations:</b><br>• 2(L + B) = 46 ⇒ L + B = 23 cm<br>• L² + B² = 17² = 289<br><br><b>2. Finding Area (LB):</b><br>• (L + B)² = L² + B² + 2LB ⇒ 529 = 289 + 2LB<br>• 2LB = 240 ⇒ LB = <b>120 cm²</b>",
    trick_hi: "पाइथागोरस त्रिक (8, 15, 17) याद रखें: 8 + 15 = 23 (अर्ध-परिमाप), अतः क्षेत्रफल = 8 × 15 = 120 सेमी²!",
    trick_en: "Pythagorean Triplet (8, 15, 17): 8 + 15 = 23 ➔ Area = 8 × 15 = 120 cm²!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="65" y="18" width="220" height="78" rx="4" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
      <line x1="65" y1="96" x2="285" y2="18" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="175" y="52" font-size="12" font-weight="900" fill="#dc2626" text-anchor="middle" transform="rotate(-19 175 52)">विकर्ण d = 17 सेमी</text>
      <text x="175" y="110" font-size="11.5" font-weight="800" fill="#0369a1" text-anchor="middle">L = 15 सेमी  |  B = 8 सेमी  |  क्षेत्रफल = 120 सेमी²</text>
    </svg>`
  },

  // =======================================================================
  // 📦 2. घन एवं घनाभ (Cube & Cuboid) [Q5 - Q8]
  // =======================================================================

  // Q5 Target Key: B (216 सेमी²)
  {
    id: 5,
    topic: "घन एवं घनाभ (Cube & Cuboid)",
    question_hi: "3 सेमी, 4 सेमी और 5 सेमी भुजा वाले धातु के तीन छोटे घनों को पिघलाकर एक बड़ा घन बनाया जाता है। नए बड़े घन का कुल पृष्ठीय क्षेत्रफल कितना होगा?",
    question_en: "Three small metallic cubes of edges 3 cm, 4 cm, and 5 cm are melted to form a single large cube. What is the total surface area of the new cube?",
    options_hi: ["(a) 144 सेमी²", "(b) 216 सेमी²", "(c) 256 सेमी²", "(d) 180 सेमी²"],
    options_en: ["(a) 144 cm²", "(b) 216 cm²", "(c) 256 cm²", "(d) 180 cm²"],
    answer: "(b)",
    formula_hi: "नए घन का आयतन A³ = a₁³ + a₂³ + a₃³  |  कुल पृष्ठीय क्षेत्रफल = 6A²",
    formula_en: "Volume A³ = a₁³ + a₂³ + a₃³  |  Total Surface Area = 6A²",
    solution_hi: "<b>1. बड़े घन का आयतन एवं भुजा:</b><br>• A³ = 3³ + 4³ + 5³ = 27 + 64 + 125 = 216 सेमी³<br>• बड़े घन की भुजा (A) = ∛216 = 6 सेमी<br><br><b>2. कुल पृष्ठीय क्षेत्रफल (TSA):</b><br>• TSA = 6A² = 6 × 6² = 6 × 36 = <b>216 सेमी²</b>",
    solution_en: "<b>1. Volume & Edge of New Cube:</b><br>• A³ = 3³ + 4³ + 5³ = 27 + 64 + 125 = 216 cm³<br>• Edge (A) = ∛216 = 6 cm<br><br><b>2. Total Surface Area:</b><br>• TSA = 6A² = 6 × 36 = <b>216 cm²</b>",
    trick_hi: "प्रसिद्ध घन त्रिक याद रखें: 3³ + 4³ + 5³ = 6³! अतः नई भुजा = 6 और TSA = 6 × 6² = 216 सेमी²!",
    trick_en: "Famous Cube Identity: 3³ + 4³ + 5³ = 6³ ➔ Edge = 6 ➔ TSA = 6 × 36 = 216 cm²!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">3³ (27) + 4³ (64) + 5³ (125) = 216 = 6³</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">नए घन की भुजा A = 6 सेमी</text>
      <text x="175" y="86" font-size="13.5" font-weight="900" fill="#059669" text-anchor="middle">कुल पृष्ठीय क्षेत्रफल = 6 × 6² = 216 सेमी²</text>
    </svg>`
  },

  // Q6 Target Key: A (504 सेमी²)
  {
    id: 6,
    topic: "घन एवं घनाभ (Cube & Cuboid)",
    question_hi: "6 सेमी भुजा वाले तीन समान घनों को एक के बाद एक सटाकर रखकर एक घनाभ बनाया जाता है। इस प्रकार बने घनाभ का कुल पृष्ठीय क्षेत्रफल कितना होगा?",
    question_en: "Three identical cubes of side 6 cm each are joined end-to-end to form a cuboid. What is the total surface area of the resulting cuboid?",
    options_hi: ["(a) 504 सेमी²", "(b) 648 सेमी²", "(c) 576 सेमी²", "(d) 432 सेमी²"],
    options_en: ["(a) 504 cm²", "(b) 648 cm²", "(c) 576 cm²", "(d) 432 cm²"],
    answer: "(a)",
    formula_hi: "घनाभ का कुल पृष्ठीय क्षेत्रफल = 2(LB + BH + HL)  |  n घनों का शॉर्टकट = (4n + 2)a²",
    formula_en: "TSA of Cuboid = 2(LB + BH + HL)  |  Shortcut for n joined cubes = (4n + 2)a²",
    solution_hi: "<b>1. नए घनाभ की विमाएँ:</b><br>• लंबाई (L) = 6 + 6 + 6 = 18 सेमी<br>• चौड़ाई (B) = 6 सेमी, ऊँचाई (H) = 6 सेमी<br><br><b>2. कुल पृष्ठीय क्षेत्रफल:</b><br>• TSA = 2(LB + BH + HL)<br>• = 2(18 × 6 + 6 × 6 + 6 × 18)<br>• = 2(108 + 36 + 108) = 2 × 252 = <b>504 सेमी²</b>",
    solution_en: "<b>1. Dimensions of Cuboid:</b><br>• L = 6 + 6 + 6 = 18 cm, B = 6 cm, H = 6 cm<br><br><b>2. Total Surface Area:</b><br>• TSA = 2(18×6 + 6×6 + 6×18) = 2(252) = <b>504 cm²</b>",
    trick_hi: "3 घनों को जोड़ने पर (4n + 2) = 14 फलक बाहर दिखते हैं ➔ 14 × 6² = 14 × 36 = 504 सेमी²!",
    trick_en: "Visible faces for n cubes = (4n + 2) = 14 ➔ 14 × 36 = 504 cm²!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="45" y="25" width="85" height="50" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <rect x="130" y="25" width="85" height="50" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
      <rect x="215" y="25" width="85" height="50" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="87" y="54" font-size="11" font-weight="800" fill="#1e40af" text-anchor="middle">6 सेमी</text>
      <text x="172" y="54" font-size="11" font-weight="800" fill="#1e40af" text-anchor="middle">6 सेमी</text>
      <text x="257" y="54" font-size="11" font-weight="800" fill="#1e40af" text-anchor="middle">6 सेमी</text>
      <text x="175" y="98" font-size="12" font-weight="900" fill="#1e3a8a" text-anchor="middle">L = 18, B = 6, H = 6 ➔ TSA = 504 सेमी²</text>
    </svg>`
  },

  // Q7 Target Key: C (17 मी)
  {
    id: 7,
    topic: "घन एवं घनाभ (Cube & Cuboid)",
    question_hi: "एक घनाभाकार कमरे की लंबाई 12 मी, चौड़ाई 9 मी और ऊँचाई 8 मी है। इस कमरे में रखी जा सकने वाली सबसे लंबी छड़ (Rod) की लंबाई कितनी होगी?",
    question_en: "The length, breadth, and height of a cuboidal room are 12 m, 9 m, and 8 m respectively. What is the length of the longest rod that can be placed inside this room?",
    options_hi: ["(a) 15 मी", "(b) 16 मी", "(c) 17 मी", "(d) 19 मी"],
    options_en: ["(a) 15 m", "(b) 16 m", "(c) 17 m", "(d) 19 m"],
    answer: "(c)",
    formula_hi: "घनाभ का मुख्य विकर्ण (सबसे लंबी छड़) = √(L² + B² + H²)",
    formula_en: "Space Diagonal of Cuboid (Longest Rod) = √(L² + B² + H²)",
    solution_hi: "<b>1. मुख्य सिद्धांत:</b><br>• किसी घनाभाकार कमरे में रखी जा सकने वाली सबसे लंबी छड़ उस कमरे के मुख्य विकर्ण (Space Diagonal) के बराबर होती है।<br><br><b>2. गणना:</b><br>• विकर्ण = √(12² + 9² + 8²)<br>• = √(144 + 81 + 64) = √289 = <b>17 मी</b>",
    solution_en: "<b>1. Concept:</b><br>• The longest rod fits along the space diagonal of the cuboid.<br><br><b>2. Calculation:</b><br>• Diagonal = √(12² + 9² + 8²) = √(144 + 81 + 64) = √289 = <b>17 m</b>",
    trick_hi: "दो बार पाइथागोरस त्रिक लगाएं: (9, 12 ➔ 15) और फिर (15, 8 ➔ 17 मी)!",
    trick_en: "Double Pythagorean Triplet: (9, 12 ➔ 15) then (15, 8 ➔ 17 m)!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#92400e" text-anchor="middle">सबसे लंबी छड़ = √(L² + B² + H²)</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle">√(144 + 81 + 64) = √289</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#d97706" text-anchor="middle">सही उत्तर = 17 मीटर</text>
    </svg>`
  },

  // Q8 Target Key: D (60 सेमी³)
  {
    id: 8,
    topic: "घन एवं घनाभ (Cube & Cuboid)",
    question_hi: "एक घनाभ के तीन संलग्न फलकों (Adjacent Faces) के क्षेत्रफल क्रमशः 12 सेमी², 15 सेमी² और 20 सेमी² हैं। उस घनाभ का आयतन (Volume) कितना होगा?",
    question_en: "The areas of three adjacent faces of a cuboid are 12 cm², 15 cm², and 20 cm² respectively. What is the volume of the cuboid?",
    options_hi: ["(a) 45 सेमी³", "(b) 75 सेमी³", "(c) 80 सेमी³", "(d) 60 सेमी³"],
    options_en: ["(a) 45 cm³", "(b) 75 cm³", "(c) 80 cm³", "(d) 60 cm³"],
    answer: "(d)",
    formula_hi: "यदि तीन संलग्न फलकों के क्षेत्रफल x, y, z हों, तो आयतन (V) = √(x × y × z)",
    formula_en: "If adjacent face areas are x, y, z, then Volume (V) = √(x × y × z)",
    solution_hi: "<b>1. समीकरण बनाना:</b><br>• माना घनाभ की भुजाएँ L, B, H हैं।<br>• LB = 12, BH = 15, HL = 20<br><br><b>2. तीनों समीकरणों का गुणा:</b><br>• (LB)(BH)(HL) = 12 × 15 × 20<br>• (LBH)² = 3600 ⇒ V² = 3600<br>• V = √3600 = <b>60 सेमी³</b>",
    solution_en: "<b>1. Form Equations:</b><br>• LB = 12, BH = 15, HL = 20<br><br><b>2. Multiply All Three:</b><br>• (LBH)² = 12 × 15 × 20 = 3600<br>• Volume (V) = √3600 = <b>60 cm³</b>",
    trick_hi: "तीनों क्षेत्रफलों को गुणा करके वर्गमूल निकालें: √(12 × 15 × 20) = √3600 = 60 सेमी³!",
    trick_en: "Volume = √(x × y × z) = √(12 × 15 × 20) = √3600 = 60 cm³!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#3730a3" text-anchor="middle">LB = 12  |  BH = 15  |  HL = 20</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">V = √(12 × 15 × 20) = √3600</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#4f46e5" text-anchor="middle">घनाभ का आयतन = 60 सेमी³</text>
    </svg>`
  },

  // =======================================================================
  // 💰 3. साधारण एवं चक्रवृद्धि ब्याज (SI & CI) [Q9 - Q12]
  // =======================================================================

  // Q9 Target Key: B (₹6,500)
  {
    id: 9,
    topic: "साधारण एवं चक्रवृद्धि ब्याज (SI & CI)",
    question_hi: "किसी धनराशि पर 10% वार्षिक ब्याज की दर से 2 वर्षों के चक्रवृद्धि ब्याज (CI) और साधारण ब्याज (SI) का अंतर ₹65 है। वह मूलधन (Principal) कितना है?",
    question_en: "The difference between Compound Interest (CI) and Simple Interest (SI) on a certain sum of money for 2 years at 10% per annum is ₹65. What is the principal amount?",
    options_hi: ["(a) ₹6,000", "(b) ₹6,500", "(c) ₹7,500", "(d) ₹5,500"],
    options_en: ["(a) ₹6,000", "(b) ₹6,500", "(c) ₹7,500", "(d) ₹5,500"],
    answer: "(b)",
    formula_hi: "2 वर्षों के लिए CI − SI = P × (R / 100)²",
    formula_en: "For 2 years, CI − SI = P × (R / 100)²",
    solution_hi: "<b>1. सूत्र का प्रयोग:</b><br>• 2 वर्षों का अंतर (D) = P × (R / 100)²<br><br><b>2. मान रखने पर:</b><br>• 65 = P × (10 / 100)² = P × (1 / 100)<br>• P = 65 × 100 = <b>₹6,500</b>",
    solution_en: "<b>1. Apply 2-Year Difference Formula:</b><br>• 65 = P × (10 / 100)² = P / 100<br>• P = 65 × 100 = <b>₹6,500</b>",
    trick_hi: "10% की दर से 2 वर्ष का CI − SI अंतर हमेशा मूलधन का 1% होता है ➔ 1% = ₹65 तो 100% = ₹6,500!",
    trick_en: "At 10% for 2 yrs, CI − SI = 1% of P ➔ 1% = ₹65 ➔ 100% = ₹6,500!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">2 वर्ष अंतर सूत्र: D = P × (R/100)²</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">65 = P × (1/100)  ➔  1% = ₹65</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#059669" text-anchor="middle">मूलधन (P) = ₹6,500</text>
    </svg>`
  },

  // Q10 Target Key: C (32 वर्ष)
  {
    id: 10,
    topic: "साधारण एवं चक्रवृद्धि ब्याज (SI & CI)",
    question_hi: "कोई धनराशि साधारण ब्याज की एक निश्चित दर से 8 वर्षों में स्वयं की दोगुनी हो जाती है। उसी दर से वह धनराशि कितने वर्षों में स्वयं की पाँच गुनी (5 times) हो जाएगी?",
    question_en: "A sum of money doubles itself in 8 years at a certain rate of simple interest. In how many years will it become 5 times itself at the same rate?",
    options_hi: ["(a) 24 वर्ष", "(b) 40 वर्ष", "(c) 32 वर्ष", "(d) 28 वर्ष"],
    options_en: ["(a) 24 years", "(b) 40 years", "(c) 32 years", "(d) 28 years"],
    answer: "(c)",
    formula_hi: "साधारण ब्याज में गुना-समय सूत्र: T₂ / T₁ = (n₂ − 1) / (n₁ − 1)",
    formula_en: "Simple Interest Multiples Formula: T₂ / T₁ = (n₂ − 1) / (n₁ − 1)",
    solution_hi: "<b>1. ब्याज की समझ:</b><br>• दोगुना होने का अर्थ है 1P ब्याज मिलने में 8 वर्ष लगते हैं।<br>• पाँच गुना होने का अर्थ है 4P ब्याज मिलना।<br><br><b>2. सूत्र द्वारा हल:</b><br>• T₂ = [(5 − 1) / (2 − 1)] × 8 = (4 / 1) × 8 = <b>32 वर्ष</b>",
    solution_en: "<b>1. Logic:</b><br>• Doubling means earning 1P interest in 8 years.<br>• Becoming 5 times means earning 4P interest.<br><br><b>2. Calculation:</b><br>• T₂ = [(5 − 1) / (2 − 1)] × 8 = 4 × 8 = <b>32 years</b>",
    trick_hi: "जितना गुना हो उसमें से 1 घटाएं (क्योंकि 1 गुना मूलधन है): 1 भाग ब्याज = 8 वर्ष ➔ 4 भाग ब्याज = 32 वर्ष!",
    trick_en: "Subtract 1 for Principal: 1 part SI = 8 yrs ➔ 4 parts SI = 32 years!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#1e40af" text-anchor="middle">2 गुना (ब्याज = 1P) ➔ 8 वर्ष</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">5 गुना (ब्याज = 4P) ➔ 4 × 8 वर्ष</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#2563eb" text-anchor="middle">अतः अभीष्ट समय = 32 वर्ष</text>
    </svg>`
  },

  // Q11 Target Key: A (₹2,522)
  {
    id: 11,
    topic: "साधारण एवं चक्रवृद्धि ब्याज (SI & CI)",
    question_hi: "₹16,000 की धनराशि पर 10% वार्षिक ब्याज की दर से 1½ वर्ष का चक्रवृद्धि ब्याज कितना होगा, यदि ब्याज की गणना अर्धवार्षिक (Half-yearly) की जाती है?",
    question_en: "What will be the compound interest on ₹16,000 for 1½ years at 10% per annum, if the interest is compounded half-yearly?",
    options_hi: ["(a) ₹2,522", "(b) ₹2,400", "(c) ₹2,640", "(d) ₹2,500"],
    options_en: ["(a) ₹2,522", "(b) ₹2,400", "(c) ₹2,640", "(d) ₹2,500"],
    answer: "(a)",
    formula_hi: "अर्धवार्षिक संयोजन: दर r = R / 2, समय n = 2T  |  A = P × (1 + r / 100)ⁿ",
    formula_en: "Half-yearly compounding: r = R / 2, n = 2T  |  A = P × (1 + r / 100)ⁿ",
    solution_hi: "<b>1. अर्धवार्षिक दर एवं समय:</b><br>• मूलधन (P) = ₹16,000<br>• अर्धवार्षिक दर (r) = 10% / 2 = 5% = 1/20<br>• छमाहियों की संख्या (n) = 1.5 × 2 = 3<br><br><b>2. मिश्रधन एवं चक्रवृद्धि ब्याज:</b><br>• A = 16000 × (21/20)³ = 16000 × (9261 / 8000) = 2 × 9261 = ₹18,522<br>• CI = 18522 − 16000 = <b>₹2,522</b>",
    solution_en: "<b>1. Half-Yearly Parameters:</b><br>• Rate r = 5% = 1/20, Time n = 3 half-years.<br><br><b>2. Amount & CI:</b><br>• A = 16000 × (21/20)³ = 16000 × (9261 / 8000) = ₹18,522<br>• CI = 18522 − 16000 = <b>₹2,522</b>",
    trick_hi: "5% = 1/20 ➔ 3 छमाही का अनुपात 20³ : 21³ = 8000 : 9261 (ब्याज = 1261); चूँकि 8000×2 = 16000, अतः CI = 1261×2 = ₹2,522!",
    trick_en: "Ratio 20³ : 21³ = 8000 : 9261 (CI = 1261 parts) ➔ ×2 gives CI = ₹2,522!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#92400e" text-anchor="middle">अर्धवार्षिक: r = 5% (1/20)  |  n = 3 छमाही</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle">A = 16000 × (9261 / 8000) = ₹18,522</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#d97706" text-anchor="middle">चक्रवृद्धि ब्याज (CI) = ₹2,522</text>
    </svg>`
  },

  // Q12 Target Key: D (12 वर्ष)
  {
    id: 12,
    topic: "साधारण एवं चक्रवृद्धि ब्याज (SI & CI)",
    question_hi: "चक्रवृद्धि ब्याज पर निवेश की गई कोई धनराशि 4 वर्षों में स्वयं की 3 गुनी हो जाती है। उसी ब्याज दर पर यह धनराशि कितने वर्षों में स्वयं की 27 गुनी हो जाएगी?",
    question_en: "A sum of money invested at compound interest becomes 3 times itself in 4 years. In how many years will it become 27 times itself at the same rate?",
    options_hi: ["(a) 16 वर्ष", "(b) 18 वर्ष", "(c) 9 वर्ष", "(d) 12 वर्ष"],
    options_en: ["(a) 16 years", "(b) 18 years", "(c) 9 years", "(d) 12 years"],
    answer: "(d)",
    formula_hi: "चक्रवृद्धि ब्याज में यदि t वर्ष में n गुना, तो (k × t) वर्ष में nᵏ गुना हो जाता है",
    formula_en: "In CI, if sum becomes n times in t years, it becomes nᵏ times in (k × t) years",
    solution_hi: "<b>1. घात संबंध स्थापित करना:</b><br>• 4 वर्ष में धनराशि = 3¹ गुनी होती है।<br>• हमें इसे 27 गुनी करना है, और 27 = 3³ होता है।<br><br><b>2. अभीष्ट समय:</b><br>• चूँकि घात k = 3 है, अतः समय = 4 × 3 = <b>12 वर्ष</b>",
    solution_en: "<b>1. Power Relation:</b><br>• In 4 years, sum becomes 3¹ times.<br>• Target is 27 = 3³ times (power k = 3).<br><br><b>2. Required Time:</b><br>• Time = 4 × 3 = <b>12 years</b>",
    trick_hi: "चक्रवृद्धि ब्याज में समय जुड़ता है और राशि गुणा होती है: 0yr(1x) ➔ 4yr(3x) ➔ 8yr(9x) ➔ 12yr(27x)!",
    trick_en: "CI grows exponentially: 4yr(3x) ➔ 8yr(9x) ➔ 12yr(27x)!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="25" width="64" height="44" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/>
      <text x="50" y="51" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">1x (0 yr)</text>
      <text x="93" y="51" font-size="12" font-weight="900" fill="#2563eb" text-anchor="middle">➔</text>
      <rect x="104" y="25" width="64" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="136" y="51" font-size="11.5" font-weight="800" fill="#1e40af" text-anchor="middle">3x (4 yr)</text>
      <text x="179" y="51" font-size="12" font-weight="900" fill="#2563eb" text-anchor="middle">➔</text>
      <rect x="190" y="25" width="64" height="44" rx="8" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/>
      <text x="222" y="51" font-size="11.5" font-weight="800" fill="#1e40af" text-anchor="middle">9x (8 yr)</text>
      <text x="265" y="51" font-size="12" font-weight="900" fill="#059669" text-anchor="middle">➔</text>
      <rect x="276" y="25" width="62" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <text x="307" y="51" font-size="11.5" font-weight="900" fill="#166534" text-anchor="middle">27x (12y)</text>
      <text x="175" y="96" font-size="12" font-weight="900" fill="#065f46" text-anchor="middle">प्रत्येक 4 वर्ष में 3 गुना ➔ कुल 12 वर्ष</text>
    </svg>`
  },

  // =======================================================================
  // 🛍️ 4. लाभ एवं हानि (Profit & Loss) [Q13 - Q16]
  // =======================================================================

  // Q13 Target Key: B (1% हानि)
  {
    id: 13,
    topic: "लाभ एवं हानि (Profit & Loss)",
    question_hi: "एक व्यापारी ने दो साइकिलें प्रत्येक को ₹9,900 में बेचा। पहली साइकिल पर उसे 10% का लाभ हुआ तथा दूसरी साइकिल पर 10% की हानि हुई। इस पूरे सौदे में उसे कुल कितने प्रतिशत लाभ या हानि हुई?",
    question_en: "A trader sold two bicycles for ₹9,900 each. On the first he gained 10% and on the second he lost 10%. What was his overall gain or loss percentage in the entire transaction?",
    options_hi: ["(a) न लाभ न हानि", "(b) 1% हानि", "(c) 1% लाभ", "(d) 2% हानि"],
    options_en: ["(a) No profit, no loss", "(b) 1% Loss", "(c) 1% Profit", "(d) 2% Loss"],
    answer: "(b)",
    formula_hi: "समान विक्रय मूल्य (SP) व समान लाभ/हानि x% पर सदैव हानि = (x² / 100)%",
    formula_en: "Same SP with equal x% profit & loss always yields Loss = (x² / 100)%",
    solution_hi: "<b>1. दोनों साइकिलों का क्रय मूल्य (CP):</b><br>• पहली का CP = 9900 / 1.10 = ₹9,000<br>• दूसरी का CP = 9900 / 0.90 = ₹11,000<br>• कुल CP = 9000 + 11000 = ₹20,000<br><br><b>2. कुल हानि प्रतिशत:</b><br>• कुल SP = 9900 + 9900 = ₹19,800<br>• हानि = 20000 − 19800 = ₹200<br>• हानि % = (200 / 20000) × 100 = <b>1% हानि</b>",
    solution_en: "<b>1. Total CP & SP:</b><br>• CP₁ = ₹9,000, CP₂ = ₹11,000 ⇒ Total CP = ₹20,000<br>• Total SP = 2 × 9900 = ₹19,800<br><br><b>2. Loss Percentage:</b><br>• Loss% = (200 / 20000) × 100 = <b>1% Loss</b>",
    trick_hi: "विक्रय मूल्य समान हो तो मूल्य ₹9,900 को भूल जाइए! सीधे लगाएं: x²/100 % हानि = 10²/100 = 1% हानि!",
    trick_en: "Ignore SP! Direct shortcut: Always Loss = x²/100 % = 10²/100 = 1% Loss!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#991b1b" text-anchor="middle">समान SP  |  +10% लाभ एवं −10% हानि</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#b91c1c" text-anchor="middle">कुल हानि % = x² / 100 = 100 / 100</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#dc2626" text-anchor="middle">सदैव हानि = 1% हानि</text>
    </svg>`
  },

  // Q14 Target Key: C (25%)
  {
    id: 14,
    topic: "लाभ एवं हानि (Profit & Loss)",
    question_hi: "यदि 15 वस्तुओं का क्रय मूल्य (CP), 12 वस्तुओं के विक्रय मूल्य (SP) के बराबर है, तो प्रतिशत लाभ कितना होगा?",
    question_en: "If the Cost Price (CP) of 15 articles is equal to the Selling Price (SP) of 12 articles, what is the profit percentage?",
    options_hi: ["(a) 20%", "(b) 30%", "(c) 25%", "(d) 15%"],
    options_en: ["(a) 20%", "(b) 30%", "(c) 25%", "(d) 15%"],
    answer: "(c)",
    formula_hi: "यदि x × CP = y × SP, तो लाभ/हानि % = [(x − y) / y] × 100",
    formula_en: "If x × CP = y × SP, then Profit/Loss % = [(x − y) / y] × 100",
    solution_hi: "<b>1. अनुपात निकालना:</b><br>• प्रश्नानुसार, 15 × CP = 12 × SP<br>• SP / CP = 15 / 12 = 5 / 4<br><br><b>2. लाभ प्रतिशत:</b><br>• यहाँ CP = 4 इकाई और SP = 5 इकाई है, अतः लाभ = 1 इकाई।<br>• लाभ % = (1 / 4) × 100 = <b>25%</b>",
    solution_en: "<b>1. Ratio Method:</b><br>• 15 × CP = 12 × SP ⇒ SP / CP = 15 / 12 = 5 / 4<br><br><b>2. Profit Percentage:</b><br>• Profit% = [(5 − 4) / 4] × 100 = <b>25%</b>",
    trick_hi: "अंतर को हमेशा SP वाली संख्या (12) से भाग दें: (15 − 12) / 12 × 100 = 3/12 × 100 = 25%!",
    trick_en: "Divide difference by SP quantity: (15 − 12) / 12 × 100 = 25%!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">15 × CP = 12 × SP  ➔  CP : SP = 4 : 5</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">लाभ = 1 इकाई (4 पर)</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#059669" text-anchor="middle">लाभ प्रतिशत = (1 / 4) × 100 = 25%</text>
    </svg>`
  },

  // Q15 Target Key: A (50%)
  {
    id: 15,
    topic: "लाभ एवं हानि (Profit & Loss)",
    question_hi: "एक दुकानदार किसी वस्तु पर क्रय मूल्य से कितने प्रतिशत अधिक मूल्य अंकित करे कि 20% की छूट (Discount) देने के बाद भी उसे 20% का लाभ हो?",
    question_en: "By what percentage above the cost price should a shopkeeper mark his goods so that even after giving a 20% discount, he makes a profit of 20%?",
    options_hi: ["(a) 50%", "(b) 40%", "(c) 45%", "(d) 60%"],
    options_en: ["(a) 50%", "(b) 40%", "(c) 45%", "(d) 60%"],
    answer: "(a)",
    formula_hi: "गोल्डन अनुपात सूत्र: CP / MP = (100 − D%) / (100 + P%)",
    formula_en: "Golden Ratio Formula: CP / MP = (100 − D%) / (100 + P%)",
    solution_hi: "<b>1. CP और MP का अनुपात:</b><br>• CP : MP = (100 − D%) : (100 + P%)<br>• CP : MP = (100 − 20) : (100 + 20) = 80 : 120 = 2 : 3<br><br><b>2. अंकित मूल्य में वृद्धि प्रतिशत:</b><br>• वृद्धि = 3 − 2 = 1 इकाई (CP = 2 पर)<br>• प्रतिशत वृद्धि = (1 / 2) × 100 = <b>50%</b>",
    solution_en: "<b>1. CP to MP Ratio:</b><br>• CP / MP = (100 − 20) / (100 + 20) = 80 / 120 = 2 / 3<br><br><b>2. Markup Percentage:</b><br>• Markup% = [(3 − 2) / 2] × 100 = <b>50%</b>",
    trick_hi: "गोल्डन रूल: CP = (100 − D) = 80 और MP = (100 + P) = 120 ➔ 80 से 120 यानी 40 अधिक = 50%!",
    trick_en: "CP = 100 − 20 = 80, MP = 100 + 20 = 120 ➔ Markup = (40/80) × 100 = 50%!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#3730a3" text-anchor="middle">CP = (100 − 20) = 80  |  MP = (100 + 20) = 120</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">अधिक अंकित मूल्य = 120 − 80 = 40</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#4f46e5" text-anchor="middle">प्रतिशत वृद्धि = (40 / 80) × 100 = 50%</text>
    </svg>`
  },

  // Q16 Target Key: D (25%)
  {
    id: 16,
    topic: "लाभ एवं हानि (Profit & Loss)",
    question_hi: "एक बेईमान दुकानदार अपने सामान को क्रय मूल्य पर बेचने का दावा करता है, परंतु 1 किग्रा (1000 ग्राम) के स्थान पर केवल 800 ग्राम के बाट का प्रयोग करता है। उसका वास्तविक लाभ प्रतिशत क्या है?",
    question_en: "A dishonest shopkeeper professes to sell his goods at cost price, but uses a false weight of 800 g instead of 1 kg (1000 g). What is his actual profit percentage?",
    options_hi: ["(a) 20%", "(b) 22.5%", "(c) 18%", "(d) 25%"],
    options_en: ["(a) 20%", "(b) 22.5%", "(c) 18%", "(d) 25%"],
    answer: "(d)",
    formula_hi: "बेईमान दुकानदार का लाभ % = (त्रुटि / तौला गया गलत भार) × 100",
    formula_en: "Profit % = (Error in Weight / False Weight Used) × 100",
    solution_hi: "<b>1. भार में त्रुटि:</b><br>• सही भार = 1000 ग्राम, दिया गया भार = 800 ग्राम<br>• दुकानदार की बचत (त्रुटि) = 1000 − 800 = 200 ग्राम<br><br><b>2. वास्तविक लाभ प्रतिशत:</b><br>• दुकानदार की जेब से केवल 800 ग्राम सामान गया है।<br>• लाभ % = (200 / 800) × 100 = (1 / 4) × 100 = <b>25%</b>",
    solution_en: "<b>1. Weight Saved:</b><br>• Error = 1000 − 800 = 200 g<br><br><b>2. Actual Profit%:</b><br>• Shopkeeper invests only 800 g, so Profit% = (200 / 800) × 100 = <b>25%</b>",
    trick_hi: "नीचे हमेशा वह भार रखें जो दुकानदार ने वास्तव में दिया (800g): (200 / 800) × 100 = 25%!",
    trick_en: "Always divide error by weight actually given (800g): (200 / 800) × 100 = 25%!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#92400e" text-anchor="middle">सही भार = 1000g  |  दिया गया भार = 800g</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle">बचत (त्रुटि) = 200g (800g की लागत पर)</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#d97706" text-anchor="middle">वास्तविक लाभ = (200 / 800) × 100 = 25%</text>
    </svg>`
  },

  // =======================================================================
  // 📊 5. प्रतिशत (Percentage) [Q17 - Q19]
  // =======================================================================

  // Q17 Target Key: B (500)
  {
    id: 17,
    topic: "प्रतिशत (Percentage)",
    question_hi: "एक परीक्षा में एक छात्र 32% अंक प्राप्त करता है और 24 अंकों से अनुत्तीर्ण (Fail) हो जाता है। दूसरा छात्र 44% अंक प्राप्त करता है जो उत्तीर्णांक से 36 अंक अधिक हैं। परीक्षा का पूर्णांक (Maximum Marks) कितना है?",
    question_en: "In an examination, a student scores 32% marks and fails by 24 marks. Another student scores 44% marks, which is 36 marks more than the passing marks. What are the maximum marks of the exam?",
    options_hi: ["(a) 450", "(b) 500", "(c) 600", "(d) 550"],
    options_en: ["(a) 450", "(b) 500", "(c) 600", "(d) 550"],
    answer: "(b)",
    formula_hi: "प्रतिशत का अंतर = अंकों का योग (जब एक कम और एक अधिक हो)",
    formula_en: "Difference in % = Sum of Marks (one short & one excess)",
    solution_hi: "<b>1. उत्तीर्णांक (Passing Marks) की तुलना:</b><br>• माना परीक्षा का पूर्णांक = x है।<br>• x का 32% + 24 = x का 44% − 36<br><br><b>2. गणना:</b><br>• x का (44% − 32%) = 24 + 36<br>• x का 12% = 60<br>• 1% = 5 ⇒ 100% = <b>500</b>",
    solution_en: "<b>1. Equating Passing Marks:</b><br>• 32% of x + 24 = 44% of x − 36<br><br><b>2. Solving for Maximum Marks (x):</b><br>• 12% of x = 60 ⇒ 1% = 5 ⇒ 100% = <b>500</b>",
    trick_hi: "एक फेल (−24) और एक पास से ज्यादा (+36) हो तो अंक जोड़ें और % घटाएं: 12% = 60 ➔ 100% = 500!",
    trick_en: "Subtract percentages, add fail/excess marks: 12% = 60 ➔ 100% = 500!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="55" x2="310" y2="55" stroke="#64748b" stroke-width="2.5"/>
      <circle cx="80" cy="55" r="6" fill="#ef4444"/>
      <circle cx="175" cy="55" r="6" fill="#0f172a"/>
      <circle cx="275" cy="55" r="6" fill="#10b981"/>
      <text x="80" y="38" font-size="11" font-weight="800" fill="#dc2626" text-anchor="middle">32% (−24)</text>
      <text x="175" y="38" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">उत्तीर्णांक</text>
      <text x="275" y="38" font-size="11" font-weight="800" fill="#059669" text-anchor="middle">44% (+36)</text>
      <text x="175" y="88" font-size="12.5" font-weight="900" fill="#1e40af" text-anchor="middle">अंतर: 12% = 60 अंक ➔ पूर्णांक (100%) = 500</text>
    </svg>`
  },

  // Q18 Target Key: C (20%)
  {
    id: 18,
    topic: "प्रतिशत (Percentage)",
    question_hi: "यदि चीनी के मूल्य में 25% की वृद्धि हो जाए, तो एक गृहिणी को चीनी की खपत में कितने प्रतिशत की कमी करनी चाहिए ताकि उसका कुल खर्च अपरिवर्तित (समान) रहे?",
    question_en: "If the price of sugar increases by 25%, by what percentage must a household reduce its consumption so that the total expenditure remains unchanged?",
    options_hi: ["(a) 25%", "(b) 15%", "(c) 20%", "(d) 16.67%"],
    options_en: ["(a) 25%", "(b) 15%", "(c) 20%", "(d) 16.67%"],
    answer: "(c)",
    formula_hi: "खपत में आवश्यक कमी % = [R / (100 + R)] × 100",
    formula_en: "Required Reduction % = [R / (100 + R)] × 100",
    solution_hi: "<b>1. अनुपात विधि:</b><br>• मूल्य में 25% वृद्धि: 100 ➔ 125 (अर्थात् 4 ➔ 5)<br>• खर्च समान रखने के लिए खपत का अनुपात उल्टा होगा: 5 ➔ 4<br><br><b>2. खपत में कमी प्रतिशत:</b><br>• कमी = 5 − 4 = 1 (5 पर)<br>• कमी % = (1 / 5) × 100 = <b>20%</b>",
    solution_en: "<b>1. Formula Method:</b><br>• Reduction% = [25 / (100 + 25)] × 100 = (25 / 125) × 100 = <b>20%</b>",
    trick_hi: "भिन्न ट्रिक: मूल्य +1/4 बढ़े तो खपत −1/(4+1) = −1/5 (यानी 20%) कम करनी होगी!",
    trick_en: "Fraction Trick: +1/4 increase requires −1/5 (= 20%) reduction!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#0369a1" text-anchor="middle">मूल्य अनुपात: 4 ➔ 5  |  खपत अनुपात: 5 ➔ 4</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#0284c7" text-anchor="middle">कमी % = [25 / (100 + 25)] × 100</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#0369a1" text-anchor="middle">खपत में आवश्यक कमी = 20%</text>
    </svg>`
  },

  // Q19 Target Key: A (20,000)
  {
    id: 19,
    topic: "प्रतिशत (Percentage)",
    question_hi: "दो उम्मीदवारों के बीच हुए एक चुनाव में 10% मतदाताओं ने मत नहीं डाला और डाले गए मतों में से 10% मत अवैध घोषित हो गए। जीतने वाले उम्मीदवार को वैध मतों का 55% प्राप्त हुआ और वह 1,620 मतों से जीत गया। मतदाता सूची में कुल कितने मतदाता थे?",
    question_en: "In an election between two candidates, 10% of voters did not cast their votes and 10% of the votes polled were declared invalid. The winning candidate got 55% of the valid votes and won by a majority of 1,620 votes. Find the total number of voters in the voting list.",
    options_hi: ["(a) 20,000", "(b) 18,000", "(c) 25,000", "(d) 16,200"],
    options_en: ["(a) 20,000", "(b) 18,000", "(c) 25,000", "(d) 16,200"],
    answer: "(a)",
    formula_hi: "कुल मत (x) × डाले गए% × वैध% × जीत का अंतर% = जीत के मत",
    formula_en: "Total Voters (x) × Polled% × Valid% × Margin% = Winning Margin",
    solution_hi: "<b>1. चरणबद्ध समीकरण:</b><br>• माना कुल मतदाता = x<br>• डाले गए मत = x × (90/100) = (9/10)x<br>• वैध मत = (9/10)x × (9/10) = (81/100)x<br><br><b>2. जीत का अंतर:</b><br>• विजेता को 55% तथा हारने वाले को 45% वैध मत मिले। अंतर = 55% − 45% = 10%।<br>• (81/100)x × (10/100) = 1620 ⇒ 81x / 1000 = 1620<br>• x = (1620 × 1000) / 81 = 20 × 1000 = <b>20,000</b>",
    solution_en: "<b>1. Single-Line Chain Equation:</b><br>• x × (9/10) × (9/10) × (10/100) = 1620<br><br><b>2. Solving for x:</b><br>• 81x / 1000 = 1620 ⇒ x = 20 × 1000 = <b>20,000</b>",
    trick_hi: "एक लाइन में हल करें: x × (9/10) × (9/10) × (1/10) = 1620 ➔ 81 से 1620 कटेगा 20 बार ➔ x = 20,000!",
    trick_en: "Chain trick: x × 0.9 × 0.9 × 0.1 = 1620 ➔ 0.081x = 1620 ➔ x = 20,000!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <text x="175" y="44" font-size="11.5" font-weight="800" fill="#065f46" text-anchor="middle">x ➔ (90% डाले) ➔ (90% वैध) ➔ (10% अंतर)</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">(81 / 1000) × x = 1,620</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#059669" text-anchor="middle">कुल मतदाता (x) = 20,000</text>
    </svg>`
  },

  // =======================================================================
  // ➗ 6. बोडमास एवं सरलीकरण (BODMAS & Simplification) [Q20 - Q22]
  // =======================================================================

  // Q20 Target Key: D (44)
  {
    id: 20,
    topic: "बोडमास एवं सरलीकरण (BODMAS)",
    question_hi: "सरल कीजिए: 48 − [18 − {16 − (5 − 4 + 1)}]",
    question_en: "Simplify: 48 − [18 − {16 − (5 − 4 + 1)}]",
    options_hi: ["(a) 36", "(b) 42", "(c) 46", "(d) 44"],
    options_en: ["(a) 36", "(b) 42", "(c) 46", "(d) 44"],
    answer: "(d)",
    formula_hi: "BODMAS कोष्ठक क्रम: छोटा ( ) ➔ मझला { } ➔ बड़ा [ ]  |  जोड़-घटाव बाएँ से दाएँ",
    formula_en: "BODMAS Bracket Order: Round ( ) ➔ Curly { } ➔ Square [ ]  |  Add/Sub Left to Right",
    solution_hi: "<b>1. चरणबद्ध हल (अंदर से बाहर की ओर):</b><br>• छोटा कोष्ठक: (5 − 4 + 1) = (1 + 1) = 2<br>• मझला कोष्ठक: {16 − 2} = 14<br>• बड़ा कोष्ठक: [18 − 14] = 4<br><br><b>2. अंतिम मान:</b><br>• 48 − 4 = <b>44</b>",
    solution_en: "<b>1. Step-by-Step (Inside Out):</b><br>• Round Bracket: (5 − 4 + 1) = 1 + 1 = 2<br>• Curly Bracket: {16 − 2} = 14<br>• Square Bracket: [18 − 14] = 4<br>• Final Result: 48 − 4 = <b>44</b>",
    trick_hi: "जाल से बचें! (5 − 4 + 1) में 4 + 1 = 5 न करें; धनात्मक संख्याएँ जोड़ें: (5 + 1) − 4 = 2, फिर 48 − 4 = 44!",
    trick_en: "Avoid the trap! In (5 − 4 + 1), do (5 + 1) − 4 = 2 (NOT 5 − 5 = 0) ➔ 48 − 4 = 44!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="175" y="44" font-size="11.5" font-weight="800" fill="#1e40af" text-anchor="middle">(5−4+1)=2 ➔ {16−2}=14 ➔ [18−14]=4</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">48 − 4</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#2563eb" text-anchor="middle">सही उत्तर = 44</text>
    </svg>`
  },

  // Q21 Target Key: B (9)
  {
    id: 21,
    topic: "बोडमास एवं सरलीकरण (BODMAS)",
    question_hi: "सरल कीजिए: 72 ÷ 9 का 4 + 16 ÷ 4 × 3 − 5",
    question_en: "Simplify: 72 ÷ 9 of 4 + 16 ÷ 4 × 3 − 5",
    options_hi: ["(a) 39", "(b) 9", "(c) 11", "(d) 19"],
    options_en: ["(a) 39", "(b) 9", "(c) 11", "(d) 19"],
    answer: "(b)",
    formula_hi: "BODMAS नियम: 'का' (Of) को सदैव भाग (÷) से पहले हल किया जाता है",
    formula_en: "BODMAS Rule: 'Of' is always evaluated strictly before Division (÷)",
    solution_hi: "<b>1. 'का' (Of) हल करना:</b><br>• 9 का 4 = 9 × 4 = 36<br>• व्यंजक: 72 ÷ 36 + 16 ÷ 4 × 3 − 5<br><br><b>2. भाग (÷) और गुणा (×):</b><br>• 2 + 4 × 3 − 5<br>• = 2 + 12 − 5 = 14 − 5 = <b>9</b>",
    solution_en: "<b>1. Evaluate 'Of' First:</b><br>• 9 of 4 = 36 ⇒ 72 ÷ 36 + 16 ÷ 4 × 3 − 5<br><br><b>2. Division, Multiplication, Addition & Subtraction:</b><br>• 2 + 4 × 3 − 5 = 2 + 12 − 5 = <b>9</b>",
    trick_hi: "जाल से बचें! 72 ÷ 9 पहले न करें — 'का' (of) को चिपकाकर (9 × 4 = 36) पहले हल करें!",
    trick_en: "Avoid the trap! Bind '9 of 4 = 36' before dividing 72!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
      <text x="175" y="44" font-size="11.5" font-weight="800" fill="#991b1b" text-anchor="middle">Step 1 (Of): 9 का 4 = 36  ➔  72 ÷ 36 = 2</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#b91c1c" text-anchor="middle">Step 2: 2 + (16 ÷ 4) × 3 − 5 = 2 + 12 − 5</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#dc2626" text-anchor="middle">सही उत्तर = 9</text>
    </svg>`
  },

  // Q22 Target Key: C (2)
  {
    id: 22,
    topic: "बोडमास एवं सरलीकरण (BODMAS)",
    question_hi: "सरल कीजिए: (3/4 ÷ 9/8) + 2/3 का 9/4 − 1/6",
    question_en: "Simplify: (3/4 ÷ 9/8) + 2/3 of 9/4 − 1/6",
    options_hi: ["(a) 1", "(b) 5/3", "(c) 2", "(d) 7/6"],
    options_en: ["(a) 1", "(b) 5/3", "(c) 2", "(d) 7/6"],
    answer: "(c)",
    formula_hi: "भिन्न भाग नियम: (a/b) ÷ (c/d) = (a/b) × (d/c)  |  क्रम: कोष्ठक ➔ का ➔ जोड़/घटाव",
    formula_en: "Fraction Division: (a/b) ÷ (c/d) = (a/b) × (d/c)  |  Order: Bracket ➔ Of ➔ Add/Sub",
    solution_hi: "<b>1. कोष्ठक एवं 'का' (Of) हल करना:</b><br>• (3/4 ÷ 9/8) = (3/4) × (8/9) = 2/3<br>• 2/3 का 9/4 = (2/3) × (9/4) = 3/2<br><br><b>2. जोड़ और घटाव (ल.स. = 6):</b><br>• 2/3 + 3/2 − 1/6 = (4 + 9 − 1) / 6 = 12 / 6 = <b>2</b>",
    solution_en: "<b>1. Bracket & Of:</b><br>• (3/4) × (8/9) = 2/3 and (2/3) × (9/4) = 3/2<br><br><b>2. Combine (LCM = 6):</b><br>• 2/3 + 3/2 − 1/6 = (4 + 9 − 1) / 6 = 12 / 6 = <b>2</b>",
    trick_hi: "तीनों भिन्नों का हर 6 बनाएं: 4/6 + 9/6 − 1/6 = 12/6 = 2!",
    trick_en: "Convert all fractions to denominator 6: (4 + 9 − 1) / 6 = 12 / 6 = 2!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">कोष्ठक = 2/3  |  'का' (Of) = 3/2</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">2/3 + 3/2 − 1/6 = (4 + 9 − 1) / 6 = 12 / 6</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#059669" text-anchor="middle">सही उत्तर = 2</text>
    </svg>`
  },

  // =======================================================================
  // 🧮 7. बीजगणित — सूत्र आधारित (Formula-Based Algebra) [Q23 - Q25]
  // =======================================================================

  // Q23 Target Key: A (110)
  {
    id: 23,
    topic: "बीजगणित — सूत्र आधारित (Algebra)",
    question_hi: "यदि x + 1/x = 5 हो, तो x³ + 1/x³ का मान क्या होगा?",
    question_en: "If x + 1/x = 5, then what is the value of x³ + 1/x³?",
    options_hi: ["(a) 110", "(b) 125", "(c) 140", "(d) 115"],
    options_en: ["(a) 110", "(b) 125", "(c) 140", "(d) 115"],
    answer: "(a)",
    formula_hi: "यदि x + 1/x = k, तो x³ + 1/x³ = k³ − 3k",
    formula_en: "If x + 1/x = k, then x³ + 1/x³ = k³ − 3k",
    solution_hi: "<b>1. दोनों पक्षों का घन (Cube) करने पर:</b><br>• (x + 1/x)³ = x³ + 1/x³ + 3(x + 1/x)<br><br><b>2. मान रखने पर (k = 5):</b><br>• 5³ = x³ + 1/x³ + 3(5)<br>• x³ + 1/x³ = 125 − 15 = <b>110</b>",
    solution_en: "<b>1. Using Cubic Identity:</b><br>• x³ + 1/x³ = (x + 1/x)³ − 3(x + 1/x)<br><br><b>2. Substitute k = 5:</b><br>• 5³ − 3(5) = 125 − 15 = <b>110</b>",
    trick_hi: "प्लस से प्लस का क्यूब पूछे तो सीधे लगाएं: k³ − 3k = 5³ − 3×5 = 125 − 15 = 110!",
    trick_en: "Shortcut for + to + cube: k³ − 3k = 125 − 15 = 110!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#3730a3" text-anchor="middle">यदि x + 1/x = k  ➔  x³ + 1/x³ = k³ − 3k</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">k = 5  ➔  5³ − 3(5) = 125 − 15</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#4f46e5" text-anchor="middle">सही उत्तर = 110</text>
    </svg>`
  },

  // Q24 Target Key: D (316)
  {
    id: 24,
    topic: "बीजगणित — सूत्र आधारित (Algebra)",
    question_hi: "यदि a − b = 4 और ab = 21 हो, तो a³ − b³ का मान कितना होगा?",
    question_en: "If a − b = 4 and ab = 21, what is the value of a³ − b³?",
    options_hi: ["(a) 280", "(b) 343", "(c) 296", "(d) 316"],
    options_en: ["(a) 280", "(b) 343", "(c) 296", "(d) 316"],
    answer: "(d)",
    formula_hi: "बीजगणितीय सर्वसमिका: a³ − b³ = (a − b)³ + 3ab(a − b)",
    formula_en: "Algebraic Identity: a³ − b³ = (a − b)³ + 3ab(a − b)",
    solution_hi: "<b>1. सूत्र का प्रयोग:</b><br>• a³ − b³ = (a − b)³ + 3ab(a − b)<br><br><b>2. दिए गए मान रखने पर:</b><br>• = (4)³ + 3(21)(4)<br>• = 64 + 252 = <b>316</b>",
    solution_en: "<b>1. Apply Identity:</b><br>• a³ − b³ = (a − b)³ + 3ab(a − b)<br><br><b>2. Substitution:</b><br>• 4³ + 3(21)(4) = 64 + 252 = <b>316</b>",
    trick_hi: "वैल्यू पुटिंग ट्रिक: 21 के ऐसे गुणनखंड जिनका अंतर 4 हो ➔ a = 7, b = 3; अतः 7³ − 3³ = 343 − 27 = 316!",
    trick_en: "Value Putting: 7 × 3 = 21 & 7 − 3 = 4 ➔ 7³ − 3³ = 343 − 27 = 316!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#92400e" text-anchor="middle">a³ − b³ = (a − b)³ + 3ab(a − b)</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle">64 + 3 × 21 × 4 = 64 + 252 (या 7³ − 3³)</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#d97706" text-anchor="middle">सही उत्तर = 316</text>
    </svg>`
  },

  // Q25 Target Key: B (3)
  {
    id: 25,
    topic: "बीजगणित — सूत्र आधारित (Algebra)",
    question_hi: "यदि x + y + z = 0 हो, तो (x² / yz) + (y² / zx) + (z² / xy) का मान क्या होगा?",
    question_en: "If x + y + z = 0, then what is the value of (x² / yz) + (y² / zx) + (z² / xy)?",
    options_hi: ["(a) 0", "(b) 3", "(c) 1", "(d) −3"],
    options_en: ["(a) 0", "(b) 3", "(c) 1", "(d) −3"],
    answer: "(b)",
    formula_hi: "यदि x + y + z = 0, तो x³ + y³ + z³ = 3xyz",
    formula_en: "Conditional Identity: If x + y + z = 0, then x³ + y³ + z³ = 3xyz",
    solution_hi: "<b>1. लघुत्तम समापवर्त्य (LCM = xyz) लेने पर:</b><br>• (x² / yz) + (y² / zx) + (z² / xy) = (x³ + y³ + z³) / xyz<br><br><b>2. सर्वसमिका का प्रयोग:</b><br>• चूँकि x + y + z = 0, अतः x³ + y³ + z³ = 3xyz<br>• मान रखने पर: 3xyz / xyz = <b>3</b>",
    solution_en: "<b>1. Take LCM (xyz):</b><br>• Expression = (x³ + y³ + z³) / xyz<br><br><b>2. Apply Conditional Identity:</b><br>• Since x + y + z = 0 ⇒ x³ + y³ + z³ = 3xyz<br>• Result = 3xyz / xyz = <b>3</b>",
    trick_hi: "वैल्यू पुटिंग से जाँचें: x = 1, y = 1, z = −2 रखें ➔ (−1/2) + (−1/2) + 4 = −1 + 4 = 3!",
    trick_en: "Put x = 1, y = 1, z = −2 ➔ −0.5 − 0.5 + 4 = 3!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">यदि x + y + z = 0  ➔  x³ + y³ + z³ = 3xyz</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">(x³ + y³ + z³) / xyz = 3xyz / xyz</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#059669" text-anchor="middle">सही उत्तर = 3</text>
    </svg>`
  },

  // =======================================================================
  // 🧠 8. तर्कशक्ति (Reasoning - 5 Questions) [Q26 - Q30]
  // =======================================================================

  // Q26 Target Key: C (222)
  {
    id: 26,
    topic: "तर्कशक्ति (Reasoning)",
    question_hi: "दी गई संख्या श्रृंखला में प्रश्नवाचक चिह्न (?) के स्थान पर कौन-सी संख्या आएगी? — 2, 10, 30, 68, 130, ?",
    question_en: "Which number will replace the question mark (?) in the following number series? — 2, 10, 30, 68, 130, ?",
    options_hi: ["(a) 216", "(b) 210", "(c) 222", "(d) 232"],
    options_en: ["(a) 216", "(b) 210", "(c) 222", "(d) 232"],
    answer: "(c)",
    formula_hi: "श्रृंखला का नियम: n³ + n  [जहाँ n = 1, 2, 3, 4, 5, 6]",
    formula_en: "Series Pattern: n³ + n  [where n = 1, 2, 3, 4, 5, 6]",
    solution_hi: "<b>1. पैटर्न की पहचान:</b><br>• 1³ + 1 = 1 + 1 = 2<br>• 2³ + 2 = 8 + 2 = 10<br>• 3³ + 3 = 27 + 3 = 30<br>• 4³ + 4 = 64 + 4 = 68<br>• 5³ + 5 = 125 + 5 = 130<br><br><b>2. अगला पद:</b><br>• 6³ + 6 = 216 + 6 = <b>222</b>",
    solution_en: "<b>1. Pattern Analysis:</b><br>• 1³+1=2, 2³+2=10, 3³+3=30, 4³+4=68, 5³+5=130<br><br><b>2. Next Term:</b><br>• 6³ + 6 = 216 + 6 = <b>222</b>",
    trick_hi: "तेजी से बढ़ती श्रृंखला में हमेशा घन (Cube) के पास की संख्या देखें: 130 = 5³+5, तो अगला = 6³+6 = 222!",
    trick_en: "Spot cubes in fast-growing series: 5³+5 = 130 ➔ 6³+6 = 222!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
      <text x="175" y="44" font-size="11.5" font-weight="800" fill="#1e40af" text-anchor="middle">1³+1=2 | 2³+2=10 | 3³+3=30 | 4³+4=68 | 5³+5=130</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">अगला पद = 6³ + 6 = 216 + 6</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#2563eb" text-anchor="middle">सही उत्तर = 222</text>
    </svg>`
  },

  // Q27 Target Key: A (OJBSC)
  {
    id: 27,
    topic: "तर्कशक्ति (Reasoning)",
    question_hi: "किसी निश्चित कूट भाषा (Code Language) में 'SMART' को 'USBNT' लिखा जाता है। उसी कूट भाषा में 'BRAIN' को कैसे लिखा जाएगा?",
    question_en: "In a certain code language, 'SMART' is written as 'USBNT'. How will 'BRAIN' be written in the same code language?",
    options_hi: ["(a) OJBSC", "(b) CSBJO", "(c) OJCBS", "(d) PJBSC"],
    options_en: ["(a) OJBSC", "(b) CSBJO", "(c) OJCBS", "(d) PJBSC"],
    answer: "(a)",
    formula_hi: "कूट नियम: पहले शब्द के अक्षरों को उल्टा (Reverse) करें, फिर प्रत्येक अक्षर में +1 जोड़ें",
    formula_en: "Coding Rule: Reverse the word first, then shift each letter by +1",
    solution_hi: "<b>1. 'SMART' के नियम की जाँच:</b><br>• उल्टा करने पर: S M A R T ➔ T R A M S<br>• प्रत्येक में +1: T+1=U, R+1=S, A+1=B, M+1=N, S+1=T ⇒ <b>USBNT</b><br><br><b>2. 'BRAIN' पर यही नियम लागू करने पर:</b><br>• उल्टा करने पर: B R A I N ➔ N I A R B<br>• प्रत्येक में +1: N+1=O, I+1=J, A+1=B, R+1=S, B+1=C ⇒ <b>OJBSC</b>",
    solution_en: "<b>1. Decode 'SMART':</b><br>• Reverse: TRAMS ➔ (+1 to each) ➔ USBNT<br><br><b>2. Encode 'BRAIN':</b><br>• Reverse: NIARB ➔ (+1 to each) ➔ <b>OJBSC</b>",
    trick_hi: "आखिरी अक्षर को पकड़ें: SMART का अंतिम T(+1)=U पहला बना; तो BRAIN का अंतिम N(+1)=O पहला और B(+1)=C अंतिम होगा ➔ OJBSC!",
    trick_en: "Check ends: N(+1)=O first and B(+1)=C last ➔ OJBSC!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
      <text x="175" y="44" font-size="12" font-weight="800" fill="#3730a3" text-anchor="middle">SMART ➔ Reverse: TRAMS ➔ (+1) ➔ USBNT</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#4338ca" text-anchor="middle">BRAIN ➔ Reverse: NIARB ➔ (+1)</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#4f46e5" text-anchor="middle">सही कूट = OJBSC</text>
    </svg>`
  },

  // Q28 Target Key: D (13 किमी, दक्षिण-पूर्व)
  {
    id: 28,
    topic: "तर्कशक्ति (Reasoning)",
    question_hi: "राहुल उत्तर दिशा की ओर 10 किमी चलता है, फिर दाएँ मुड़कर 12 किमी चलता है। इसके बाद वह पुनः दाएँ मुड़कर 15 किमी चलता है। अब वह अपने प्रारंभिक बिंदु से कितनी न्यूनतम दूरी और किस दिशा में है?",
    question_en: "Rahul walks 10 km North, then turns right and walks 12 km. Then he again turns right and walks 15 km. How far and in which direction is he now from his starting point?",
    options_hi: ["(a) 13 किमी, उत्तर-पूर्व", "(b) 17 किमी, दक्षिण-पूर्व", "(c) 15 किमी, दक्षिण-पश्चिम", "(d) 13 किमी, दक्षिण-पूर्व"],
    options_en: ["(a) 13 km, North-East", "(b) 17 km, South-East", "(c) 15 km, South-West", "(d) 13 km, South-East"],
    answer: "(d)",
    formula_hi: "न्यूनतम दूरी (पाइथागोरस प्रमेय) = √[(पूर्व-पश्चिम अंतर)² + (उत्तर-दक्षिण अंतर)²]",
    formula_en: "Shortest Distance = √[(East-West Diff)² + (North-South Diff)²]",
    solution_hi: "<b>1. दिशावार विस्थापन:</b><br>• उत्तर = 10 किमी, फिर दाएँ (पूर्व) = 12 किमी, फिर दाएँ (दक्षिण) = 15 किमी।<br>• शुद्ध उत्तर-दक्षिण अंतर = 15 दक्षिण − 10 उत्तर = 5 किमी दक्षिण।<br>• शुद्ध पूर्व-पश्चिम = 12 किमी पूर्व।<br><br><b>2. दूरी एवं दिशा:</b><br>• न्यूनतम दूरी = √(12² + 5²) = √(144 + 25) = √169 = <b>13 किमी</b><br>• दिशा = <b>दक्षिण-पूर्व (South-East)</b>",
    solution_en: "<b>1. Net Displacement:</b><br>• North-South: 15 S − 10 N = 5 km South<br>• East-West: 12 km East<br><br><b>2. Shortest Distance & Direction:</b><br>• √(12² + 5²) = √169 = <b>13 km, South-East</b>",
    trick_hi: "NESW ट्रिक: N=10, E=12, S=15 ➔ विपरीत (S−N) = 5S और 12E ➔ त्रिक (5, 12, 13) = 13 किमी, दक्षिण-पूर्व!",
    trick_en: "NESW Trick: 15S − 10N = 5S & 12E ➔ Triplet (5, 12, 13) = 13 km South-East!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <line x1="90" y1="68" x2="90" y2="22" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="90" y1="22" x2="210" y2="22" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="210" y1="22" x2="210" y2="95" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="90" y1="68" x2="210" y2="95" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4 2"/>
      <circle cx="90" cy="68" r="4.5" fill="#16a34a"/>
      <circle cx="210" cy="95" r="4.5" fill="#dc2626"/>
      <text x="65" y="48" font-size="10.5" font-weight="800" fill="#1e40af" text-anchor="middle">10 N</text>
      <text x="150" y="16" font-size="10.5" font-weight="800" fill="#1e40af" text-anchor="middle">12 E</text>
      <text x="232" y="60" font-size="10.5" font-weight="800" fill="#1e40af" text-anchor="middle">15 S</text>
      <text x="288" y="88" font-size="11.5" font-weight="900" fill="#dc2626" text-anchor="middle">13 किमी (SE)</text>
      <text x="64" y="82" font-size="10" font-weight="800" fill="#15803d" text-anchor="middle">प्रारंभ</text>
    </svg>`
  },

  // Q29 Target Key: B (भांजा / Nephew)
  {
    id: 29,
    topic: "तर्कशक्ति (Reasoning)",
    question_hi: "एक तस्वीर की ओर इशारा करते हुए अमित ने कहा, \"वह मेरे दादा के इकलौते पुत्र की इकलौती पुत्री का पुत्र है।\" तस्वीर में दिख रहा लड़का अमित का क्या लगता है?",
    question_en: "Pointing to a photograph, Amit said, \"He is the son of the only daughter of the only son of my grandfather.\" How is the boy in the photograph related to Amit?",
    options_hi: ["(a) भाई (Brother)", "(b) भांजा (Nephew)", "(c) चचेरा भाई (Cousin)", "(d) पुत्र (Son)"],
    options_en: ["(a) Brother", "(b) Nephew", "(c) Cousin", "(d) Son"],
    answer: "(b)",
    formula_hi: "रक्त संबंध ट्रिक: वाक्य को हमेशा 'मेरे' (वक्ता) से शुरू करके चरणबद्ध तोड़ें",
    formula_en: "Blood Relation Rule: Break the sentence step-by-step starting from 'My' (Speaker)",
    solution_hi: "<b>1. संबंधों का चरणबद्ध विश्लेषण:</b><br>• अमित के दादा का इकलौता पुत्र = <b>अमित के पिता</b><br>• अमित के पिता की इकलौती पुत्री = <b>अमित की बहन</b><br>• अमित की बहन का पुत्र = <b>अमित का भांजा (Nephew)</b><br><br><b>2. निष्कर्ष:</b><br>• तस्वीर वाला लड़का अमित का <b>भांजा (Nephew)</b> है।",
    solution_en: "<b>1. Step-by-Step Breakdown:</b><br>• Only son of Amit's grandfather = <b>Amit's Father</b><br>• Only daughter of Amit's father = <b>Amit's Sister</b><br>• Son of Amit's sister = <b>Amit's Nephew</b>",
    trick_hi: "पीछे से या 'मेरे' से जोड़ें: दादा का इकलौता बेटा (पिता) ➔ उनकी इकलौती बेटी (बहन) ➔ उसका बेटा = भांजा!",
    trick_en: "Grandfather's only son (Father) ➔ his only daughter (Sister) ➔ her son = Nephew!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="18" width="310" height="78" rx="10" fill="#fdf4ff" stroke="#c026d3" stroke-width="1.8"/>
      <text x="175" y="44" font-size="11.5" font-weight="800" fill="#86198f" text-anchor="middle">दादा ➔ इकलौता पुत्र (पिता) ➔ इकलौती पुत्री (बहन)</text>
      <text x="175" y="66" font-size="12" font-weight="800" fill="#a21caf" text-anchor="middle">बहन का पुत्र = अमित का भांजा</text>
      <text x="175" y="87" font-size="14" font-weight="900" fill="#c026d3" text-anchor="middle">सही उत्तर = भांजा (Nephew)</text>
    </svg>`
  },

  // Q30 Target Key: C (40)
  {
    id: 30,
    topic: "तर्कशक्ति (Reasoning)",
    question_hi: "छात्रों की एक पंक्ति में मोहन बाएँ से 14वें स्थान पर और सोहन दाएँ से 18वें स्थान पर है। यदि वे दोनों आपस में अपना स्थान बदल लें, तो मोहन बाएँ से 23वें स्थान पर आ जाता है। पंक्ति में कुल कितने छात्र हैं?",
    question_en: "In a row of students, Mohan is 14th from the left and Sohan is 18th from the right. If they interchange their positions, Mohan becomes 23rd from the left. How many total students are there in the row?",
    options_hi: ["(a) 39", "(b) 41", "(c) 40", "(d) 42"],
    options_en: ["(a) 39", "(b) 41", "(c) 40", "(d) 42"],
    answer: "(c)",
    formula_hi: "स्थान परिवर्तन के बाद कुल छात्र = (एक व्यक्ति का नया स्थान + दूसरे का पुराना स्थान) − 1",
    formula_en: "Total Students = (New Position of 1st + Old Position of 2nd) − 1",
    solution_hi: "<b>1. स्थान का मिलान:</b><br>• स्थान बदलने पर मोहन, सोहन की पुरानी जगह पर बैठता है।<br>• अतः वही एक स्थान बाएँ से 23वाँ और दाएँ से 18वाँ है।<br><br><b>2. कुल छात्रों की संख्या:</b><br>• Total = (बायाँ + दायाँ) − 1<br>• = (23 + 18) − 1 = 41 − 1 = <b>40</b>",
    solution_en: "<b>1. Position Overlap:</b><br>• After interchanging, the same seat is 23rd from the left and 18th from the right.<br><br><b>2. Total Students:</b><br>• Total = (23 + 18) − 1 = <b>40</b>",
    trick_hi: "क्रॉस जोड़कर 1 घटाएं: मोहन का नया (23) + सोहन का पुराना (18) − 1 = 40 छात्र!",
    trick_en: "Cross-add & subtract 1: Mohan's New (23) + Sohan's Old (18) − 1 = 40!",
    diagram_svg: `<svg viewBox="0 0 350 115" width="100%" height="110" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="50" x2="320" y2="50" stroke="#475569" stroke-width="2.5"/>
      <circle cx="110" cy="50" r="6" fill="#3b82f6"/>
      <circle cx="220" cy="50" r="6" fill="#10b981"/>
      <text x="110" y="34" font-size="10.5" font-weight="800" fill="#1d4ed8" text-anchor="middle">मोहन (14वाँ L)</text>
      <text x="220" y="34" font-size="10.5" font-weight="800" fill="#047857" text-anchor="middle">23वाँ L / 18वाँ R</text>
      <text x="175" y="88" font-size="12.5" font-weight="900" fill="#065f46" text-anchor="middle">कुल छात्र = (23 + 18) − 1 = 40</text>
    </svg>`
  }
];

if (typeof window !== 'undefined') {
  window.questions = questions;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = questions;
}
