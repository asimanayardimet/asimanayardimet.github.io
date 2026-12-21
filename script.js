/* =================================================================
   Həsən & Hüseyn — charity site
   Translations + lightbox + copy + gallery injection + animations
================================================================= */

// ---------- TRANSLATIONS ----------
const I18N = {
  az: {
    "hero.title":        "İki oğlumun ürəyi xəstədir, tək bacarmıram. Bir ana kimi xahiş edirəm: yaşamalarına kömək olun",
    "hero.sign":         "Uşaqların anası",
    "hero.photoTag":     "Həsən və Hüseyn nənələri ilə",
    "hero.names":        "Həsən və Hüseyn Cəfərov",
    "hero.holder":       "Kart sahibi",
    "hero.holderRole":   "nənələri",
    "hero.badge":        "Təcili yardım kampaniyası",
    "cta.donate":        "Yardım et",
    "cta.story":         "Hekayəni oxu",
    "cta.cards":         "Kartlara bax",
    "cta.top":           "Yuxarı qalx",
    "cta.whatsapp":      "WhatsApp ilə əlaqə",
    "wa.bubble":         "Ailə ilə əlaqə saxla",
    "cta.docs":          "Sənədlərə bax",

    "story.title":       "Hekayələri",
    "story.quote": "Aparat yerləşdirilməsə, ürək hər an fəaliyyətini dayandıra bilər.",
    "story.h1": "Diaqnoz",
    "story.p1": "Əkiz qardaşlar Həsən və Hüseyn ağır ürək qüsuru ilə mübarizə aparırlar. Onların ürəyində dəlik var və ciddi ürək ritm pozğunluğu (paroksizm) aşkarlanıb.",
    "story.h2": "Təhlükə nədir",
    "story.p2": "Həkimlər bildirir ki, ürəyin fəaliyyətini qorumaq üçün təcili olaraq ürəyə xüsusi aparat yerləşdirilməlidir.",
    "story.h3": "Nə lazımdır",
    "story.p3": "Təəssüf ki, bu əməliyyatın Azərbaycanda mümkün müalicəsi yoxdur. Həkimlərin tövsiyəsi ilə uşaqların İsraildə əməliyyat olunması planlaşdırılır.",

    "condition.title":   "Tibbi Vəziyyət",
    "condition.hasan":   "Anadangəlmə ürək qüsuru: ürəkdə dəlik. <span class=\"medical\">(tibbi: VSD ~9 mm, PFO, aberran bant)</span>",
    "condition.huseyn":  "Anadangəlmə ürək qüsuru: ürəkdə dəlik. <span class=\"medical\">(tibbi: VSD ~9 mm, PFO, aberran bant)</span>",

    "gallery.title":     "Həsən-Hüseynin gözündən",

    "docs.title":        "Rəsmi Sənədlər",
    "docs.caption":      "Bu sənədlər diaqnozu və müalicənin Azərbaycanda mümkün olmamasını təsdiq edir.",

    "donate.title":      "Yardım Etmək Üçün",
    "donate.caption":    "Bütün kartlar ailənin adına qeydiyyatdadır.",
    "donate.copy":       "Kopyala",
    "donate.copied":     "Kopyalandı",

    "contact.cardTitle":     "Ailə",
    "contact.father":        "Ata",
    "contact.fatherName":    "Daşdəmir Cəfərov",
    "contact.address":       "Ünvan",
    "contact.addressValue":  "Sumqayıt şəhəri, 6-cı mikrorayon, Bina 35K, Mənzil 73 (kirayə)",
    "contact.phone":         "Telefon",

    "footer.note":       "© 2026 Həsən və Hüseyn Cəfərov",

    "paid.daysLeft":     "{n} gün qalıb",
    "paid.lastDay":      "Son gün"
  },

  tr: {
    "hero.title":        "İki oğlumun kalbi hasta, tek başıma yapamıyorum. Bir anne olarak rica ediyorum: yaşamaları için yardım edin",
    "hero.sign":         "Çocukların annesi",
    "hero.photoTag":     "Hasan ve Hüseyn nineleriyle",
    "hero.names":        "Həsən ve Hüseyn Cəfərov",
    "hero.holder":       "Kart sahibi",
    "hero.holderRole":   "nineleri",
    "hero.badge":        "Acil yardım kampanyası",
    "cta.donate":        "Yardım et",
    "cta.story":         "Hikayeyi oku",
    "cta.cards":         "Kartlara bak",
    "cta.top":           "Yukarı çık",
    "cta.whatsapp":      "WhatsApp ile iletişim",
    "wa.bubble":         "Aileyle iletişime geç",
    "cta.docs":          "Belgelere bak",

    "story.title":       "Hikayeleri",
    "story.quote": "Cihaz yerleştirilmezse kalp her an çalışmayı durdurabilir.",
    "story.h1": "Teşhis",
    "story.p1": "İkiz kardeşler Həsən ve Hüseyn ağır kalp kusuru ile mücadele ediyorlar. Kalplerinde delik var ve ciddi kalp ritim bozukluğu (paroksizm) tespit edildi.",
    "story.h2": "Tehlike nedir",
    "story.p2": "Doktorlar belirtiyor ki, kalbin işlevini korumak için acilen kalbe özel bir cihaz yerleştirilmelidir.",
    "story.h3": "Ne gerekiyor",
    "story.p3": "Maalesef bu ameliyatın Azerbaycan'da mümkün tedavisi yoktur. Doktorların tavsiyesi üzerine çocukların İsrail'de ameliyat olmaları planlanıyor.",

    "condition.title":   "Tıbbi Durum",
    "condition.hasan":   "Doğuştan kalp kusuru: kalpte delik. <span class=\"medical\">(tıbbi: VSD ~9 mm, PFO, aberran bant)</span>",
    "condition.huseyn":  "Doğuştan kalp kusuru: kalpte delik. <span class=\"medical\">(tıbbi: VSD ~9 mm, PFO, aberran bant)</span>",

    "gallery.title":     "Həsən ve Hüseyn'in gözünden",

    "docs.title":        "Resmi Belgeler",
    "docs.caption":      "Bu belgeler tanıyı ve tedavinin Azerbaycan'da mümkün olmadığını teyit ediyor.",

    "donate.title":      "Yardım için",
    "donate.caption":    "Tüm kartlar ailenin adına kayıtlıdır.",
    "donate.copy":       "Kopyala",
    "donate.copied":     "Kopyalandı",

    "contact.cardTitle":     "Aile",
    "contact.father":        "Baba",
    "contact.fatherName":    "Daşdəmir Cəfərov",
    "contact.address":       "Adres",
    "contact.addressValue":  "Sumqayıt şehri, 6. mikrorayon, Bina 35K, Daire 73 (kira)",
    "contact.phone":         "Telefon",

    "footer.note":       "© 2026 Həsən ve Hüseyn Cəfərov",

    "paid.daysLeft":     "{n} gün kaldı",
    "paid.lastDay":      "Son gün"
  },

  ru: {
    "hero.title":        "У обоих моих сыновей больное сердце, одной мне не справиться. Как мать прошу: помогите им жить",
    "hero.sign":         "Мама мальчиков",
    "hero.photoTag":     "Хасан и Хусейн с бабушкой",
    "hero.names":        "Хасан и Хусейн Джафаровы",
    "hero.holder":       "Владелец карты",
    "hero.holderRole":   "бабушка",
    "hero.badge":        "Срочная кампания помощи",
    "cta.donate":        "Помочь",
    "cta.story":         "Читать историю",
    "cta.cards":         "Посмотреть карты",
    "cta.top":           "Наверх",
    "cta.whatsapp":      "Написать в WhatsApp",
    "wa.bubble":         "Связаться с семьёй",
    "cta.docs":          "Посмотреть документы",

    "story.title":       "Их история",
    "story.quote": "Без установки аппарата сердце может остановиться в любой момент.",
    "story.h1": "Диагноз",
    "story.p1": "Братья-близнецы Хасан и Хусейн борются с тяжёлым пороком сердца. У них в сердце имеется отверстие, и выявлено серьёзное нарушение сердечного ритма (пароксизм).",
    "story.h2": "В чём опасность",
    "story.p2": "Врачи сообщают, что для сохранения работы сердца необходимо срочно установить специальный аппарат.",
    "story.h3": "Что нужно",
    "story.p3": "К сожалению, данная операция недоступна в Азербайджане. По рекомендации врачей планируется проведение операции в Израиле.",

    "condition.title":   "Медицинское состояние",
    "condition.hasan":   "Врождённый порок сердца: отверстие в сердце. <span class=\"medical\">(медицинский: ДМЖП ~9 мм, ООО, аберрантный пучок)</span>",
    "condition.huseyn":  "Врождённый порок сердца: отверстие в сердце. <span class=\"medical\">(медицинский: ДМЖП ~9 мм, ООО, аберрантный пучок)</span>",

    "gallery.title":     "Глазами Хасана и Хусейна",

    "docs.title":        "Официальные документы",
    "docs.caption":      "Эти документы подтверждают диагноз и то, что лечение в Азербайджане недоступно.",

    "donate.title":      "Реквизиты для помощи",
    "donate.caption":    "Все карты оформлены на семью.",
    "donate.copy":       "Копировать",
    "donate.copied":     "Скопировано",

    "contact.cardTitle":     "Семья",
    "contact.father":        "Отец",
    "contact.fatherName":    "Дашдемир Джафаров",
    "contact.address":       "Адрес",
    "contact.addressValue":  "г. Сумгаит, 6-й микрорайон, дом 35К, квартира 73 (съёмная)",
    "contact.phone":         "Телефон",

    "footer.note":       "© 2026 Хасан и Хусейн Джафаровы",

    "paid.daysLeft":     "Осталось дней: {n}",
    "paid.lastDay":      "Последний день"
  },

  en: {
    "hero.title":        "Both my sons have sick hearts, and I cannot do this alone. As a mother, I ask you: help them live",
    "hero.sign":         "The boys’ mother",
    "hero.photoTag":     "Hasan and Huseyn with their grandmother",
    "hero.names":        "Hasan and Huseyn Jafarov",
    "hero.holder":       "Cardholder",
    "hero.holderRole":   "grandmother",
    "hero.badge":        "Urgent fundraising campaign",
    "cta.donate":        "Donate",
    "cta.story":         "Read their story",
    "cta.cards":         "View cards",
    "cta.top":           "Back to top",
    "cta.whatsapp":      "Contact on WhatsApp",
    "wa.bubble":         "Contact the family",
    "cta.docs":          "View documents",

    "story.title":       "Their Story",
    "story.quote": "Without the device, the heart could stop at any moment.",
    "story.h1": "Diagnosis",
    "story.p1": "Twin brothers Hasan and Huseyn are battling a severe heart defect. They have a hole in their hearts, and a serious heart rhythm disorder (paroxysm) has been detected.",
    "story.h2": "The danger",
    "story.p2": "Doctors say that a special device must urgently be implanted in the heart to preserve its function.",
    "story.h3": "What is needed",
    "story.p3": "Unfortunately, this surgery is not available in Azerbaijan. On the doctors' recommendation, the surgery is planned to be carried out in Israel.",

    "condition.title":   "Medical Condition",
    "condition.hasan":   "Congenital heart defect: a hole in the heart. <span class=\"medical\">(medical: VSD ~9 mm, PFO, aberrant band)</span>",
    "condition.huseyn":  "Congenital heart defect: a hole in the heart. <span class=\"medical\">(medical: VSD ~9 mm, PFO, aberrant band)</span>",

    "gallery.title":     "Through Həsən & Hüseyn's eyes",

    "docs.title":        "Official Documents",
    "docs.caption":      "These documents confirm the diagnosis and that treatment is not available in Azerbaijan.",

    "donate.title":      "How to Donate",
    "donate.caption":    "All cards are registered in the family's name.",
    "donate.copy":       "Copy",
    "donate.copied":     "Copied",

    "contact.cardTitle":     "Family",
    "contact.father":        "Father",
    "contact.fatherName":    "Dashdamir Jafarov",
    "contact.address":       "Address",
    "contact.addressValue":  "Sumgayit city, 6th microdistrict, Building 35K, Apartment 73 (rented)",
    "contact.phone":         "Phone",

    "footer.note":       "© 2026 Hasan and Huseyn Jafarov",

    "paid.daysLeft":     "{n} days left",
    "paid.lastDay":      "Last day"
  }
};

