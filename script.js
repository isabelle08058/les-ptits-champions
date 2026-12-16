const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menu) {
  menu.addEventListener("click", () => nav.classList.toggle("open"));
}

document.querySelectorAll(".nav a").forEach(a => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});


/* =========================================================
   CHARGEMENT DES DONNÉES PUBLIÉES
   ========================================================= */

const DATA_URL = "site-data.json";

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function splitTitle(value) {
  const parts = String(value || "").split("|");

  if (parts.length > 1) {
    return esc(parts[0]) + "<br><span>" + esc(parts.slice(1).join("|")) + "</span>";
  }

  return esc(value || "");
}


async function loadPublishedData() {
  try {
    const response = await fetch(DATA_URL + "?v=" + Date.now(), {
      cache: "no-store"
    });

    if (!response.ok) {
      return;
    }

    const d = await response.json();
    applyData(d);

  } catch (error) {
    console.log("Aucune donnée publiée supplémentaire.", error);
  }
}


/* =========================================================
   APPARENCE
   ========================================================= */

function applyAppearance(d) {
  const root = document.documentElement;

  if (d.primaryColor) {
    root.style.setProperty("--primary", d.primaryColor);
  }

  if (d.secondaryColor) {
    root.style.setProperty("--secondary", d.secondaryColor);
  }

  if (d.backgroundColor) {
    root.style.setProperty("--background", d.backgroundColor);
  }

  if (d.fontFamily) {
    document.body.style.fontFamily = d.fontFamily;
  }

  const hero = document.querySelector(".hero");

  if (hero && d.logo) {
    hero.style.backgroundImage =
      `linear-gradient(rgba(255,255,255,${d.heroOverlay || 0}),rgba(255,255,255,${d.heroOverlay || 0})),url("${d.logo}")`;

    hero.style.backgroundSize = "cover";
    hero.style.backgroundPosition = "center";
  }
}


/* =========================================================
   ACCUEIL
   ========================================================= */

function applyHome(d) {
  const title = document.querySelector(".hero h1");
  const lead = document.querySelector(".hero .lead");
  const intro = document.querySelector(".hero .intro");
  const mainButton = document.querySelector(".hero .btn.primary");

  if (title && d.heroTitle) {
    title.innerHTML = splitTitle(d.heroTitle);
  }

  if (lead && d.heroLead) {
    lead.textContent = d.heroLead;
  }

  if (intro && d.heroIntro) {
    intro.innerHTML = "<strong>" + esc(d.heroIntro) + "</strong>";
  }

  if (mainButton && d.registerButton) {
    mainButton.textContent = d.registerButton;
  }

  const heroCardTitle = document.querySelector(".hero-card h2");
  const heroCardText = document.querySelector(".hero-card p");

  if (heroCardTitle && d.campTitle) {
    heroCardTitle.innerHTML = esc(d.campTitle).replace(
      " ",
      " "
    );
  }

  if (heroCardText && d.campDescription) {
    heroCardText.textContent = d.campDescription;
  }

  const age = document.querySelector(".hero-card .age");

  if (age) {
    age.textContent =
      (d.miniAge || "5–7 ans") + " · " +
      (d.bigAge || "8–10 ans");
  }
}


/* =========================================================
   CAMP
   ========================================================= */

function applyCamp(d) {
  const section = document.querySelector("#camp");

  if (!section) return;

  const heading = section.querySelector(".section-heading h2");
  const cards = section.querySelector(".cards");

  if (heading && d.campTitle) {
    heading.textContent = d.campTitle;
  }

  const description = section.querySelector(".section-heading p");

  if (description && d.campDescription) {
    description.textContent = d.campDescription;
  }

  if (cards && Array.isArray(d.cards)) {
    cards.innerHTML = d.cards.map(card => `
      <article class="card">
        <div class="icon">${esc(card[0] || "✨")}</div>
        <h3>${esc(card[1] || "")}</h3>
        <p>${esc(card[2] || "")}</p>
      </article>
    `).join("");
  }
}


/* =========================================================
   GROUPES
   ========================================================= */

function applyGroups(d) {
  const mini = document.querySelector("#groupes .mini");
  const big = document.querySelector("#groupes .grands");

  if (mini) {
    const h = mini.querySelector("h3");
    const age = mini.querySelector(".age-label");
    const p = mini.querySelector("p:not(.age-label)");

    if (h) h.textContent = d.miniTitle || "";
    if (age) age.textContent = d.miniAge || "";
    if (p) p.textContent = d.miniText || "";
  }

  if (big) {
    const h = big.querySelector("h3");
    const age = big.querySelector(".age-label");
    const p = big.querySelector("p:not(.age-label)");

    if (h) h.textContent = d.bigTitle || "";
    if (age) age.textContent = d.bigAge || "";
    if (p) p.textContent = d.bigText || "";
  }
}


