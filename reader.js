"use strict";

const labels = {
  fr: {
    brand: "Lecteur Rizal",
    language: "Traductions",
    contents: "Sommaire",
    scan: "Voir le fac-similé ↗",
    about: "Sources et méthode",
    help: "Survolez un mot pour le traduire. Cliquez ou touchez-le pour lire la phrase et explorer le mot.",
    prev: "← Précédent",
    next: "Suivant →",
    close: "Fermer",
    word: "Fiche de lecture",
    sentence: "La phrase",
    grammar: "Dans la phrase",
    senses: "Sens du mot",
    origin: "Étymologie",
    lemma: "Lemme",
    head: "se rattache à",
    dict: "Consulter le Wiktionnaire ↗",
    unknown: "L’origine de ce mot reste à vérifier dans les sources.",
    noSenses: "Aucun autre sens documenté dans cette fiche.",
    sourceText:
      "José Rizal a daté ce récit de Madrid, le 23 novembre 1890, sous le nom de Laong-Laan. Le lecteur suit les pages 318 à 332 de Prosa por José Rizal (Manille, 1961). Les sections facilitent la navigation. Les césures et les défauts de reconnaissance évidents ont été corrigés.",
    method:
      "Les traductions de lecture combinent traduction automatique et révision éditoriale. Les mots outils et certaines locutions ont une glose propre au passage. Les autres gloses sont indicatives. Les fonctions et formes grammaticales proviennent d’une analyse automatique espagnole (spaCy) et peuvent demander une vérification.",
    dictionary:
      "Les sens et étymologies sont adaptés du Wiktionnaire français et anglais, via Kaikki et Wiktextract (CC BY-SA). Certaines notices sont traduites. Les liens de chaque fiche donnent accès aux articles et à leur historique.",
    keys: "Au clavier, utilisez Tab pour entrer dans le texte, les flèches pour passer au mot suivant ou précédent, Entrée pour ouvrir la fiche et Échap pour la fermer.",
    loadError: "Le texte n’a pas pu être chargé.",
    retry: "Réessayer",
    sourceLink: "Fac-similé de l’édition de 1961",
    code: "Dépôt et crédits",
    frDict: "Wiktionnaire",
    enDict: "Wiktionary",
    printed: "p.",
    translated: "Traduction",
    showPage: "Lire la traduction complète",
    showOriginal: "Revenir au texte espagnol",
    translationHelp: "Traduction française de la page en cours.",
    signature: "Madrid, le 23 novembre 1890 · Laong-Laan",
  },
  en: {
    brand: "Rizal Reader",
    language: "Translations",
    contents: "Contents",
    scan: "View the facsimile ↗",
    about: "Sources and method",
    help: "Hover over a word to translate it. Click or tap it to read the sentence and explore the word.",
    prev: "← Previous",
    next: "Next →",
    close: "Close",
    word: "Word notes",
    sentence: "The sentence",
    grammar: "In this sentence",
    senses: "Word senses",
    origin: "Etymology",
    lemma: "Lemma",
    head: "depends on",
    dict: "Open Wiktionary ↗",
    unknown: "The origin of this word still needs to be checked.",
    noSenses: "No additional sense is documented in this entry.",
    sourceText:
      "José Rizal dated this story in Madrid on 23 November 1890 and signed it Laong-Laan. The reader follows pages 318–332 of Prosa por José Rizal (Manila, 1961). Sections have been added for navigation. Line breaks and clear recognition errors have been corrected.",
    method:
      "Reading translations combine machine translation and editorial revision. Function words and several expressions have passage-specific glosses. Other glosses are approximate. Grammatical functions and forms come from an automatic Spanish analysis (spaCy) and may need checking.",
    dictionary:
      "Senses and etymologies are adapted from French and English Wiktionary via Kaikki and Wiktextract (CC BY-SA). Some entries are translated. Each word card links to dictionary entries with contributor histories.",
    keys: "With a keyboard, Tab into the text, use the arrow keys to move between words, press Enter for notes and Escape to close.",
    loadError: "The text could not be loaded.",
    retry: "Try again",
    sourceLink: "Facsimile of the 1961 edition",
    code: "Repository and credits",
    frDict: "Wiktionnaire",
    enDict: "Wiktionary",
    printed: "p.",
    translated: "Translation",
    showPage: "Read the full translation",
    showOriginal: "Return to the Spanish text",
    translationHelp: "English translation of the current page.",
    signature: "Madrid, 23 November 1890 · Laong-Laan",
  },
};
const sections = [
  [0, "La légende", "The legend"],
  [5, "Le chasseur", "The hunter"],
  [24, "Les présents", "The gifts"],
  [34, "Ce que l’on raconte", "What people say"],
  [40, "Juan et Sinang", "Juan and Sinang"],
  [59, "Les noces", "The wedding"],
  [65, "L’attente", "The vigil"],
];
const category = {
  ADJ: ["adjectif", "adjective"],
  ADP: ["préposition", "preposition"],
  ADV: ["adverbe", "adverb"],
  AUX: ["auxiliaire", "auxiliary"],
  CCONJ: ["conjonction de coordination", "coordinating conjunction"],
  DET: ["déterminant", "determiner"],
  INTJ: ["interjection", "interjection"],
  NOUN: ["nom", "noun"],
  NUM: ["numéral", "numeral"],
  PRON: ["pronom", "pronoun"],
  PROPN: ["nom propre", "proper noun"],
  SCONJ: ["conjonction de subordination", "subordinating conjunction"],
  VERB: ["verbe", "verb"],
  X: ["forme non classée", "unclassified form"],
  SYM: ["symbole", "symbol"],
  PART: ["particule", "particle"],
  PUNCT: ["ponctuation", "punctuation"],
};
const roles = {
  ROOT: ["noyau de la phrase", "root of the sentence"],
  acl: ["proposition qui complète un nom", "clause modifying a noun"],
  advcl: ["subordonnée circonstancielle", "adverbial clause"],
  advmod: ["modificateur adverbial", "adverbial modifier"],
  amod: ["qualifie un nom", "adjectival modifier"],
  appos: ["apposition", "apposition"],
  aux: ["auxiliaire", "auxiliary"],
  case: ["introduit un complément", "case marker"],
  cc: ["relie deux éléments coordonnés", "coordinator"],
  ccomp: ["proposition complément", "clausal complement"],
  compound: ["élément composé", "compound element"],
  conj: ["élément coordonné", "coordinated element"],
  cop: ["copule", "copula"],
  csubj: ["proposition sujet", "clausal subject"],
  dep: ["dépendant syntaxique", "syntactic dependent"],
  det: ["détermine un nom", "determiner of a noun"],
  "expl:impers": ["marque impersonnelle", "impersonal marker"],
  "expl:pass": ["marque de passif", "passive marker"],
  "expl:pv": ["élément du verbe pronominal", "pronominal verb marker"],
  fixed: ["élément de locution", "part of a fixed expression"],
  flat: ["élément de nom complexe", "part of a complex name"],
  iobj: ["complément d’objet indirect", "indirect object"],
  mark: ["introduit une subordonnée", "subordinator"],
  nmod: ["complément du nom", "nominal modifier"],
  nsubj: ["sujet", "subject"],
  nummod: ["modificateur numérique", "numeric modifier"],
  obj: ["complément d’objet direct", "direct object"],
  obl: ["complément oblique", "oblique complement"],
  parataxis: ["proposition juxtaposée", "juxtaposed clause"],
  punct: ["ponctuation", "punctuation"],
  xcomp: ["complément prédicatif", "open clausal complement"],
};
const features = {
  Masc: ["masculin", "masculine"],
  Fem: ["féminin", "feminine"],
  Plur: ["pluriel", "plural"],
  Sing: ["singulier", "singular"],
  Ind: ["indicatif", "indicative"],
  Sub: ["subjonctif", "subjunctive"],
  Imp: ["impératif", "imperative"],
  Cnd: ["conditionnel", "conditional"],
  Pres: ["présent", "present"],
  Fut: ["futur", "future"],
  Past: ["passé", "past"],
  Inf: ["infinitif", "infinitive"],
  Ger: ["gérondif", "gerund"],
  Part: ["participe", "participle"],
  1: ["1ʳᵉ personne", "1st person"],
  2: ["2ᵉ personne", "2nd person"],
  3: ["3ᵉ personne", "3rd person"],
  Def: ["défini", "definite"],
  Cmp: ["comparatif", "comparative"],
  Card: ["cardinal", "cardinal"],
  Ord: ["ordinal", "ordinal"],
};
const $ = (selector) => document.querySelector(selector);
const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};
function external(title, url) {
  const a = el("a", title);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}