// ---------- LANGUAGE SWITCHING ----------
const SUPPORTED = ["az", "tr", "ru", "en"];
const DEFAULT_LANG = "az";

function getStoredLang() {
  const stored = localStorage.getItem("lang");
  return SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
}

function applyLang(lang) {
  const dict = I18N[lang];
  if (!dict) return;

  document.documentElement.lang = lang;
  localStorage.setItem("lang", lang);

  // Update all i18n nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  renderPaidChip(dict);

  // Toggle active state on language buttons
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

function initLangSwitcher() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
}

// ---------- PAID DAYS LEFT ----------
// Neutral billing marker in the hero corner; PAID_UNTIL is set by the gate in <head>.
function renderPaidChip(dict) {
  const chip = document.getElementById("paidChip");
  if (!chip || !(window.PAID_UNTIL instanceof Date)) return;

  const days = Math.ceil((window.PAID_UNTIL - Date.now()) / 86400000);
  if (days <= 0) { chip.hidden = true; return; }

  const label = days === 1 ? dict["paid.lastDay"] : dict["paid.daysLeft"].replace("{n}", days);
  chip.textContent = days;
  chip.setAttribute("aria-label", label);
  chip.title = label;
  chip.classList.toggle("is-soon", days <= 3);
  chip.hidden = false;
}