/* =========================================================
   ACTIVITÉS
   ========================================================= */

function applyActivities(d) {
  const grid = document.querySelector("#activites .activity-grid");

  if (!grid || !Array.isArray(d.activities)) return;

  grid.innerHTML = d.activities.map(a => `
    <div>
      ${esc(a[0] || "✨")}
      <strong>${esc(a[1] || "")}</strong>
      <small>${esc(a[2] || "")}</small>
    </div>
  `).join("");
}


/* =========================================================
   DATES ET TARIFS
   ========================================================= */

function applyDates(d) {
  const section = document.querySelector("#dates");

  if (!section) return;

  const grid = section.querySelector(".dates-grid");

  if (grid && Array.isArray(d.weeks)) {
    grid.innerHTML = d.weeks.map((week, i) => `
      <div class="date-card">
        <span>Semaine ${i + 1}</span>
        <strong>${esc(week)}</strong>
      </div>
    `).join("");
  }

  const headingParagraph = section.querySelector(".section-heading p");

  if (headingParagraph && d.deadline) {
    headingParagraph.innerHTML =
      "Inscriptions ouvertes jusqu’au <strong>" +
      esc(d.deadline) +
      "</strong>, dans la limite des places disponibles.";
  }

  const priceBox = section.querySelector(".price-box");

  if (priceBox && Array.isArray(d.prices)) {
    priceBox.innerHTML = d.prices.map(price => `
      <div>
        <span>${esc(price.label || "")}</span>
        <strong>${esc(price.amount || "")}</strong>
      </div>
    `).join("");
  }

  const payment = section.querySelector(".payment");

  if (payment && d.payment) {
    payment.innerHTML =
      "<strong>Paiement :</strong> " + esc(d.payment);
  }
}


/* =========================================================
   JOURNÉE
   ========================================================= */

function applySchedule(d) {
  const timeline = document.querySelector(".timeline");

  if (!timeline || !Array.isArray(d.schedule)) return;

  timeline.innerHTML = d.schedule.map(item => `
    <div>
      <b>${esc(item[0] || "")}</b>
      <span>${esc(item[1] || "")}</span>
    </div>
  `).join("");
}


/* =========================================================
   CONTENU SUPPLÉMENTAIRE
   ========================================================= */

function makeExtraContainer() {
  let container = document.querySelector("#published-extra");

  if (!container) {
    container = document.createElement("div");
    container.id = "published-extra";

    const registration = document.querySelector("#inscription");

    if (registration) {
      registration.parentNode.insertBefore(container, registration);
    } else {
      document.querySelector("main").appendChild(container);
    }
  }

  return container;
}


function makeExtraContainer() {
  let container = document.querySelector("#published-extra");

  if (!container) {
    container = document.createElement("div");
    container.id = "published-extra";
  }

  const main = document.querySelector("main");
  const hero = document.querySelector("#accueil");

  if (main && hero && container.parentNode !== main) {
    main.insertBefore(container, hero);
  } else if (main && !container.parentNode) {
    main.insertBefore(container, main.firstChild);
  }

  return container;
}


