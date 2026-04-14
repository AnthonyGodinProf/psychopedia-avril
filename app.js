/* ============================================================
   AUTO-POSITIONNEMENT SEP — Difficultés de comportement
   PsychoPedia Formations — Anthony Godin
   ============================================================ */

/* ── DONNÉES : 4 NIVEAUX GÉNÉRIQUES ──────────────────── */

const LEVELS = [
  {
    value: 1,
    label: "Très faible",
    color: "#E8614A",
    desc: "Je ne me sens pas encore en capacité d'agir seul(e) sur ce point. J'ai besoin d'apprendre les bases et d'être accompagné(e)."
  },
  {
    value: 2,
    label: "En développement",
    color: "#E8A34A",
    desc: "J'ai quelques repères mais ma pratique est encore hésitante. Des erreurs ou des incertitudes persistent."
  },
  {
    value: 3,
    label: "Maîtrisé",
    color: "#3A8C72",
    desc: "Je me sens à l'aise et efficace sur ce point dans ma pratique habituelle. Je peux l'expliquer à un(e) collègue."
  },
  {
    value: 4,
    label: "Expert(e) / Modèle",
    color: "#1C2B3A",
    desc: "J'ai une expertise solide et je suis une ressource pour mes pairs. Je peux former ou superviser sur ce point."
  }
];

/* ── QUESTIONS ─────────────────────────────────────────
   12 items organisés en 4 sections (3 par demi-journée)
   Chaque item a des descripteurs spécifiques par niveau
   ──────────────────────────────────────────────────── */

const SECTIONS = [
  {
    id: "dj1",
    label: "Demi-journée 1",
    title: "Comprendre les difficultés de comportement",
    color: "#1C2B3A"
  },
  {
    id: "dj2",
    label: "Demi-journée 2",
    title: "Accompagner l'École",
    color: "#2A3F55"
  },
  {
    id: "dj3",
    label: "Demi-journée 3",
    title: "Soutenir les dynamiques familiales",
    color: "#3A4F65"
  },
  {
    id: "dj4",
    label: "Demi-journée 4",
    title: "Rôle et posture professionnelle",
    color: "#E8614A"
  }
];

