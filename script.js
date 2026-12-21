/* =================================================================
   Asiman İskəndərli — charity site
   Translations + lightbox + copy + gallery injection + animations
================================================================= */

// ---------- TRANSLATIONS ----------
const I18N = {
  az: {
    "hero.title":        "Asimanın anası olaraq sizdən xahiş edirəm: qızımın sağalmasına kömək edin.",
    "hero.badge":        "Təcili yardım kampaniyası",
    "cta.donate":        "Yardım et",
    "cta.story":         "Hekayəni oxu",
    "cta.cards":         "Kartlara bax",
    "cta.top":           "Yuxarı qalx",
    "cta.whatsapp":      "WhatsApp ilə əlaqə",
    "cta.docs":          "Sənədlərə bax",
    "wa.bubble":         "Ailə ilə əlaqə saxla",

    "story.title":       "Asimanın hekayəsi",
    "story.quote": "Əməliyyat Asimanın sağlamlığa qovuşması üçün yeganə yoldur.",
    "story.h1": "Diaqnoz",
    "story.p1": "26.10.2017-ci il təvəllüdlü Asiman İskəndərli ağır formalı beta-talassemiya xəstəliyindən əziyyət çəkir.",
    "story.h2": "Nə lazımdır",
    "story.p2": "Asimanın sağlamlığına qovuşması üçün ilik nəqli əməliyyatı nəzərdə tutulub. Əməliyyat Türkiyənin Antalya şəhərində yerləşən Medical Park Xəstəxanasında, Akif həkim tərəfindən həyata keçiriləcək.",
    "story.h3": "Necə kömək etmək olar",
    "story.p3": "Bu çətin yolda ailənin xeyirxah insanların maddi və mənəvi dəstəyinə ehtiyacı var. Maddi yardım etmək imkanı olmayanlar bu səhifəni yayaraq xeyirxah insanların ailəyə çatmasına vasitəçi ola bilərlər.",

    "condition.title":   "Tibbi Vəziyyət",
    "condition.asimanTitle": "Asiman",
    "condition.asiman":  "Doğum tarixi: 26.10.2017. Ağır formalı beta-talassemiya.",
    "condition.surgeryTitle": "Əməliyyat",
    "condition.surgery": "İlik nəqli. Medical Park Xəstəxanası, Antalya (Türkiyə). Cərrah: Akif həkim.",

    "gallery.title":     "Foto Qalereya",
    "docs.title":        "Rəsmi Sənədlər",
    "docs.caption":      "Milli Hematologiya və Transfuziologiya Mərkəzinin məktubu və son analiz nəticələri Asimanın diaqnozunu və ilik nəqli əməliyyatının zəruriliyini təsdiq edir. Böyütmək üçün şəklin üzərinə basın.",
    "docs.transcript":   "Məktubun mətni (yazılı şəkildə)",

    "donate.caption":    "Bank kartları ailəmizə məxsusdur və özümüzdədir. Hər köməyə görə sizə minnətdaram.",
    "donate.copy":       "Kopyala",
    "donate.copied":     "Kopyalandı",

    "contact.cardTitle":     "Ailə",
    "contact.address":       "Ünvan",
    "contact.addressValue":  "Bakı şəhəri, Qaradağ rayonu, Qobustan qəsəbəsi, Akif Zeynalov küçəsi, 6A",
    "contact.phone":         "Telefon",
    "contact.verify":        "Məlumatın doğruluğunu yoxlamaq istəyən hər kəs ailə ilə birbaşa əlaqə saxlayaraq vəziyyəti araşdıra bilər.",

    "footer.note":       "© 2026 Asiman İskəndərli",

    "paid.daysLeft":     "{n} gün qalıb",
    "paid.lastDay":      "Son gün"
  },

  tr: {
    "hero.title":        "Asiman'ın annesi olarak sizden rica ediyorum: kızımın iyileşmesine yardım edin.",
    "hero.badge":        "Acil yardım kampanyası",
    "cta.donate":        "Yardım et",
    "cta.story":         "Hikayeyi oku",
    "cta.cards":         "Kartlara bak",
    "cta.top":           "Yukarı çık",
    "cta.whatsapp":      "WhatsApp ile iletişim",
    "cta.docs":          "Belgelere bak",
    "wa.bubble":         "Aileyle iletişime geç",

    "story.title":       "Asiman'ın hikayesi",
    "story.quote": "Ameliyat, Asiman'ın sağlığına kavuşması için tek yoldur.",
    "story.h1": "Teşhis",
    "story.p1": "26.10.2017 doğumlu Asiman İskenderli, ağır formda beta talasemi hastalığıyla mücadele ediyor.",
    "story.h2": "Ne gerekiyor",
    "story.p2": "Asiman'ın sağlığına kavuşması için kemik iliği nakli ameliyatı planlanıyor. Ameliyat, Türkiye'nin Antalya şehrindeki Medical Park Hastanesi'nde, Dr. Akif tarafından yapılacak.",
    "story.h3": "Nasıl yardım edilir",
    "story.p3": "Bu zorlu yolda ailenin hayırseverlerin maddi ve manevi desteğine ihtiyacı var. Maddi yardım imkânı olmayanlar bu sayfayı paylaşarak hayırseverlerin aileye ulaşmasına aracı olabilir.",

    "condition.title":   "Tıbbi Durum",
    "condition.asimanTitle": "Asiman",
    "condition.asiman":  "Doğum tarihi: 26.10.2017. Ağır formda beta talasemi.",
    "condition.surgeryTitle": "Ameliyat",
    "condition.surgery": "Kemik iliği nakli. Medical Park Hastanesi, Antalya (Türkiye). Cerrah: Dr. Akif.",

    "gallery.title":     "Fotoğraf Galerisi",
    "docs.title":        "Resmi Belgeler",
    "docs.caption":      "Ulusal Hematoloji ve Transfüzyoloji Merkezi'nin yazısı ve son tahlil sonuçları Asiman'ın teşhisini ve kemik iliği nakli ameliyatının gerekliliğini doğruluyor. Büyütmek için görsele tıklayın.",
    "docs.transcript":   "Yazının metni (yazılı hâli, Azerbaycanca orijinal)",

    "donate.caption":    "Banka kartları ailemize aittir ve bizdedir. Her yardım için size minnettarım.",
    "donate.copy":       "Kopyala",
    "donate.copied":     "Kopyalandı",

    "contact.cardTitle":     "Aile",
    "contact.address":       "Adres",
    "contact.addressValue":  "Bakü, Qaradağ ilçesi, Qobustan kasabası, Akif Zeynalov sokağı, 6A",
    "contact.phone":         "Telefon",
    "contact.verify":        "Bilginin doğruluğunu kontrol etmek isteyen herkes aileyle doğrudan iletişime geçerek durumu araştırabilir.",

    "footer.note":       "© 2026 Asiman İskenderli",

    "paid.daysLeft":     "{n} gün kaldı",
    "paid.lastDay":      "Son gün"
  },

  ru: {
    "hero.title":        "Как мама Асиман, я прошу вас: помогите моей дочери выздороветь.",
    "hero.badge":        "Срочная кампания помощи",
    "cta.donate":        "Помочь",
    "cta.story":         "Читать историю",
    "cta.cards":         "Посмотреть карты",
    "cta.top":           "Наверх",
    "cta.whatsapp":      "Написать в WhatsApp",
    "cta.docs":          "Посмотреть документы",
    "wa.bubble":         "Связаться с семьёй",

    "story.title":       "История Асимана",
    "story.quote": "Операция — единственный путь к выздоровлению Асимана.",
    "story.h1": "Диагноз",
    "story.p1": "Асиман Искендерли, 26.10.2017 года рождения, страдает тяжёлой формой бета-талассемии.",
    "story.h2": "Что нужно",
    "story.p2": "Для выздоровления Асимана предусмотрена операция по пересадке костного мозга. Операцию проведёт врач Акиф в больнице Medical Park в турецком городе Анталья.",
    "story.h3": "Как помочь",
    "story.p3": "На этом трудном пути семье нужна материальная и моральная поддержка добрых людей. Те, кто не может помочь материально, могут поделиться этой страницей, помогая ей дойти до неравнодушных людей.",

    "condition.title":   "Медицинское состояние",
    "condition.asimanTitle": "Асиман",
    "condition.asiman":  "Дата рождения: 26.10.2017. Тяжёлая форма бета-талассемии.",
    "condition.surgeryTitle": "Операция",
    "condition.surgery": "Пересадка костного мозга. Больница Medical Park, Анталья (Турция). Врач: Акиф.",

    "gallery.title":     "Фотогалерея",
    "docs.title":        "Официальные документы",
    "docs.caption":      "Письмо Национального центра гематологии и трансфузиологии и последние результаты анализов подтверждают диагноз Асимана и необходимость пересадки костного мозга. Нажмите на изображение, чтобы увеличить.",
    "docs.transcript":   "Текст письма (в печатном виде, оригинал на азербайджанском)",

    "donate.caption":    "Банковские карты принадлежат нашей семье и находятся у нас. Благодарю за любую помощь.",
    "donate.copy":       "Копировать",
    "donate.copied":     "Скопировано",

    "contact.cardTitle":     "Семья",
    "contact.address":       "Адрес",
    "contact.addressValue":  "г. Баку, Гарадагский район, пос. Гобустан, ул. Акифа Зейналова, 6А",
    "contact.phone":         "Телефон",
    "contact.verify":        "Каждый, кто хочет проверить достоверность информации, может связаться с семьёй напрямую.",

    "footer.note":       "© 2026 Асиман Искендерли",

    "paid.daysLeft":     "Осталось дней: {n}",
    "paid.lastDay":      "Последний день"
  },

  en: {
    "hero.title":        "As Asiman's mother, I am asking you: please help my daughter get well.",
    "hero.badge":        "Urgent fundraising campaign",
    "cta.donate":        "Donate",
    "cta.story":         "Read the story",
    "cta.cards":         "View cards",
    "cta.top":           "Back to top",
    "cta.whatsapp":      "Contact on WhatsApp",
    "cta.docs":          "View documents",
    "wa.bubble":         "Contact the family",

    "story.title":       "Asiman's Story",
    "story.quote": "The operation is Asiman's only way to regain her health.",
    "story.h1": "Diagnosis",
    "story.p1": "Asiman Iskandarli, a girl born on 26.10.2017, suffers from severe beta-thalassemia.",
    "story.h2": "What is needed",
    "story.p2": "A bone marrow transplant is planned for her recovery. The operation will be carried out by Dr. Akif at Medical Park Hospital in Antalya, Turkey.",
    "story.h3": "How to help",
    "story.p3": "On this difficult road the family needs the financial and moral support of kind people. Those who cannot donate can still help by sharing this page so that it reaches more kind-hearted people.",

    "condition.title":   "Medical Condition",
    "condition.asimanTitle": "Asiman",
    "condition.asiman":  "Date of birth: 26.10.2017. Severe beta-thalassemia.",
    "condition.surgeryTitle": "Operation",
    "condition.surgery": "Bone marrow transplant. Medical Park Hospital, Antalya (Turkey). Surgeon: Dr. Akif.",

    "gallery.title":     "Photo Gallery",
    "docs.title":        "Official Documents",
    "docs.caption":      "A letter from the National Hematology and Transfusiology Center and the latest lab results confirm Asiman's diagnosis and that a bone marrow transplant is necessary. Click the image to enlarge.",
    "docs.transcript":   "Letter text (typed out, original in Azerbaijani)",

    "donate.caption":    "The bank cards belong to our family and are held by us. Thank you for any help.",
    "donate.copy":       "Copy",
    "donate.copied":     "Copied",

    "contact.cardTitle":     "Family",
    "contact.address":       "Address",
    "contact.addressValue":  "Baku, Qaradagh district, Gobustan settlement, 6A Akif Zeynalov street",
    "contact.phone":         "Phone",
    "contact.verify":        "Anyone who wants to verify the information can contact the family directly.",

    "footer.note":       "© 2026 Asiman Iskandarli",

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
const PHOTOS = Array.from({ length: 9 }, (_, i) => `images/photo-${i + 2}.jpg`);
const DOCS   = Array.from({ length: 4 }, (_, i) => `images/doc-${i + 1}.jpg`);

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
  if (!PHOTOS.length) { document.getElementById("gallery").hidden = true; return; }
  PHOTOS.forEach((src, idx) => {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.style.setProperty("--tilt", `${TILTS[idx % TILTS.length]}deg`);
    div.innerHTML = `<img src="${src}" alt="Asiman, foto ${idx + 1}" loading="lazy" />`;
    makeOpenable(div, () => openLightbox(PHOTOS, idx));
    grid.appendChild(div);
  });
}

function buildDocs() {
  const grid = document.getElementById("docsGrid");
  if (!DOCS.length) { document.getElementById("documents").hidden = true; return; }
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