// ---------- GALLERY & DOCS INJECTION ----------
const PHOTOS = Array.from({ length: 9 }, (_, i) => `images/photo-${i + 1}.jpg`);
const DOCS   = Array.from({ length: 5 }, (_, i) => `images/doc-${i + 1}.jpg`);

// Fixed album tilts (degrees) so the layout is the same on every visit.
const TILTS = [-1.6, 1.2, -0.6, 1.5, -1.1, 0.7, -1.4, 0.9, -0.4];

// Make a clickable tile reachable and openable from the keyboard too.
function makeOpenable(el, open) {
  el.tabIndex = 0;
  el.setAttribute("role", "button");
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });
}

function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  PHOTOS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.style.setProperty("--tilt", `${TILTS[idx % TILTS.length]}deg`);
    div.innerHTML = `<img src="${src}" alt="Həsən və Hüseyn, foto ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(PHOTOS, idx));
    grid.appendChild(div);
  });
}

function buildDocs() {
  const grid = document.getElementById("docsGrid");
  DOCS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "doc-item";
    div.innerHTML = `<img src="${src}" alt="Sənəd ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(DOCS, idx));
    grid.appendChild(div);
  });
}

// ---------- LIGHTBOX ----------
const lightbox     = document.getElementById("lightbox");
const lightboxImg  = document.getElementById("lightboxImg");
const lightboxClose= document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let lbList = [];
let lbIndex = 0;
// Track whether we've pushed a history entry for the open lightbox so the
// phone BACK button just closes the lightbox instead of leaving the site.
let lbStatePushed = false;