const QUESTIONS = [

  /* ─── DEMI-JOURNÉE 1 ─────────────────────────────── */
  {
    section: "dj1",
    id: "q1",
    text: "… distinguer un comportement observable d'une interprétation ou d'un jugement d'adulte",
    helper: "Ex. : différencier « il est irrespectueux » d'une description factuelle et neutre du comportement",
    levels: [
      "Je confonds souvent les deux. Je décris les comportements en termes d'intentions ou de traits de personnalité.",
      "Je commence à repérer la différence, mais j'ai du mal à reformuler systématiquement en comportements observables.",
      "Je distingue clairement les deux et je reformule tout jugement en fait observable avec aisance.",
      "J'enseigne et j'illustre cette distinction à mes collègues ou aux familles, avec des exemples concrets issus du terrain."
    ]
  },
  {
    section: "dj1",
    id: "q2",
    text: "… analyser les causes et les facteurs de risque associés aux difficultés de comportement (facteurs individuels, familiaux et scolaires)",
    helper: "Ex. : identifier les facteurs de vulnérabilité et de protection autour d'un élève présentant des comportements perturbateurs",
    levels: [
      "Je cherche une cause principale (souvent l'enfant ou la famille) sans analyse multicausale.",
      "Je perçois la multidimensionnalité des causes mais j'ai du mal à les hiérarchiser ou à les utiliser en équipe.",
      "J'analyse les facteurs de risque de façon systématique et je les intègre dans mes recommandations d'accompagnement.",
      "Je forme des équipes à l'analyse multicausale et je modélise un raisonnement clinique étayé par la littérature."
    ]
  },
  {
    section: "dj1",
    id: "q3",
    text: "… situer les apports ET les limites d'un diagnostic dans la compréhension des difficultés de comportement",
    helper: "Ex. : expliquer en quoi un diagnostic TDAH ou TOP oriente l'intervention sans tout expliquer ni tout prescrire",
    levels: [
      "Je me repose principalement sur le diagnostic pour comprendre et orienter l'intervention.",
      "Je perçois que le diagnostic n'est pas suffisant mais j'ai du mal à l'expliquer clairement aux familles ou aux équipes.",
      "J'utilise le diagnostic comme un outil parmi d'autres, en soulignant ses apports et ses limites avec les équipes.",
      "J'anime des réflexions sur la place des diagnostics en évitant la pathologisation, et je soutiens une lecture non réductrice."
    ]
  },

  /* ─── DEMI-JOURNÉE 2 ─────────────────────────────── */
  {
    section: "dj2",
    id: "q4",
    text: "… utiliser le modèle SORC pour analyser un écart de comportement en contexte scolaire",
    helper: "S = Situation/Stimulus, O = Organisme (profil de l'élève), R = Réponse comportementale, C = Conséquences",
    levels: [
      "Je ne connais pas le modèle SORC ou je l'ai entendu sans savoir l'utiliser sur un cas réel.",
      "Je connais le modèle mais je l'applique avec hésitation. Je remplis la grille de façon incomplète.",
      "J'utilise le modèle SORC de façon autonome et je m'en sers pour identifier des leviers d'intervention concrets.",
      "J'accompagne des équipes dans l'appropriation du SORC et je supervise son usage en concertation pluridisciplinaire."
    ]
  },
  {
    section: "dj2",
    id: "q5",
    text: "… conseiller un enseignant en m'appuyant sur le lien entre son sentiment d'efficacité personnelle (SEP) et son climat de classe",
    helper: "Ex. : expliquer comment un SEP faible en gestion de classe renforce les comportements perturbateurs et proposer des leviers",
    levels: [
      "Je ne connais pas le concept de SEP appliqué à la gestion de classe.",
      "Je connais le concept mais j'ai du mal à en parler concrètement avec un enseignant ou à proposer des pistes.",
      "J'aborde le SEP dans mes échanges avec les enseignants, je fais le lien avec le climat de classe et je propose des leviers.",
      "J'anime des réflexions sur le SEP avec des équipes enseignantes, en m'appuyant sur les travaux de Gaudreau et Bandura."
    ]
  },
  {
    section: "dj2",
    id: "q6",
    text: "… présenter les principes d'une approche de type SCP/PBIS pour prévenir et gérer les écarts de comportement à l'échelle d'un établissement",
    helper: "Ex. : expliquer la pyramide des 3 niveaux de soutien, la matrice comportementale et l'enseignement explicite des comportements attendus",
    levels: [
      "Je ne connais pas le SCP/PBIS ni le concept d'enseignement explicite des comportements.",
      "J'ai des notions sur ces approches mais je ne saurais pas les présenter à une équipe de direction de façon structurée.",
      "Je présente les 3 niveaux du SCP et j'illustre l'enseignement explicite des comportements avec des exemples concrets.",
      "J'accompagne la mise en œuvre du SCP dans des établissements et je forme des équipes plurielles à cette logique."
    ]
  },

  /* ─── DEMI-JOURNÉE 3 ─────────────────────────────── */
  {
    section: "dj3",
    id: "q7",
    text: "… analyser les dynamiques familiales qui influencent les comportements d'un enfant dans une perspective systémique",
    helper: "Ex. : comprendre comment les pratiques éducatives, l'épuisement parental et les interactions familiales se renforcent mutuellement",
    levels: [
      "Je considère les comportements de l'enfant indépendamment du système familial. Je me concentre sur l'enfant seul.",
      "Je perçois l'influence de la famille mais j'ai du mal à l'analyser en termes de dynamiques ou de systèmes.",
      "J'analyse les interactions familiales avec une grille systémique et j'intègre ces données dans mes accompagnements.",
      "J'accompagne les familles ET les équipes dans la compréhension des dynamiques systémiques avec des outils adaptés."
    ]
  },
  {
    section: "dj3",
    id: "q8",
    text: "… expliquer les dynamiques d'escalade dans les interactions parent-enfant (modèle coercitif de Patterson)",
    helper: "Ex. : décrire comment la capitulation parentale face à une crise renforce involontairement le comportement problème",
    levels: [
      "Je ne connais pas le modèle coercitif. Je perçois les crises comme des actes intentionnels de l'enfant.",
      "J'ai entendu parler des dynamiques d'escalade mais je ne les explique pas encore avec précision à une famille.",
      "J'explique le modèle coercitif à des familles ou des équipes et j'identifie avec eux les points de rupture du cycle.",
      "J'utilise Patterson comme outil central dans mes accompagnements et mes formations, avec des protocoles d'intervention."
    ]
  },
  {
    section: "dj3",
    id: "q9",
    text: "… présenter les grands programmes d'habiletés parentales (Barkley, RNV, Kazdin, PEPS) et orienter vers celui qui convient",
    helper: "Ex. : savoir quelle approche proposer selon le profil de l'enfant, la demande de la famille et les ressources disponibles",
    levels: [
      "Je ne connais pas ces programmes ou n'en connais qu'un seul de façon superficielle.",
      "J'ai entendu parler de ces programmes mais je ne saurais pas expliquer leurs différences ni leurs indications précises.",
      "Je présente ces programmes, leurs principes clés et leurs indications, et j'oriente les familles de façon pertinente.",
      "J'anime ou j'ai animé l'un de ces programmes et je forme d'autres professionnels à leur utilisation."
    ]
  },

  /* ─── DEMI-JOURNÉE 4 ─────────────────────────────── */
  {
    section: "dj4",
    id: "q10",
    text: "… distinguer ma posture d'accompagnement psycho-éducatif de la guidance, du soin et de la rééducation afin de situer clairement mon intervention",
    helper: "Ex. : savoir expliquer ce qui relève de mon champ et ce qui ne m'appartient pas, sans ambiguïté pour les familles ou les équipes",
    levels: [
      "Je ne fais pas toujours la différence entre ces postures. Il m'arrive d'intervenir hors de mon champ sans m'en rendre compte.",
      "Je distingue les grandes différences mais les frontières restent floues dans certaines situations complexes.",
      "Je positionne clairement ma pratique dans mon champ et je suis capable de l'expliquer avec des exemples concrets.",
      "J'anime des réflexions sur les postures professionnelles et j'aide mes pairs à clarifier leurs limites d'intervention."
    ]
  },
  {
    section: "dj4",
    id: "q11",
    text: "… adopter une posture de guidance ajustée : accompagner sans prescrire, soutenir sans se substituer, rester non jugeant(e)",
    helper: "Ex. : face à une famille dont les pratiques me semblent inadaptées, maintenir une alliance tout en ouvrant des pistes de changement",
    levels: [
      "J'ai tendance à donner des solutions toutes faites et à exprimer mes désaccords avec les pratiques des familles ou des enseignants.",
      "Je cherche à adopter cette posture mais je bascule encore dans la prescription ou le jugement sous la pression.",
      "Je maintiens une posture de guidance non jugeante même dans des situations difficiles, en valorisant les ressources de l'autre.",
      "Je supervise et je forme des professionnels à cette posture. Je co-anime des espaces de réflexion sur la pratique."
    ]
  },
  {
    section: "dj4",
    id: "q12",
    text: "… formuler des objectifs SMART et construire un plan d'action concret dans le cadre d'un accompagnement psycho-éducatif",
    helper: "Ex. : transformer « améliorer le comportement de Léo » en objectif Spécifique, Mesurable, Atteignable, Réaliste et Temporel, assorti d'un plan d'action",
    levels: [
      "Mes objectifs sont vagues et mes plans d'action inexistants ou informels. Je travaille sans cadre formalisé.",
      "Je connais la méthode SMART mais mes objectifs manquent de précision ou mes plans ne sont pas évalués.",
      "Je formule des objectifs SMART rigoureux et je construis des plans d'action complets avec étapes et indicateurs.",
      "Je forme d'autres professionnels à la formalisation d'objectifs SMART et je supervise des plans d'accompagnement complexes."
    ]
  }
];

