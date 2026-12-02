const PROFILES = {
  cafe: {
    bizName: "Kape Montalban",
    navOfferings: "Menu",
    navCta: "Reserve a Seat",
    eyebrow: "Rodriguez (Montalban), Rizal • Open Daily",
    heroTitle: "Specialty Coffee, Fast Wi-Fi & Quiet Study Seats.",
    heroDesc: "Crafted espresso, student-friendly drinks, and accessible power outlets — backed by an instant 24/7 AI assistant so customers never wait for replies.",
    heroCta1: "Reserve a Study Seat",
    trust: ["✓ 100 Mbps Fiber Wi-Fi", "✓ Power Outlets Every Table", "✓ Near Colegio De Montalban"],
    status: "● Open Today: 8:00 AM – 10:00 PM",
    cardTag: "Instant AI Replies",
    cardHeading: "Bestsellers Today",
    quickList: [
      { name: "Iced Spanish Latte", sub: "16oz Signature Blend", price: "₱135" },
      { name: "Sea Salt Caramel Cold Brew", sub: "Smooth 14-hr Steep", price: "₱145" },
      { name: "3-Hour Student Study Pass", sub: "1 Drink + High-Speed Wi-Fi + Socket", price: "₱199" }
    ],
    footNote: "Ask the AI chat below about Wi-Fi, sockets, menu prices, or group reservations.",
    offEyebrow: "Transparent PHP Pricing",
    offTitle: "Menu & Study Packages",
    offerings: [
      { title: "Iced Spanish Latte", price: "₱135", badge: "Bestseller", desc: "Double-shot local Arabica espresso with creamy sweetened milk." },
      { title: "Matcha Cloud Latte", price: "₱150", badge: "Non-Coffee", desc: "Ceremonial-grade Uji matcha whisked over oat or fresh milk." },
      { title: "Sea Salt Caramel", price: "₱145", badge: "Favorite", desc: "Balanced sweet-salty cold brew topped with house cream foam." },
      { title: "3-Hr Study Pass", price: "₱199", badge: "Student Deal", desc: "Includes 1 regular drink, fast Wi-Fi voucher, and dedicated socket." },
      { title: "Barkada Table (4 Pax)", price: "₱699", badge: "Group Bundle", desc: "4 iced drinks + sharing nachos/pastries + 4 hours study access." },
      { title: "Event / Bulk Coffee Box", price: "₱1,450", badge: "10–12 Cups", desc: "Ready-to-pour espresso box for meetings, thesis defenses, or events." }
    ],
    featTitle: "Why Students & Remote Workers Pick Us",
    features: [
      { title: "Zero Messenger Waiting", desc: "Customers get instant answers on menu prices, open tables, and Wi-Fi rules 24/7." },
      { title: "Work & Study Ready", desc: "Dedicated fiber internet, backup power, and calm playlists built for deep focus." },
      { title: "Mobile-First Ordering", desc: "Fast booking & pre-order inquiries right from Facebook, Instagram, or Google Maps." }
    ],
    visitTitle: "Visit Kape Montalban",
    visitRows: [
      { label: "Location", value: "E. Rodriguez Hwy, Brgy. San Jose, Rodriguez (Montalban), Rizal" },
      { label: "Operating Hours", value: "Monday – Sunday, 8:00 AM – 10:00 PM" },
      { label: "Parking & Delivery", value: "Free street/bike parking • Available for Lalamove / Grab pick-up" }
    ],
    formTitle: "Reserve a Table / Pre-Order",
    selectLabel: "Select Package or Drink",
    options: ["3-Hr Study Pass (₱199)", "Barkada Table for 4 (₱699)", "Bulk Coffee Box (₱1,450)", "Regular Dine-In Seat"],
    aiTitle: "Kape Montalban AI Helper",
    aiGreeting: "Hi! 👋 Welcome to **Kape Montalban**. Ask me anything about our menu prices, Wi-Fi & sockets, hours, or seat reservations!",
    chips: ["Menu & prices?", "May Wi-Fi & sockets?", "Open hours?", "How to reserve?"],
    faq: [
      { keys: ["price", "magkano", "menu", "coffee", "latte", "matcha", "pass"], ans: "Our bestsellers: Iced Spanish Latte (₱135), Sea Salt Caramel (₱145), Matcha Cloud (₱150), and our 3-Hour Student Study Pass with 1 drink + Wi-Fi + outlet is only ₱199!" },
      { keys: ["wifi", "wi-fi", "socket", "outlet", "laptop", "study", "wfh"], ans: "Yes! We have 100 Mbps fiber Wi-Fi and accessible power outlets at every table. Students & WFH guests love our ₱199 3-Hour Study Pass." },
      { keys: ["open", "hour", "oras", "schedule", "close"], ans: "We're open daily (Mon–Sun) from 8:00 AM to 10:00 PM!" },
      { keys: ["where", "location", "saan", "address", "parking", "deliver"], ans: "We're along E. Rodriguez Hwy, Brgy. San Jose, Montalban, Rizal — with free bike/street parking and Grab/Lalamove pick-up available." },
      { keys: ["reserve", "book", "table", "barkada", "group"], ans: "Super easy! Just fill out the Quick Reservation form on this page (takes 15 seconds) and we'll confirm your seat immediately." }
    ]
  },
  clinic: {
    bizName: "Rizal Smile Dental Studio",
    navOfferings: "Services",
    navCta: "Book Appointment",
    eyebrow: "Montalban & San Mateo, Rizal • Gentle Modern Care",
    heroTitle: "Stress-Free Dental Care & Transparent Pricing.",
    heroDesc: "Oral prophylaxis, painless restorations, braces, and whitening — with instant 24/7 AI answers for patient FAQs, pricing estimates, and fast appointment booking.",
    heroCta1: "Book Dental Visit",
    trust: ["✓ Licensed PRC Dentists", "✓ Strict Sterilization", "✓ Braces Installment Plans"],
    status: "● Clinic Open: Mon–Sat, 9:00 AM – 6:00 PM",
    cardTag: "24/7 Patient FAQ",
    cardHeading: "Most Requested Treatments",
    quickList: [
      { name: "Oral Prophylaxis (Cleaning)", sub: "Gentle ultrasonic scaling + polish", price: "From ₱1,000" },
      { name: "Tooth Restoration (Pasta)", sub: "Natural tooth-colored composite", price: "From ₱1,000" },
      { name: "Metal Braces Package", sub: "Flexible monthly installment available", price: "₱5,000 DP" }
    ],
    footNote: "Have questions on braces, HMO, or slot availability? Ask our AI assistant below.",
    offEyebrow: "Clear Starter Rates",
    offTitle: "Dental Treatments & Packages",
    offerings: [
      { title: "Oral Prophylaxis (Cleaning)", price: "From ₱1,000", badge: "Preventive", desc: "Removes plaque & tartar gently with ultrasonic scaler and fluoride polish." },
      { title: "Composite Filling (Pasta)", price: "From ₱1,000", badge: "Restorative", desc: "Seamless, natural-looking cavity repair done comfortably in one visit." },
      { title: "Tooth Extraction (Bunot)", price: "From ₱1,200", badge: "Gentle Care", desc: "Painless local anesthesia with complete post-op recovery guidance." },
      { title: "Orthodontic Braces", price: "₱5,000 DP", badge: "Installment", desc: "Includes consultation & monthly adjustment plan tailored to students/pros." },
      { title: "Teeth Whitening", price: "₱4,500", badge: "Cosmetic", desc: "Safe in-clinic whitening for noticeably brighter smiles in 60 minutes." },
      { title: "Check-Up & Consultation", price: "₱500", badge: "Waived w/ Proc", desc: "Full oral exam & clear treatment plan with zero surprise fees." }
    ],
    featTitle: "Why Clinics Upgrade to This System",
    features: [
      { title: "Saves Staff Hours Daily", desc: "AI instantly answers 'Magkano braces?', 'Accept ba kayo ng HMO?', and clinic hours." },
      { title: "Pre-Qualified Bookings", desc: "Patients pick their treatment & preferred slot before messaging your front desk." },
      { title: "Mobile Trust Factor", desc: "Looks credible on Google Maps & Facebook — turning browsers into booked patients." }
    ],
    visitTitle: "Visit Our Rizal Clinic",
    visitRows: [
      { label: "Clinic Address", value: "2nd Floor, Gen. Luna / Mabini Corridor, Montalban – San Mateo, Rizal" },
      { label: "Clinic Hours", value: "Monday – Saturday, 9:00 AM – 6:00 PM (Walk-ins & Appointments)" },
      { label: "Payments & HMO", value: "Cash, GCash, Maya, Bank Transfer • Selected HMOs accepted" }
    ],
    formTitle: "Request an Appointment Slot",
    selectLabel: "Select Treatment",
    options: ["Oral Prophylaxis / Cleaning", "Tooth Filling (Pasta)", "Braces Consultation", "Tooth Extraction (Bunot)", "Teeth Whitening"],
    aiTitle: "Dental Clinic AI Receptionist",
    aiGreeting: "Hello! 👋 Welcome to **Rizal Smile Dental Studio**. Ask me about cleaning/braces prices, clinic hours, GCash/HMO, or booking a slot!",
    chips: ["Magkano cleaning?", "Braces installment?", "Clinic hours?", "How to book?"],
    faq: [
      { keys: ["clean", "prophylaxis", "pasta", "filling", "bunot", "extract", "price", "magkano"], ans: "Starter rates: Cleaning (Oral Prophylaxis) starts at ₱1,000, Pasta (Filling) starts at ₱1,000, Extraction starts at ₱1,200, and Consultation is ₱500 (waived if you proceed with treatment)." },
      { keys: ["brace", "ortho", "installment", "dp", "downpayment"], ans: "Our Metal Braces package starts at ₱5,000 downpayment with student-friendly monthly adjustments! Book a quick consultation so our dentist can check your bite." },
      { keys: ["open", "hour", "oras", "schedule", "sunday", "walk"], ans: "We're open Monday to Saturday, 9:00 AM – 6:00 PM. Both appointments and walk-ins are welcome (booked slots get priority!)." },
      { keys: ["hmo", "gcash", "maya", "pay", "card", "location", "saan"], ans: "We accept Cash, GCash, Maya, bank transfer, and selected HMOs. We're conveniently located along the Montalban–San Mateo corridor in Rizal." },
      { keys: ["book", "appoint", "slot", "sched"], ans: "Fill out the Appointment form on this page with your preferred day & treatment — our clinic coordinator confirms slots right away!" }
    ]
  }
};