function openLightbox(list, idx) {
  lbList = list;
  lbIndex = idx;
  lightboxImg.src = list[idx];
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Push one history entry per open; navigation between photos shares it.
  if (!lbStatePushed) {
    history.pushState({ lightbox: true }, "");
    lbStatePushed = true;
  }
}

// fromPopstate=true means the browser has already popped the history entry
// (user pressed BACK / swiped back), so we must NOT call history.back() again.
function closeLightbox(fromPopstate) {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (lbStatePushed && !fromPopstate) {
    lbStatePushed = false;
    history.back();
  } else {
    lbStatePushed = false;
  }
}

function navLightbox(delta) {
  if (!lbList.length) return;
  lbIndex = (lbIndex + delta + lbList.length) % lbList.length;
  lightboxImg.src = lbList[lbIndex];
}

function initLightbox() {
  lightboxClose.addEventListener("click", () => closeLightbox(false));
  lightboxPrev.addEventListener("click", () => navLightbox(-1));
  lightboxNext.addEventListener("click", () => navLightbox(1));

  // Click outside image closes
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox(false);
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape")      closeLightbox(false);
    if (e.key === "ArrowLeft")   navLightbox(-1);
    if (e.key === "ArrowRight")  navLightbox(1);
  });

  // Phone BACK button / browser back closes the lightbox instead of the site.
  window.addEventListener("popstate", () => {
    if (lightbox.classList.contains("open")) closeLightbox(true);
  });
}