/* ── STATE ───────────────────────────────────────────── */

let state = {
  currentIndex: 0,
  answers: {},     // { qId: levelValue (1-4) }
  prenom: ""
};

/* ── DOM REFS ─────────────────────────────────────────── */

const screens = {
  intro: document.getElementById("screen-intro"),
  quiz: document.getElementById("screen-quiz"),
  results: document.getElementById("screen-results")
};

/* ── HELPERS ─────────────────────────────────────────── */

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getSection(sectionId) {
  return SECTIONS.find(s => s.id === sectionId);
}

function levelClass(v) {
  return `level-${v}`;
}

function levelColor(v) {
  return LEVELS[v - 1].color;
}

function pct(score, max) {
  return Math.round((score / max) * 100);
}

/* ── RENDER QUESTION ──────────────────────────────────── */

function renderQuestion(index) {
  const q = QUESTIONS[index];
  const section = getSection(q.section);
  const total = QUESTIONS.length;

  // Progress
  const fill = document.getElementById("progress-fill");
  const label = document.getElementById("progress-label");
  fill.style.width = `${Math.round(((index) / total) * 100)}%`;
  label.textContent = `Question ${index + 1} / ${total}`;

  // Section chip
  document.getElementById("question-section").textContent = `${section.label} — ${section.title}`;

  // Question content
  document.getElementById("question-number").textContent = `Critère ${index + 1}`;
  document.getElementById("question-text").textContent = `Je me sens capable de… ${q.text}`;
  document.getElementById("question-helper").textContent = q.helper;

  // Scale
  const container = document.getElementById("scale-container");
  container.innerHTML = "";

  LEVELS.forEach((lv, i) => {
    const opt = document.createElement("button");
    opt.className = `scale-option ${levelClass(lv.value)}`;
    if (state.answers[q.id] === lv.value) opt.classList.add("selected");

    opt.innerHTML = `
      <div class="scale-level-badge">
        <div class="scale-level-number">${lv.value}</div>
        <span class="scale-level-label">${lv.label}</span>
      </div>
      <p class="scale-level-desc">${q.levels[i]}</p>
      <div class="scale-check">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><path d="M20 6L9 17l-5-5"/></svg>
      </div>
    `;

    opt.addEventListener("click", () => {
      state.answers[q.id] = lv.value;
      container.querySelectorAll(".scale-option").forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      document.getElementById("btn-next").disabled = false;
    });

    container.appendChild(opt);
  });

  // Prev / Next
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  btnPrev.style.visibility = index === 0 ? "hidden" : "visible";
  btnNext.disabled = !state.answers[q.id];
  btnNext.textContent = "";
  btnNext.innerHTML = index === total - 1
    ? `Voir mes résultats <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`
    : `Suivant <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
}

/* ── COMPUTE RESULTS ──────────────────────────────────── */

function computeResults() {
  const total = QUESTIONS.length;
  const maxScore = total * 4;
  let globalScore = 0;

  const bySection = {};
  SECTIONS.forEach(s => {
    bySection[s.id] = { score: 0, count: 0, max: 0 };
  });

  QUESTIONS.forEach(q => {
    const val = state.answers[q.id] || 1;
    globalScore += val;
    bySection[q.section].score += val;
    bySection[q.section].count += 1;
    bySection[q.section].max += 4;
  });

  return { globalScore, maxScore, bySection };
}

function globalInterpretation(score, max) {
  const ratio = score / max;
  if (ratio < 0.35) {
    return {
      titre: "En début de parcours",
      texte: `Votre positionnement indique que vous abordez cette formation avec beaucoup de marge de progression — c'est une excellente nouvelle. La formation vous donnera des bases solides et des outils concrets pour construire une pratique rigoureuse et bienveillante. Soyez attentif(ve) aux apports théoriques et aux ateliers : ils sont conçus pour vous accompagner pas à pas.`,
      color: "#E8614A"
    };
  } else if (ratio < 0.55) {
    return {
      titre: "En développement actif",
      texte: `Vous disposez de premières bases et d'expériences qui vous permettent d'aborder cette formation avec curiosité. Vous allez pouvoir ancrer et structurer vos acquis, identifier vos zones d'incertitude et repartir avec un cadre plus solide. Profitez des échanges entre pairs pour enrichir votre réflexion.`,
      color: "#E8A34A"
    };
  } else if (ratio < 0.75) {
    return {
      titre: "Bonne maîtrise générale",
      texte: `Votre positionnement révèle une pratique déjà construite. Cette formation sera l'occasion d'affiner certains cadres théoriques, de découvrir des approches complémentaires (SORC, SCP/PBIS, programmes parentaux) et de renforcer votre posture réflexive. Les ateliers vous permettront d'approfondir vos zones de doute.`,
      color: "#3A8C72"
    };
  } else {
    return {
      titre: "Expertise confirmée",
      texte: `Vous avez un niveau de maîtrise élevé sur l'ensemble des domaines. Cette formation sera l'occasion d'enrichir votre réflexion, d'accéder à des modèles récents (Gaudreau 2016, Bissonnette 2024, HAS 2024) et de contribuer aux échanges du groupe. Votre expérience sera une ressource précieuse pour les autres participants.`,
      color: "#1C2B3A"
    };
  }
}