let currentMode = "cafe";

function renderProfile(mode) {
  currentMode = mode;
  document.body.setAttribute("data-mode", mode);
  const p = PROFILES[mode];

  document.querySelectorAll(".mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });

  document.getElementById("biz-name").textContent = p.bizName;
  document.getElementById("nav-offerings").textContent = p.navOfferings;
  document.getElementById("nav-cta").textContent = p.navCta;
  document.getElementById("hero-eyebrow").textContent = p.eyebrow;
  document.getElementById("hero-title").textContent = p.heroTitle;
  document.getElementById("hero-desc").textContent = p.heroDesc;
  document.getElementById("hero-cta-1").textContent = p.heroCta1;
  document.getElementById("card-status").textContent = p.status;
  document.getElementById("card-tag").textContent = p.cardTag;
  document.getElementById("card-heading").textContent = p.cardHeading;
  document.getElementById("card-foot-note").textContent = p.footNote;
  document.getElementById("off-eyebrow").textContent = p.offEyebrow;
  document.getElementById("off-title").textContent = p.offTitle;
  document.getElementById("feat-title").textContent = p.featTitle;
  document.getElementById("visit-title").textContent = p.visitTitle;
  document.getElementById("form-title").textContent = p.formTitle;
  document.getElementById("inq-select-label").textContent = p.selectLabel;
  document.getElementById("foot-biz").textContent = p.bizName;
  document.getElementById("ai-title").textContent = p.aiTitle;

  document.getElementById("trust-row").innerHTML = p.trust.map((t) => `<span>${t}</span>`).join("");

  document.getElementById("hero-quick-list").innerHTML = p.quickList
    .map(
      (item) => `
      <div class="q-item">
        <div>
          <div class="q-name">${item.name}</div>
          <div class="q-sub">${item.sub}</div>
        </div>
        <div class="q-price">${item.price}</div>
      </div>`
    )
    .join("");

  document.getElementById("offerings-grid").innerHTML = p.offerings
    .map(
      (o) => `
      <div class="off-card">
        <span class="off-badge">${o.badge}</span>
        <div class="off-top">
          <div class="off-title">${o.title}</div>
          <div class="off-price">${o.price}</div>
        </div>
        <p class="off-desc">${o.desc}</p>
      </div>`
    )
    .join("");

  document.getElementById("features-grid").innerHTML = p.features
    .map(
      (f) => `
      <div class="feat-card">
        <h4>${f.title}</h4>
        <p>${f.desc}</p>
      </div>`
    )
    .join("");

  document.getElementById("visit-rows").innerHTML = p.visitRows
    .map(
      (r) => `
      <div class="info-row">
        <strong>${r.label}</strong>
        <span>${r.value}</span>
      </div>`
    )
    .join("");

  document.getElementById("inq-service").innerHTML = p.options
    .map((opt) => `<option value="${opt}">${opt}</option>`)
    .join("");

  // Reset AI Chat for selected niche
  const msgBox = document.getElementById("ai-messages");
  msgBox.innerHTML = `<div class="msg bot">${p.aiGreeting.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")}</div>`;

  const chipsBox = document.getElementById("ai-chips");
  chipsBox.innerHTML = p.chips
    .map((c) => `<button type="button" class="chip">${c}</button>`)
    .join("");
  chipsBox.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => handleAiMessage(chip.textContent));
  });
}