// ---------- COPY-TO-CLIPBOARD ----------
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }
}

function initCopyButtons() {
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    const labelEl = btn.querySelector(".btn-copy-label");
    let revertTimer;

    btn.addEventListener("click", async () => {
      const num = btn.getAttribute("data-copy");
      const ok = await copyToClipboard(num);
      if (!ok) return;

      // Swap label to "Kopyalandı" + green success state for ~2 seconds.
      const dict = I18N[getStoredLang()];
      labelEl.textContent = dict["donate.copied"];
      btn.classList.add("copied");

      clearTimeout(revertTimer);
      revertTimer = setTimeout(() => {
        labelEl.textContent = I18N[getStoredLang()]["donate.copy"];
        btn.classList.remove("copied");
      }, 2000);
    });
  });
}

// ---------- STICKY DONATE BAR ----------
// Button scrolls to the donation section; it is visible from the first screen
// and hides only while the card list shows (as does the WhatsApp bubble,
// so neither covers the cards).
function initCardsFab() {
  const fab = document.getElementById("cardsFab");
  const bar = document.getElementById("donateBar");
  if (!fab || !bar) return;

  fab.addEventListener("click", () => {
    const target = document.getElementById("donate");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  const donate = document.getElementById("donate");
  if (!donate) {
    bar.classList.add("visible");
    return;
  }

  new IntersectionObserver(([entry]) => {
    bar.classList.toggle("visible", !entry.isIntersecting);
    document.body.classList.toggle("cards-in-view", entry.isIntersecting);
  }, { threshold: 0.15 }).observe(donate);
}

// ---------- SCROLL HINT ----------
// Once per visit: the page slides down a little and back, to show there is more below.
// Skipped if the visitor already touched the page or prefers reduced motion.
function initScrollNudge() {
  if (location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let touched = false;
  const stop = () => { touched = true; };
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach((type) =>
    window.addEventListener(type, stop, { once: true, passive: true }));
  setTimeout(() => {
    if (touched || window.scrollY > 10 || document.hidden) return;
    // frame by frame: some phone browsers ignore native smooth scrolling
    const t0 = performance.now();
    const step = (now) => {
      if (touched) return;
      const k = Math.min((now - t0) / 1400, 1);
      window.scrollTo({ top: Math.sin(k * Math.PI) * 140, behavior: "instant" });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, 2500);
}

// ---------- BACK TO TOP ----------
// Appears once the reader is more than one screen down
function initToTop() {
  const btn = document.getElementById("toTop");
  if (!btn) return;
  // --p (0..1) fills the ring around the button as the page nears its end
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    btn.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max) : 0);
    btn.classList.toggle("visible", window.scrollY > window.innerHeight);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// ---------- HERO TITLE ON TWO LINES ----------
// Shrinks the headline until it fits two lines, whatever the width or language
function fitTitle() {
  const title = document.querySelector(".hero-title");
  if (!title) return;
  title.style.fontSize = "";
  let size = parseFloat(getComputedStyle(title).fontSize);
  const tooTall = () => title.offsetHeight > parseFloat(getComputedStyle(title).lineHeight) * 2 + 2;
  while (size > 11 && tooTall()) title.style.fontSize = (size -= 0.5) + "px";
}

// ---------- INIT ----------
// The only entrance motion is the hero headline, handled in CSS.
document.addEventListener("DOMContentLoaded", () => {
  buildGallery();
  buildDocs();
  initLangSwitcher();
  initLightbox();
  initToTop();
  initScrollNudge();
  fitTitle();
  document.fonts.ready.then(fitTitle);
  window.addEventListener("resize", fitTitle);
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", fitTitle));
  initCopyButtons();
  initCardsFab();
  applyLang(getStoredLang());
});