/* ── RENDER RESULTS ───────────────────────────────────── */

function renderResults() {
  const { globalScore, maxScore, bySection } = computeResults();
  const prenom = state.prenom;

  // Title
  document.getElementById("results-title").textContent =
    prenom ? `Profil SEP de ${prenom}` : "Votre profil SEP";

  // Global score
  const interpretation = globalInterpretation(globalScore, maxScore);
  document.getElementById("global-score-card").innerHTML = `
    <div class="global-score-left">
      <h3>${interpretation.titre}</h3>
      <p>Score global sur l'ensemble des 20 compétences de la formation</p>
    </div>
    <div class="global-score-right">
      <div class="global-score-number">${globalScore}</div>
      <div class="global-score-max">/ ${maxScore} points</div>
    </div>
  `;

  // Sections grid
  const grid = document.getElementById("sections-grid");
  grid.innerHTML = "";
  SECTIONS.forEach(s => {
    const sd = bySection[s.id];
    const pctVal = pct(sd.score, sd.max);
    const div = document.createElement("div");
    div.className = "section-card";
    div.innerHTML = `
      <div class="section-card-header">
        <div class="section-card-title">${s.title}</div>
        <div class="section-card-dj">${s.label}</div>
      </div>
      <div class="section-score-bar-track">
        <div class="section-score-bar-fill" style="width:0%; background:${s.color}" data-target="${pctVal}"></div>
      </div>
      <div class="section-score-text">
        <span>${sd.score} / ${sd.max} pts</span>
        <span>${pctVal}%</span>
      </div>
    `;
    grid.appendChild(div);
  });

  // Animate bars after paint
  requestAnimationFrame(() => {
    document.querySelectorAll(".section-score-bar-fill").forEach(el => {
      el.style.width = el.dataset.target + "%";
    });
  });

  // Detail table
  const tableWrap = document.getElementById("detail-table");
  tableWrap.innerHTML = "";
  QUESTIONS.forEach((q, i) => {
    const val = state.answers[q.id] || 1;
    const section = getSection(q.section);
    const lv = LEVELS[val - 1];
    const row = document.createElement("div");
    row.className = "detail-row";
    row.innerHTML = `
      <div>
        <div class="detail-row-label">${i + 1}. Je me sens capable de… ${q.text}</div>
        <div class="detail-row-section">${section.label}</div>
      </div>
      <div>
        <span class="detail-level-pill pill-${val}">
          Niveau ${val} — ${lv.label}
        </span>
      </div>
    `;
    tableWrap.appendChild(row);
  });

  // Interpretation
  document.getElementById("interpretation-card").innerHTML = `
    <h3>Lecture de votre profil</h3>
    <p>${interpretation.texte}</p>
    <p>Ce questionnaire n'est pas un test de connaissances mais un outil de prise de conscience. Vos réponses vous appartiennent et n'ont pas vocation à être partagées sans votre accord. Ils vous permettront de mesurer votre progression à l'issue de la formation.</p>
  `;
}