let language = "fr";
try {
  if (localStorage.getItem("rizal-lang") === "en") language = "en";
} catch {}
const L = (key) => labels[language][key];
const local = (pair) => pair[language === "fr" ? 0 : 1];
let reading,
  dictionary,
  chapter = 0,
  words = [],
  activeWord = null;
const article = $("#text"),
  dialog = $("#dialog"),
  details = $("#details"),
  tooltip = $("#tooltip");
function inspect(node) {
  const [p, s, i] = node.dataset.at.split(".").map(Number);
  const sentence = reading[p][s];
  return { sentence, index: i, token: sentence.t[i] };
}
function hideTip() {
  tooltip.hidden = true;
}
function showTip(word) {
  if (!word || dialog.open) return hideTip();
  tooltip.textContent = inspect(word).token[language === "fr" ? 7 : 8];
  tooltip.hidden = false;
  const range = word.getBoundingClientRect(),
    box = tooltip.getBoundingClientRect();
  tooltip.style.left =
    Math.max(
      6,
      Math.min(
        innerWidth - box.width - 6,
        range.left + (range.width - box.width) / 2,
      ),
    ) + "px";
  const top = range.top - box.height - 7;
  tooltip.style.top = (top < 6 ? range.bottom + 7 : top) + "px";
}
function setActive(word) {
  const old = article.querySelector('[tabindex="0"]');
  if (old) old.tabIndex = -1;
  word.tabIndex = 0;
}
function describeMorph(raw) {
  const pieces = [];
  for (const item of raw.split("|")) {
    const [key, val] = item.split("=");
    if (!key) continue;
    let pair;
    if (key === "Tense" && val === "Imp") pair = ["imparfait", "imperfect"];
    else if (key === "Definite" && val === "Ind")
      pair = ["indéfini", "indefinite"];
    else if (
      [
        "Gender",
        "Number",
        "Mood",
        "Tense",
        "Person",
        "VerbForm",
        "Definite",
        "Degree",
        "NumType",
      ].includes(key)
    )
      pair = features[val];
    else if (key === "Reflex") pair = ["réfléchi", "reflexive"];
    else if (key === "Poss") pair = ["possessif", "possessive"];
    if (pair) pieces.push(local(pair));
  }
  return pieces.join(" · ");
}
function para(parent, text, cls) {
  const p = el("p", text, cls);
  parent.append(p);
  return p;
}
function openDialog() {
  hideTip();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
function showWord(word) {
  setActive(word);
  activeWord = word;
  word.classList.add("selected");
  const { sentence, index, token: t } = inspect(word),
    entry = dictionary[t[2]],
    notes = entry[language];
  const pos = local(category[t[3]] || category.X);
  details.replaceChildren(el("div", L("word"), "eyebrow"));
  const title = el("h2", t[0]);
  title.id = "dialog-title";
  title.lang = "es";
  details.append(title);
  para(details, t[language === "fr" ? 7 : 8]);
  if (t.length > 9)
    para(
      details,
      (language === "fr" ? "Dans l’expression · " : "In the expression · ") +
        t[language === "fr" ? 9 : 10],
      "meta",
    );
  para(details, L("lemma") + " · " + entry.lemma + "　·　" + pos, "meta");
  const block = el("section", undefined, "sentence");
  block.append(el("strong", L("sentence")));
  const original = el("p");
  original.lang = "es";
  sentence.t.forEach((v, i) =>
    original.append(i === index ? el("mark", v[0]) : v[0], v[1]),
  );
  block.append(original);
  para(block, sentence[language]);
  details.append(block);
  details.append(el("h3", L("grammar")));
  let role = local(roles[t[4]] || roles.dep);
  if (t[5] !== index)
    role += " · " + L("head") + " « " + sentence.t[t[5]][0] + " »";
  para(details, role);
  const morph = describeMorph(t[6]);
  if (morph) para(details, morph, "morph");
  details.append(el("h3", L("senses")));
  if (notes.s.length) {
    const ul = el("ul");
    for (const sense of notes.s) ul.append(el("li", sense));
    details.append(ul);
  } else para(details, L("noSenses"), "meta");
  details.append(el("h3", L("origin")));
  para(details, notes.e || L("unknown"));
  if (notes.original) {
    const sourceText = el("details");
    sourceText.append(el("summary", language === "fr" ? "Lire la formulation anglaise" : "Read the French wording"));
    const original = para(sourceText, notes.original);
    original.lang = language === "fr" ? "en" : "fr";
    details.append(sourceText);
  }
  const sources = el("div", undefined, "source");
  for (const [i, lang] of [
    language,
    language === "fr" ? "en" : "fr",
  ].entries()) {
    if (i) sources.append(" · ");
    sources.append(
      external(
        L(lang + "Dict") + " ↗",
        "https://" +
          lang +
          ".wiktionary.org/wiki/" +
          encodeURIComponent(entry.lemma) +
          (lang === "fr" ? "#Espagnol" : "#Spanish"),
      ),
    );
  }
  details.append(sources);
  openDialog();
}
function showAbout() {
  details.replaceChildren();
  const title = el("h2", L("about"));
  title.id = "dialog-title";
  details.append(title);
  for (const k of ["sourceText", "method", "dictionary", "keys"])
    para(details, L(k));
  details.append(
    external(L("sourceLink"), $(".scan").href),
    " · ",
    external(L("code"), "https://github.com/smichea/lecteur-rizal"),
  );
  openDialog();
}
function updateLabels() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i]").forEach((n) => {
    n.textContent = L(n.dataset.i);
  });
  document
    .querySelectorAll("[data-lang]")
    .forEach((n) =>
      n.setAttribute("aria-pressed", String(n.dataset.lang === language)),
    );
  $("#close").setAttribute("aria-label", L("close"));
  $("#chapters").setAttribute("aria-label", L("contents"));
  $("#prev").textContent = L("prev");
  $("#next").textContent = L("next");
  renderNav();
}
const chapterTitle = (i) => sections[i][language === "fr" ? 1 : 2];
function renderNav() {
  const nav = $("#chapters");
  nav.replaceChildren();
  sections.forEach((c, i) => {
    const a = el("a");
    a.href = "#sec-" + (i + 1);
    a.append(
      el("span", String(i + 1).padStart(2, "0")),
      el("span", chapterTitle(i)),
    );
    if (i === chapter) a.setAttribute("aria-current", "page");
    a.addEventListener("click", () => {
      if (i === chapter) navigate(false);
    });
    nav.append(a);
  });
}
let showingTranslation = false;
function renderChapter() {
  const a = sections[chapter][0],
    b = sections[chapter + 1]?.[0] ?? reading.length;
  const frag = document.createDocumentFragment();
  const toggle = $("#page-translation");
  toggle.hidden = false;
  toggle.textContent = L(showingTranslation ? "showOriginal" : "showPage");
  article.lang = showingTranslation ? language : "es";
  $('[data-i="help"]').textContent = L(showingTranslation ? "translationHelp" : "help");
  words = [];
  for (let p = a; p < b; p++) {
    if (showingTranslation) {
      frag.append(el("p", reading[p].map(sentence => sentence[language]).join(" ")));
      continue;
    }
    const paragraph = el("p");
    reading[p].forEach((sentence, s) => {
      if (s) paragraph.append(" ");
      sentence.t.forEach((t, i) => {
        if (t.length === 2) {
          paragraph.append(t[0] + t[1]);
          return;
        }
        const word = el("span", t[0], "word");
        word.setAttribute("role", "button");
        word.tabIndex = words.length ? -1 : 0;
        word.dataset.at = [p, s, i].join(".");
        words.push(word);
        paragraph.append(word, t[1]);
      });
    });
    frag.append(paragraph);
  }
  if (chapter === sections.length - 1)
    frag.append(
      el("p", showingTranslation ? L("signature") : "Madrid, 23 de Noviembre (1890) · Laong-Laan", "signature"),
    );
  article.replaceChildren(frag);
  $("#heading").textContent = chapterTitle(chapter);
  const first = reading[a][0].page,
    last = reading[b - 1].at(-1).page;
  $("#folio").textContent =
    L("printed") + " " + first + (first === last ? "" : "–" + last);
  $("#prev").disabled = chapter === 0;
  $("#next").disabled = chapter === sections.length - 1;
}
function navigate(initial) {
  const match = location.hash.match(/^#sec-([1-7])$/);
  chapter = match ? Number(match[1]) - 1 : 0;
  hideTip();
  $("aside").classList.remove("open");
  $("#contents-toggle").setAttribute("aria-expanded", "false");
  renderNav();
  if (!reading) return;
  renderChapter();
  if (!initial) {
    $("#heading").focus({ preventScroll: true });
    $("#heading").scrollIntoView({ block: "start" });
  }
}
$("#contents-toggle").onclick = () =>
  $("#contents-toggle").setAttribute(
    "aria-expanded",
    String($("aside").classList.toggle("open")),
  );
$("#page-translation").onclick = () => {
  showingTranslation = !showingTranslation;
  hideTip();
  renderChapter();
};
$("#about").onclick = showAbout;
$("#close").onclick = () => dialog.close();
dialog.addEventListener("click", (ev) => {
  if (ev.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  if (activeWord) {
    activeWord.classList.remove("selected");
    activeWord.focus({ preventScroll: true });
  }
  activeWord = null;
  hideTip();
});
article.addEventListener("pointerover", (e) => {
  if (e.pointerType !== "touch") showTip(e.target.closest(".word"));
});
article.addEventListener("pointerout", hideTip);
article.addEventListener("focusin", (e) => {
  const w = e.target.closest(".word");
  if (w) {
    setActive(w);
    showTip(w);
  }
});
article.addEventListener("focusout", hideTip);
article.addEventListener("click", (e) => {
  const w = e.target.closest(".word");
  if (w) showWord(w);
});
article.addEventListener("keydown", (e) => {
  const w = e.target.closest(".word");
  if (!w) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    showWord(w);
    return;
  }
  if (e.key === "Escape") {
    hideTip();
    return;
  }
  const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (dir) {
    e.preventDefault();
    const n = words[words.indexOf(w) + dir];
    if (n) n.focus();
  }
});
window.addEventListener("scroll", hideTip, { passive: true });
window.addEventListener("resize", hideTip);
window.addEventListener("hashchange", () => navigate(false));
$("#prev").onclick = () => {
  location.hash = "sec-" + chapter;
};
$("#next").onclick = () => {
  location.hash = "sec-" + (chapter + 2);
};
document.querySelectorAll("[data-lang]").forEach(
  (button) =>
    (button.onclick = () => {
      language = button.dataset.lang;
      try {
        localStorage.setItem("rizal-lang", language);
      } catch {}
      hideTip();
      updateLabels();
      if (reading) renderChapter();
    }),
);
async function load() {
  try {
    [reading, dictionary] = await Promise.all(
      ["reading", "dictionary"].map(async (key) => {
        const r = await fetch("./data/" + key + ".json");
        if (!r.ok) throw Error(key);
        return r.json();
      }),
    );
    navigate(true);
  } catch {
    article.replaceChildren(el("p", L("loadError"), "error"));
    const btn = el("button", L("retry"));
    btn.onclick = load;
    article.append(btn);
  }
}
updateLabels();
load();