function renderExtraSections(d) {
  const container = makeExtraContainer();

  const nav = document.querySelector(".nav");

  const builtIn = {
    "accueil": "#accueil",
    "le camp": "#camp",
    "les groupes": "#groupes",
    "groupes": "#groupes",
    "activités": "#activites",
    "dates & tarifs": "#dates",
    "faq": "#faq",
    "inscription": "#inscription"
  };

  const sectionNames = Array.isArray(d.sections) ? d.sections : [];

  const usedNames = new Set();
  const activeSections = sectionNames.filter(s => {
    if (!s || !String(s.name || "").trim() || s.enabled === false) {
      return false;
    }

    const name = String(s.name).trim().toLowerCase();

    if (usedNames.has(name)) return false;

    usedNames.add(name);
    return true;
  });

  function applySectionText(section, config) {
    if (!section || !config) return;

    const heading = section.querySelector(".section-heading");
    if (!heading) return;

    const title = heading.querySelector("h2");
    const lead = heading.querySelector("p");

    if (config.title && title) {
      title.textContent = config.title;
    }

    if (config.lead) {
      if (lead) {
        lead.textContent = config.lead;
      } else {
        const p = document.createElement("p");
        p.textContent = config.lead;
        heading.appendChild(p);
      }
    }
  }

  function appendSection(html) {
    container.insertAdjacentHTML("beforeend", html);
    return container.lastElementChild;
  }

  function makeCustomId(index) {
    return "rubrique-personnalisee-" + index;
  }

  function renderTeam(config) {
    if (
      !(Array.isArray(d.founders) && d.founders.length) &&
      !(Array.isArray(d.monitors) && d.monitors.length)
    ) {
      return null;
    }

    const people = [
      ...(Array.isArray(d.founders) ? d.founders : []),
      ...(Array.isArray(d.monitors) ? d.monitors : [])
    ];

    const cards = people.map(p => `
      <article class="card">
        <h3>${esc(p.name || "")}</h3>
        <p>${esc(p.role || "")}</p>
        <p>${esc(p.text || "")}</p>
      </article>
    `).join("");

    return appendSection(`
      <section class="section custom-admin-section">
        <div class="section-heading">
          <span class="eyebrow">ÉQUIPE</span>
          <h2>${esc(config.title || config.name || "Notre équipe")}</h2>
          ${
            config.lead
              ? `<p>${esc(config.lead)}</p>`
              : `<p>Les personnes qui encadrent le camp</p>`
          }
        </div>
        <div class="cards">${cards}</div>
        ${
          config.content
            ? `<div style="max-width:900px;margin:0 auto;white-space:pre-line;line-height:1.7;">${esc(config.content)}</div>`
            : ""
        }
      </section>
    `);
  }

  function renderDocuments(config) {
    if (!Array.isArray(d.docs) || !d.docs.length) return null;

    return appendSection(`
      <section class="section custom-admin-section">
        <div class="section-heading">
          <span class="eyebrow">DOCUMENTS</span>
          <h2>${esc(config.title || config.name || "Documents")}</h2>
          ${config.lead ? `<p>${esc(config.lead)}</p>` : ""}
        </div>
        <div class="cards">
          ${d.docs.map(p => `
            <article class="card">
              <h3>${esc(p[0] || "")}</h3>
              ${
                p[1]
                  ? `<a href="${esc(p[1])}" target="_blank" rel="noopener">Voir le document</a>`
                  : ""
              }
            </article>
          `).join("")}
        </div>
        ${
          config.content
            ? `<div style="max-width:900px;margin:0 auto;white-space:pre-line;line-height:1.7;">${esc(config.content)}</div>`
            : ""
        }
      </section>
    `);
  }

  function renderPhotos(config) {
    if (!Array.isArray(d.photos) || !d.photos.length) return null;

    return appendSection(`
      <section class="section custom-admin-section">
        <div class="section-heading">
          <span class="eyebrow">PHOTOS</span>
          <h2>${esc(config.title || config.name || "Photos")}</h2>
          ${config.lead ? `<p>${esc(config.lead)}</p>` : ""}
        </div>
        <div class="cards">
          ${d.photos.map(p => `
            <article class="card">
              ${
                p.src
                  ? `<img src="${esc(p.src)}" alt="${esc(p.caption || "")}" style="width:100%;border-radius:12px;">`
                  : ""
              }
              ${p.caption ? `<p>${esc(p.caption)}</p>` : ""}
            </article>
          `).join("")}
        </div>
        ${
          config.content
            ? `<div style="max-width:900px;margin:0 auto;white-space:pre-line;line-height:1.7;">${esc(config.content)}</div>`
            : ""
        }
      </section>
    `);
  }

  function renderGeneric(config, index) {
    const id = makeCustomId(index);

    return appendSection(`
      <section
        id="${id}"
        class="section custom-admin-section"
        data-admin-section="${esc(config.name)}"
      >
        <div class="section-heading">
          <span class="eyebrow">RUBRIQUE</span>
          <h2>${esc(config.title || config.name)}</h2>
          ${config.lead ? `<p>${esc(config.lead)}</p>` : ""}
        </div>
        ${
          config.content
            ? `<div style="max-width:900px;margin:0 auto;white-space:pre-line;line-height:1.7;">${esc(config.content)}</div>`
            : ""
        }
      </section>
    `);
  }

  // Masquer les rubriques intégrées avant de les réorganiser.
  Object.values(builtIn).forEach(selector => {
    const section = document.querySelector(selector);
    if (section) section.hidden = true;
  });

  // Vider le conteneur avant de reconstruire les rubriques.
  container.innerHTML = "";

  const navItems = [];
  const navTargets = new Set();

  activeSections.forEach((config, index) => {
    const name = String(config.name || "").trim();
    const normalizedName = name.toLowerCase();
    const selector = builtIn[normalizedName];

    if (selector) {
      const section = document.querySelector(selector);

      if (!section) return;

      section.hidden = false;

      if (selector !== "#accueil") {
        applySectionText(section, config);
      }

      container.appendChild(section);

      if (!navTargets.has(selector)) {
        navItems.push({
          label: name,
          href: selector
        });
        navTargets.add(selector);
      }

      return;
    }

    let generatedSection = null;

    if (normalizedName === "notre équipe" || normalizedName === "notre equipe") {
      generatedSection = renderTeam(config);
    } else if (normalizedName === "documents") {
      generatedSection = renderDocuments(config);
    } else if (
      normalizedName === "souvenirs 2026" ||
      normalizedName === "photos" ||
      normalizedName === "souvenirs"
    ) {
      generatedSection = renderPhotos(config);
    } else {
      const hasContent =
        String(config.title || "").trim() ||
        String(config.lead || "").trim() ||
        String(config.content || "").trim();

      if (hasContent) {
        generatedSection = renderGeneric(config, index);
      }
    }

    if (generatedSection) {
  if (!generatedSection.id) {
    generatedSection.id = makeCustomId(index);
  }

  const href = "#" + generatedSection.id;

      if (href && !navTargets.has(href)) {
        navItems.push({
          label: name,
          href
        });
        navTargets.add(href);
      }
    }
  });

  // L'inscription reste accessible même si elle n'est pas
  // présente dans la liste des rubriques de l'administration.
  const registration = document.querySelector("#inscription");

  if (registration && !navTargets.has("#inscription")) {
    registration.hidden = false;
    navItems.push({
      label: "Inscription",
      href: "#inscription"
    });
  }

  // Informations complémentaires conservées.
  if (d.importantInfo) {
    appendSection(`
      <section class="section">
        <div class="section-heading">
          <span class="eyebrow">À SAVOIR</span>
          <h2>Informations importantes</h2>
        </div>
        <div style="max-width:900px;margin:0 auto;white-space:pre-line;line-height:1.7;">${esc(d.importantInfo)}</div>
      </section>
    `);
  }

  if (d.localAddress || d.localText) {
    appendSection(`
      <section class="section">
        <div class="section-heading">
          <span class="eyebrow">LE LOCAL</span>
          <h2>${esc(d.localAddress || "Notre local")}</h2>
        </div>
        <div style="max-width:900px;margin:0 auto;white-space:pre-line;line-height:1.7;">${esc(d.localText || "")}</div>
      </section>
    `);
  }

  if (Array.isArray(d.programs) && d.programs.length) {
    appendSection(`
      <section class="section">
        <div class="section-heading">
          <span class="eyebrow">PROGRAMMES</span>
          <h2>Programmes</h2>
        </div>
        <div class="cards">
          ${d.programs.map(p => `
            <article class="card">
              <h3>${esc(p.week || "")}</h3>
              <p>${esc(p.text || "")}</p>
            </article>
          `).join("")}
        </div>
      </section>
    `);
  }

  // Mettre à jour les liens du menu dans le même ordre.
  if (nav) {
    nav.innerHTML = navItems.map(item => `
      <a href="${esc(item.href)}">${esc(item.label)}</a>
    `).join("");

    nav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => nav.classList.remove("open"));
    });
  }
}

  
/* =========================================================
   FAQ
   ========================================================= */

function applyFAQ(d) {
  const faq = document.querySelector("#faq .faq");

  if (!faq || !Array.isArray(d.faq)) return;

  faq.innerHTML = d.faq.map(item => `
    <details>
      <summary>${esc(item[0] || "")}</summary>
      <p>${esc(item[1] || "")}</p>
    </details>
  `).join("");
}


/* =========================================================
   PIED DE PAGE
   ========================================================= */

function applyFooter(d) {
  const footer = document.querySelector("footer");

  if (!footer) return;

  const strong = footer.querySelector(".footer-brand strong");

  if (strong && d.footerText) {
    strong.textContent = d.footerText;
  }
}


/* =========================================================
   APPLICATION GÉNÉRALE
   ========================================================= */

function applyData(d) {
  applyAppearance(d);
  applyHome(d);
  applyCamp(d);
  applyGroups(d);
  applyActivities(d);
  applyDates(d);
  applySchedule(d);
  applyFAQ(d);
  applyFooter(d);
  renderExtraSections(d);

  document.title =
    (d.campName || "Les p’tits champions de Terre-Sainte") +
    " | Camp fun et aventure à Founex";
}


loadPublishedData();