function getAiReply(text) {
  const q = text.toLowerCase();
  const p = PROFILES[currentMode];
  for (const rule of p.faq) {
    if (rule.keys.some((k) => q.includes(k))) {
      return rule.ans;
    }
  }
  return `Thanks for asking! For custom requests at ${p.bizName}, fill out the quick form on this page and our team will reply right away. (Demo tip: Renmar can customize this AI widget with your exact business FAQs or live Gemini/Groq API!)`;
}

function handleAiMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  const box = document.getElementById("ai-messages");
  const u = document.createElement("div");
  u.className = "msg user";
  u.textContent = clean;
  box.appendChild(u);

  setTimeout(() => {
    const b = document.createElement("div");
    b.className = "msg bot";
    b.textContent = getAiReply(clean);
    box.appendChild(b);
    box.scrollTop = box.scrollHeight;
  }, 260);
  box.scrollTop = box.scrollHeight;
}

// Events
document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => renderProfile(btn.dataset.mode));
});

const aiPanel = document.getElementById("ai-panel");
function openChat() {
  aiPanel.classList.add("open");
  aiPanel.setAttribute("aria-hidden", "false");
  document.getElementById("ai-input").focus();
}
document.getElementById("ai-fab").addEventListener("click", () => {
  if (aiPanel.classList.contains("open")) {
    aiPanel.classList.remove("open");
    aiPanel.setAttribute("aria-hidden", "true");
  } else {
    openChat();
  }
});
document.getElementById("ai-close").addEventListener("click", () => {
  aiPanel.classList.remove("open");
  aiPanel.setAttribute("aria-hidden", "true");
});
document.getElementById("open-ai-hero").addEventListener("click", openChat);
document.getElementById("open-ai-menu").addEventListener("click", openChat);

document.getElementById("ai-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("ai-input");
  handleAiMessage(input.value);
  input.value = "";
});

document.getElementById("inquiry-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("inq-name").value.trim();
  const service = document.getElementById("inq-service").value;
  document.getElementById("form-status").textContent =
    `✓ Demo inquiry received for ${name} (${service})! In a live client site, this sends straight to Messenger, Email, or Google Sheets.`;
  e.target.reset();
});

renderProfile("cafe");