/* ── PDF GENERATION ───────────────────────────────────── */

function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const { globalScore, maxScore, bySection } = computeResults();
  const prenom = state.prenom || "Participant(e)";
  const today = new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
  const interp = globalInterpretation(globalScore, maxScore);

  const MARINE  = [28, 43, 58];
  const CORAL   = [232, 97, 74];
  const BEIGE   = [240, 237, 232];
  const WHITE   = [255, 255, 255];
  const MUTED   = [90, 100, 115];
  const BORDER  = [216, 212, 204];

  let y = 0;

  // Helper functions
  function pageW() { return 210; }
  function addRect(x, yw, w, h, r, g, b, border) {
    doc.setFillColor(r, g, b);
    if (border) {
      doc.setDrawColor(...BORDER);
      doc.roundedRect(x, yw, w, h, 2, 2, "FD");
    } else {
      doc.roundedRect(x, yw, w, h, 2, 2, "F");
    }
  }
  function txt(text, x, yw, size, color, align, maxWidth) {
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const opts = {};
    if (align) opts.align = align;
    if (maxWidth) opts.maxWidth = maxWidth;
    doc.text(text, x, yw, opts);
  }

  // ── PAGE 1 ──
  // Header band
  addRect(0, 0, 210, 45, ...MARINE);
  txt("PsychoPedia Formations", 15, 14, 9, [255,255,255]);
  txt("Auto-positionnement SEP", 15, 22, 18, [255,255,255]);
  txt("Difficultés de comportement chez l'enfant et l'adolescent", 15, 30, 10, CORAL);
  txt(`Formation animée par Anthony Godin — ${today}`, 15, 38, 9, [200,210,220]);

  y = 54;

  // Prenom + score
  addRect(14, y, 182, 28, ...MARINE);
  txt(`Profil de : ${prenom}`, 105, y + 9, 14, WHITE, "center");
  txt(`Score global : ${globalScore} / ${maxScore} points — ${Math.round((globalScore/maxScore)*100)}%`, 105, y + 18, 11, CORAL, "center");
  txt(interp.titre, 105, y + 24, 10, [190,200,210], "center");

  y += 36;

  // Interpretation
  addRect(14, y, 182, 36, ...BEIGE, true);
  doc.setFontSize(10);
  doc.setTextColor(...MARINE);
  doc.setFont(undefined, "bold");
  doc.text("Lecture de votre profil", 20, y + 8);
  doc.setFont(undefined, "normal");
  doc.setTextColor(...MUTED);
  doc.setFontSize(9);
  const interpLines = doc.splitTextToSize(interp.texte, 168);
  doc.text(interpLines.slice(0, 3), 20, y + 15);

  y += 44;

  // Section scores
  txt("Résultats par demi-journée", 14, y + 6, 12, MARINE);
  y += 12;

  SECTIONS.forEach((s, i) => {
    const sd = bySection[s.id];
    const pctVal = pct(sd.score, sd.max);
    const cx = i < 2 ? 14 : 107;
    const cy = i % 2 === 0 ? y : (i === 1 ? y : y + 28);
    if (i === 2) y += 28;

    addRect(cx, cy, 89, 24, ...WHITE, true);
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.setFont(undefined, "bold");
    doc.text(s.label, cx + 4, cy + 7);
    doc.setFont(undefined, "normal");
    doc.text(s.title, cx + 4, cy + 13);
    // bar track
    doc.setFillColor(...BEIGE);
    doc.roundedRect(cx + 4, cy + 16, 68, 3, 1, 1, "F");
    doc.setFillColor(...CORAL);
    doc.roundedRect(cx + 4, cy + 16, Math.round(68 * pctVal / 100), 3, 1, 1, "F");
    doc.setFontSize(8);
    doc.setTextColor(...MARINE);
    doc.text(`${sd.score}/${sd.max} pts — ${pctVal}%`, cx + 75, cy + 19, { align: "right" });
  });

  y += 38;

  // Detail table header
  addRect(14, y, 182, 8, ...MARINE);
  txt("Critère", 18, y + 5.5, 8, WHITE);
  txt("Demi-journée", 120, y + 5.5, 8, WHITE);
  txt("Niveau", 168, y + 5.5, 8, WHITE);
  y += 8;

  const LEVEL_COLORS_PDF = {
    1: { bg: [253, 240, 238], text: [232, 97, 74] },
    2: { bg: [253, 246, 238], text: [232, 163, 74] },
    3: { bg: [238, 246, 243], text: [58, 140, 114] },
    4: { bg: [238, 240, 243], text: [28, 43, 58] }
  };

  QUESTIONS.forEach((q, i) => {
    const val = state.answers[q.id] || 1;
    const section = getSection(q.section);
    const lv = LEVELS[val - 1];
    const lc = LEVEL_COLORS_PDF[val];
    const rowH = 9;
    const bg = i % 2 === 0 ? WHITE : [248, 246, 242];

    // New page if needed
    if (y + rowH > 285) {
      doc.addPage();
      y = 15;
      addRect(14, y, 182, 8, ...MARINE);
      txt("Critère", 18, y + 5.5, 8, WHITE);
      txt("Demi-journée", 120, y + 5.5, 8, WHITE);
      txt("Niveau", 168, y + 5.5, 8, WHITE);
      y += 8;
    }

    addRect(14, y, 182, rowH, ...bg);
    doc.setFontSize(7.5);
    doc.setTextColor(...MARINE);
    const shortText = `${i+1}. ${q.text}`;
    const lines = doc.splitTextToSize(shortText, 98);
    doc.text(lines[0], 18, y + 6);
    doc.setTextColor(...MUTED);
    doc.setFontSize(7);
    doc.text(section.label, 120, y + 6);

    // Level pill
    addRect(158, y + 1.5, 34, 6, ...lc.bg);
    doc.setFontSize(7);
    doc.setTextColor(...lc.text);
    doc.text(`N${val} — ${lv.label}`, 175, y + 6, { align: "center" });

    y += rowH;
  });

  // Footer last page
  y += 8;
  if (y > 275) { doc.addPage(); y = 20; }
  addRect(14, y, 182, 12, ...BEIGE, true);
  txt("Ce positionnement est confidentiel et personnel. Il sera comparé avec votre positionnement de fin de formation.", 105, y + 5, 7.5, MUTED, "center", 170);
  txt("PsychoPedia Formations — psychopedia-formations.fr", 105, y + 10, 7.5, MUTED, "center");

  // Save
  const filename = prenom !== "Participant(e)"
    ? `SEP-positionnement-${prenom.replace(/\s+/g, "-")}.pdf`
    : "SEP-auto-positionnement.pdf";
  doc.save(filename);
}

/* ── EVENT LISTENERS ──────────────────────────────────── */

document.getElementById("btn-start").addEventListener("click", () => {
  state.prenom = document.getElementById("prenom-input").value.trim();
  showScreen("quiz");
  renderQuestion(state.currentIndex);
});

document.getElementById("btn-next").addEventListener("click", () => {
  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex++;
    renderQuestion(state.currentIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showScreen("results");
    renderResults();
  }
});

document.getElementById("btn-prev").addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderQuestion(state.currentIndex);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

document.getElementById("btn-pdf").addEventListener("click", generatePDF);

document.getElementById("btn-restart").addEventListener("click", () => {
  state = { currentIndex: 0, answers: {}, prenom: "" };
  document.getElementById("prenom-input").value = "";
  showScreen("intro");
});
