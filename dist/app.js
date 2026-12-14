"use strict";

const profile = window.portfolio;
const siteRoot = new URL(".", document.currentScript.src);
const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");

const icons = {
  activity: '<path d="M2 12h5l3-7 4 14 3-7h5"/>',
  spark: '<path d="M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-8h6v8"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  book: '<path d="M12 6v15m0-15C9 4 6 4 3 5v14c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 1Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 13h18m-9 0v2"/>',
  school: '<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c3 3 9 3 12 0v-6m4-2v6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  cat: '<path d="M4 12V4l5 4a12 12 0 0 1 6 0l5-4v8a8 8 0 0 1-16 0Zm5 1v.1m6-.1v.1m-4 3h2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1"/>',
  moon: '<path d="M20 15A8 8 0 0 1 9 4a8.5 8.5 0 1 0 11 11Z"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  document: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  chart: '<path d="M4 4v16h16M8 16v-3m4 3V9m4 7V6"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  play: '<path d="m9 5 11 7-11 7Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  external: '<path d="M6 18 18 6M8 6h10v10"/>',
  github: '<path d="M9 19c-3 1-3-1-4-1m10 4v-3.2c0-.8-.3-1.4-.8-1.8 3-.3 5.8-1.4 5.8-6A5 5 0 0 0 18.7 8 5 5 0 0 0 18.5 4S17.4 3.7 15 5a12 12 0 0 0-6 0C6.6 3.7 5.5 4 5.5 4a5 5 0 0 0-.2 4A5 5 0 0 0 4 11c0 4.6 2.8 5.7 5.8 6-.5.4-.8 1-.8 1.8V22"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v6m0-9v.1m4 9v-6m0 2a2.5 2.5 0 0 1 5 0v4"/>',
  x: '<path d="M4 4h4l12 16h-4L4 4Zm15 0-6 7m-2 2-7 7"/>',
  volume: '<path d="M4 9h4l4-4v14l-4-4H4Zm12 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>',
  mute: '<path d="M4 9h4l4-4v14l-4-4H4Zm12 1 5 5m0-5-5 5"/>',
  music: '<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>'
};

function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (icons[name] || icons.spark) + '</svg>';
}

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function addLink(parent, label, url, iconName) {
  const link = make("a", "pill-link");
  link.href = url;
  addPressCue(link);
  if (iconName) link.innerHTML = icon(iconName);
  link.append(document.createTextNode(label));
  parent.append(link);
  return link;
}

function remember(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function previous(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function updatePressed(button, value, label, iconName) {
  button.setAttribute("aria-pressed", String(value));
  if (label) {
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  if (iconName) (button.querySelector("[data-icon]") || button).innerHTML = icon(iconName);
}

$$("[data-icon]").forEach((node) => { node.innerHTML = icon(node.dataset.icon); });
const motionButton = $("#motion-switch");
function setArtworkMotion(paused) {
  root.classList.toggle("art-paused", paused);
  updatePressed(motionButton, paused, paused ? "Resume animations" : "Pause animations", paused ? "play" : "pause");
}
motionButton.addEventListener("click", () => {
  const paused = !root.classList.contains("art-paused");
  setArtworkMotion(paused);
  remember("portfolio-artwork-paused", String(paused));
});
setArtworkMotion(previous("portfolio-artwork-paused") === "true");

const soundButton = $("#sound-switch");
const clickSounds = window.Cuelume;
let sound = false;

function setClickSounds(enabled) {
  sound = enabled;
  clickSounds?.setEnabled(enabled);
  updatePressed(soundButton, sound, sound ? "Mute click sounds" : "Enable click sounds");
}

function addPressCue(control, hover = "tick") {
  control.dataset.cuelumeHover = hover;
  control.dataset.cuelumePress = "";
  control.dataset.cuelumeRelease = "";
}

if (!clickSounds || !(window.AudioContext || window.webkitAudioContext)) {
  soundButton.disabled = true;
  updatePressed(soundButton, false, "Click sounds unavailable");
} else {
  try { sound = sessionStorage.getItem("portfolio-sound") === "true"; } catch {}
  setClickSounds(sound);
  clickSounds.bind();
}

soundButton.addEventListener("click", () => {
  setClickSounds(!sound);
  try { sessionStorage.setItem("portfolio-sound", String(sound)); } catch {}
  if (sound) clickSounds.play("toggle");
});
document.addEventListener("click", (event) => {
  const control = event.target.closest("button, a");
  if (!sound || !control || control === soundButton || control.hasAttribute("data-cuelume-toggle")) return;
  if (!control.hasAttribute("data-cuelume-press") || event.detail === 0) clickSounds.play("press");
});

const projectsPage = root.dataset.page === "projects";
$("#footer-name").textContent = profile.name || "Personal portfolio";
const coverImage = $(".cover-image");
if (coverImage) coverImage.style.backgroundImage = "url(" + JSON.stringify(new URL(profile.artwork.cover, siteRoot)) + ")";

function initHero() {
  const displayName = profile.name || "Your Name";
  $("#name").textContent = displayName;
  if (profile.bio.length) {
    $("#bio").append(...profile.bio.map(paragraph => make("p", "", paragraph)));
    $('meta[name="description"]').content = profile.bio[0];
  }
  if (profile.location) {
    $("#location").textContent = profile.location;
    $("#location").hidden = false;
  }

  const clock = $("#local-time");
  const indiaTime = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true
  });
  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = indiaTime.format(now) + " IST";
  }
  updateClock();
  setInterval(updateClock, 30000);

  const role = $("#role");
  const roles = profile.roles.filter(Boolean);
  let roleIndex = 0;
  if (roles.length) {
    role.textContent = roles[0];
    $("#role-accessible").textContent = roles[0];
  }
  if (roles.length > 1) {
    setInterval(() => {
      if (reducedMotion.matches || root.classList.contains("art-paused") || document.hidden) return;
      roleIndex = (roleIndex + 1) % roles.length;
      role.textContent = roles[roleIndex];
      role.classList.remove("changing");
      requestAnimationFrame(() => requestAnimationFrame(() => role.classList.add("changing")));
    }, 3000);
  }

  const avatar = $("#avatar");
  const avatarImage = $("#avatar img");
  avatarImage.src = profile.artwork.avatar;
  avatarImage.alt = profile.artwork.avatarAlt;
  let alternate = false;
  $("#avatar-switch").addEventListener("click", () => {
    alternate = !alternate;
    if (profile.artwork.alternateAvatar) {
      avatarImage.src = alternate ? profile.artwork.alternateAvatar : profile.artwork.avatar;
      avatarImage.alt = alternate ? profile.artwork.alternateAvatarAlt || "" : profile.artwork.avatarAlt;
    } else {
      avatar.classList.toggle("mono", alternate);
    }
    avatar.classList.remove("switching");
    requestAnimationFrame(() => avatar.classList.add("switching"));
    updatePressed($("#avatar-switch"), alternate, alternate ? "Restore original avatar style" : "Switch avatar style");
  });

  avatar.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches || root.classList.contains("art-paused")) return;
    const box = avatar.getBoundingClientRect();
    avatar.style.setProperty("--tilt-x", (.5 - (event.clientY - box.top) / box.height) * 13 + "deg");
    avatar.style.setProperty("--tilt-y", ((event.clientX - box.left) / box.width - .5) * 13 + "deg");
  });
  avatar.addEventListener("pointerleave", () => {
    avatar.style.removeProperty("--tilt-x");
    avatar.style.removeProperty("--tilt-y");
  });

  for (let index = 0; index < 18; index++) {
    const ember = make("span", "ember");
    ember.style.setProperty("--left", (index * 53 % 101) + "%");
    ember.style.setProperty("--size", (1 + index % 4) + "px");
    ember.style.setProperty("--period", (6 + index % 7) + "s");
    ember.style.setProperty("--delay", (-index * .79) + "s");
    ember.style.setProperty("--wind", (44 + index % 7 * 9) + "px");
    $(".cover-embers").append(ember);
  }

  for (const item of profile.socials) {
    const wrapper = make("li");
    addLink(wrapper, item.label, item.url, item.icon);
    $("#socials").append(wrapper);
  }
  if (profile.email) {
    const wrapper = make("li");
    addLink(wrapper, "Email", "mailto:" + profile.email, "mail");
    $("#socials").append(wrapper);
  }
  if (profile.resume) {
    const wrapper = make("li");
    addLink(wrapper, "Résumé", profile.resume, "document");
    $("#socials").append(wrapper);
  }
  $("#socials").hidden = !$("#socials").children.length;

  const listenBrainzUser = profile.listenBrainzUser?.trim();
  if (listenBrainzUser) {
    const card = $("#listening");
    const status = card.querySelector(".listening-status");
    const trackName = card.querySelector(".listening-track");
    const artistName = card.querySelector(".listening-artist");
    const userPath = encodeURIComponent(listenBrainzUser);
    const api = "https://api.listenbrainz.org/1/user/" + userPath + "/";
    card.querySelector(".listening-history").href = "https://listenbrainz.org/user/" + userPath + "/";
    card.hidden = false;

    async function getTrack(path) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5500);
      try {
        const response = await fetch(api + path, { signal: controller.signal });
        if (!response.ok) throw new Error("Unable to read listening activity");
        const data = await response.json();
        const track = data.payload?.listens?.[0]?.track_metadata;
        return track?.track_name ? track : undefined;
      } finally {
        clearTimeout(timeout);
      }
    }

    function showListening(label, track) {
      status.textContent = label;
      trackName.textContent = track?.track_name || "";
      artistName.textContent = track?.artist_name || "";
      trackName.hidden = !trackName.textContent;
      artistName.hidden = !artistName.textContent;
    }

    async function refreshListening() {
      const nowPlaying = await getTrack("playing-now").catch(() => undefined);
      if (nowPlaying) {
        showListening("Now playing", nowPlaying);
        return;
      }
      try {
        const latest = await getTrack("listens?count=1");
        showListening(latest ? "Last played" : "No listening activity yet", latest);
      } catch {
        showListening("Listening activity unavailable");
      }
    }

    refreshListening();
    setInterval(() => {
      if (!document.hidden) refreshListening();
    }, 60000);
  }

  const stackColors = ["#83b8f8", "#c195ed", "#e8a873", "#90cbaa", "#eac669"];
  const skills = $("#stack-track");
  profile.stack.forEach((group, index) => {
    const list = make("ul", "skill-list");
    list.setAttribute("role", "list");
    list.style.setProperty("--chip", stackColors[index % stackColors.length]);
    list.append(...group.map(item => make("li", "", item)));
    skills.append(list);
  });
  $("#stack").hidden = !profile.stack.length;
  $("#stack-note").hidden = !profile.sampleStack;
}

function renderSubmissions(list, submissions) {
  for (const submission of submissions) {
    const item = make("li", "submission-row");
    const heading = make("h3");
    addLink(heading, submission.title, submission.url, "github");
    const metadata = make("p", "muted", submission.repository + " #" + submission.number + " · " + submission.status);
    item.append(heading, metadata);
    list.append(item);
  }
}

function renderHomeSections() {
  const upstream = profile.openSource || [];
  renderSubmissions($("#submission-list"), upstream);
  $("#open-source").hidden = !upstream.length;

  for (const [section, entries] of [["education", profile.education], ["experience", profile.experience], ["writing", profile.writing]]) {
    if (!entries?.length) continue;
    $("#" + section).hidden = false;
    $('.nav-links a[href="#' + section + '"]').hidden = false;
    for (const entry of entries) {
      const item = make(entry.url ? "article" : "details", "entry");
      const title = [entry.role || entry.title, entry.organization, entry.dates].filter(Boolean).join(" · ");
      if (entry.url) addLink(item, title, entry.url, "book");
      else item.append(make("summary", "", title));
      item.append(make("p", "muted", entry.description || entry.summary));
      $("#" + section + "-items").append(item);
    }
  }

  const contact = $("#contact-method");
  if (profile.email || profile.resume || profile.socials.length) contact.replaceChildren();
  if (profile.email) addLink(contact, "Email me", "mailto:" + profile.email, "mail");
  for (const item of profile.socials) addLink(contact, item.label, item.url, item.icon);
  const resume = $("#resume-slot");
  if (profile.resume) {
    resume.replaceChildren();
    addLink(resume, "View résumé", profile.resume, "briefcase");
  }
}

if (!projectsPage) {
  initHero();
  renderHomeSections();
}

function renderTags(list, items) {
  list.replaceChildren(...(items || []).map((item) => make("li", "", item)));
  list.hidden = !list.children.length;
}

async function loadContributions() {
  const status = $("#contribution-status");
  if (!status) return;

  try {
    const response = await fetch(new URL("assets/github-contributions.json", siteRoot));
    if (!response.ok) throw new Error("Unable to load contribution calendar");
    const { weeks, totalContributions } = await response.json();
    const grid = $(".contribution-grid");
    const detail = $("#contribution-detail");
    const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
    const days = [];
    const dates = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeZone: "UTC" });
    const months = new Intl.DateTimeFormat(undefined, { month: "short", timeZone: "UTC" });
    const formatNumber = new Intl.NumberFormat();
    let previousMonth;

    grid.style.setProperty("--weeks", weeks.length);
    weeks.forEach(({ contributionDays }, weekIndex) => {
      for (const { date, weekday, contributionCount, contributionLevel } of contributionDays) {
        const dayDate = new Date(date + "T00:00:00Z");
        const month = months.format(dayDate);
        const column = weekIndex + 1;
        if (month !== previousMonth) {
          const marker = make("span", "contribution-month", month);
          marker.style.gridColumn = column;
          marker.setAttribute("aria-hidden", "true");
          grid.append(marker);
          previousMonth = month;
        }
        const tile = make("button", "contribution-day");
        const label = dates.format(dayDate) + " · " + formatNumber.format(contributionCount)
          + (contributionCount === 1 ? " contribution" : " contributions");
        tile.type = "button";
        tile.tabIndex = -1;
        tile.title = label;
        tile.setAttribute("aria-label", label);
        tile.dataset.level = Math.max(0, levels.indexOf(contributionLevel));
        tile.style.gridColumn = column;
        tile.style.gridRow = weekday + 2;
        days.push(tile);
        grid.append(tile);
      }
    });

    if (!days.length) throw new Error("Empty contribution calendar");
    let selected = days.at(-1);
    function select(tile) {
      selected.tabIndex = -1;
      selected = tile;
      selected.tabIndex = 0;
      if (detail.textContent !== tile.title) detail.textContent = tile.title;
    }
    selected.tabIndex = 0;
    grid.addEventListener("focusin", event => select(event.target));
    grid.addEventListener("click", event => {
      const tile = event.target.closest(".contribution-day");
      if (tile) select(tile);
    });
    grid.addEventListener("keydown", event => {
      const index = days.indexOf(event.target);
      const offsets = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
      if (index < 0 || !(event.key in offsets)) return;
      event.preventDefault();
      days[Math.min(days.length - 1, Math.max(0, index + offsets[event.key]))].focus();
    });

    $("#contribution-total").textContent = formatNumber.format(totalContributions)
      + (totalContributions === 1 ? " contribution" : " contributions") + " in the last year";
    status.hidden = true;
    $("#contribution-content").hidden = false;
    $(".contribution-scroll").scrollLeft = $(".contribution-scroll").scrollWidth;
  } catch {
    status.textContent = "GitHub contributions are temporarily unavailable.";
  }
}
loadContributions();

const projectGrid = $("#project-grid");
const dialog = $("#project-dialog");
const projectLinks = dialog.querySelector(".dialog-links");
const dialogBenchmark = $("#dialog-benchmark");
const dialogImage = $(".dialog-image");
const dialogStack = $(".dialog-stack");
let projectTrigger;

function renderBenchmark(container, benchmark) {
  container.replaceChildren();
  container.hidden = !benchmark;
  if (benchmark) {
    container.append(make("strong", "", "Retrieval benchmark"), make("p", "", benchmark));
  }
}

function addProjectAction(container, url, label, iconName) {
  if (!url) return;
  const link = make("a", "icon-button");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);
  link.title = label;
  link.innerHTML = icon(iconName);
  addPressCue(link);
  container.append(link);
}

function projectHeading(project) {
  const heading = make("h3");
  const trigger = make("button", "project-trigger", project.title);
  trigger.type = "button";
  trigger.setAttribute("aria-haspopup", "dialog");
  addPressCue(trigger, "whisper");
  trigger.addEventListener("click", () => openProject(project, trigger));
  heading.append(trigger);
  return heading;
}

function openProject(project, trigger) {
  projectTrigger = trigger;
  dialog.querySelector(".dialog-title").textContent = project.title;
  dialog.querySelector(".dialog-type").textContent = project.category;
  dialog.querySelector(".dialog-description").textContent = project.details || project.description;
  renderBenchmark(dialogBenchmark, project.benchmark);
  renderTags(dialogStack.querySelector(".tags"), project.stack);
  dialogStack.hidden = !project.stack?.length;
  dialogImage.hidden = !project.preview;
  if (project.preview) {
    dialogImage.alt = project.preview.alt;
    dialogImage.src = new URL(project.preview.image, siteRoot);
  } else {
    dialogImage.removeAttribute("src");
    dialogImage.alt = "";
  }
  projectLinks.replaceChildren();
  addProjectAction(projectLinks, project.appUrl, "Open " + project.title + " app", "external");
  addProjectAction(projectLinks, project.repository, project.title + " on GitHub", "github");
  dialog.showModal();
  dialog.scrollTop = 0;
  hoveredProject = focusedProject = null;
  updateProjectPreview();
}
$(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  if (document.activeElement === document.body || dialog.contains(document.activeElement)) {
    projectTrigger?.focus({ preventScroll: true });
  }
  hoveredProject = focusedProject = null;
  updateProjectPreview();
});
function appendProjectPreview(container, project) {
  if (!project.preview) return;
  const { image, video, alt } = project.preview;
  const figure = make("figure", "project-preview");
  const media = make("div", "project-media");
  const screenshot = make("img");
  screenshot.src = new URL(image, siteRoot);
  screenshot.alt = alt;
  screenshot.loading = "lazy";
  screenshot.decoding = "async";
  screenshot.width = 1056;
  screenshot.height = 660;
  media.append(screenshot);
  if (video) {
    const clip = make("video", "project-preview-clip");
    clip.dataset.src = new URL(video, siteRoot);
    clip.preload = "none";
    clip.defaultMuted = true;
    clip.muted = true;
    clip.playsInline = true;
    clip.loop = true;
    clip.setAttribute("aria-hidden", "true");
    clip.addEventListener("playing", () => clip.classList.add("playing"));
    clip.addEventListener("pause", () => clip.classList.remove("playing"));
    clip.addEventListener("error", () => clip.classList.remove("playing"));
    media.append(clip);
  }
  const caption = make("figcaption", "project-preview-caption", project.title);
  caption.setAttribute("aria-hidden", "true");
  figure.append(media, caption);
  container.append(figure);
}

profile.projects.forEach((project) => {
  const article = make("article", "project-card");
  appendProjectPreview(article, project);

  const body = make("div", "project-body");
  const heading = make("div", "project-card-heading");
  heading.append(projectHeading(project));
  if (project.title === profile.currentlyBuilding) {
    heading.append(make("span", "project-current", "Currently building"));
  }
  const footer = make("div", "project-card-footer");
  const tags = make("ul", "tags");
  renderTags(tags, project.stack);
  const links = make("div", "project-card-links");
  addProjectAction(links, project.appUrl, "Open " + project.title + " app", "external");
  addProjectAction(links, project.repository, project.title + " on GitHub", "github");
  footer.append(tags, links);
  body.append(heading, make("p", "project-card-category", project.category),
    make("p", "project-description", project.description), footer);
  article.append(body);
  projectGrid.append(article);
});
if (!profile.projects.length) projectGrid.append(make("p", "muted", "Projects coming soon."));

const projectList = $("#project-list");
function projectRow(project) {
  const row = make("li", "project-row");
  row.append(projectHeading(project), make("p", "project-description", project.description));
  appendProjectPreview(row, project);
  return row;
}
if (projectList) {
  $("#more-projects").hidden = !profile.moreProjects.length;
  projectList.append(...profile.moreProjects.map(project => projectRow(project)));
}

const projectClips = $$(".project-preview-clip");
const visibleClips = new Set();
let hoveredProject;
let focusedProject;
let previewProject;

function updatePreviewPlayback() {
  const animate = !dialog.open && !reducedMotion.matches && !root.classList.contains("art-paused") && !document.hidden;
  const featuredClip = previewProject?.querySelector(".project-preview-clip");
  for (const clip of projectClips) {
    const shouldPlay = finePointer.matches ? clip === featuredClip : visibleClips.has(clip);
    if (animate && shouldPlay) {
      if (!clip.hasAttribute("src")) clip.src = clip.dataset.src;
      if (clip.paused) clip.play().catch(() => {});
    } else if (!clip.paused) {
      clip.pause();
    }
  }
}

function positionPreview() {
  if (!previewProject?.classList.contains("project-row")) return;
  const bounds = previewProject.getBoundingClientRect();
  const height = previewProject.querySelector(".project-preview").offsetHeight;
  const below = innerHeight - bounds.bottom;
  previewProject.classList.toggle("preview-above", below < height && bounds.top > below);
}

function updateProjectPreview() {
  const next = finePointer.matches ? hoveredProject || focusedProject : null;
  if (next !== previewProject) {
    previewProject?.classList.remove("preview-open", "preview-above");
    previewProject = next;
    positionPreview();
    previewProject?.classList.add("preview-open");
  }
  updatePreviewPlayback();
}

for (const preview of $$(".project-preview")) {
  const project = preview.parentElement;
  if (project.classList.contains("project-card")) {
    project.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse" || reducedMotion.matches || root.classList.contains("art-paused")) return;
      const bounds = preview.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
      const vertical = (event.clientY - bounds.top) / bounds.height - .5;
      preview.style.setProperty("--media-x", Math.max(-9, Math.min(9, horizontal * 18)) + "px");
      preview.style.setProperty("--media-y", Math.max(-7, Math.min(7, vertical * 14)) + "px");
    });
    project.addEventListener("pointerleave", () => {
      preview.style.removeProperty("--media-x");
      preview.style.removeProperty("--media-y");
    });
  }
  project.addEventListener("pointerenter", event => {
    if (event.pointerType !== "mouse" || !finePointer.matches) return;
    hoveredProject = project;
    updateProjectPreview();
  });
  project.addEventListener("pointerleave", () => {
    if (hoveredProject !== project) return;
    hoveredProject = null;
    updateProjectPreview();
  });
  project.addEventListener("focusin", () => {
    if (!finePointer.matches) return;
    focusedProject = project;
    updateProjectPreview();
  });
  project.addEventListener("focusout", event => {
    if (focusedProject !== project || project.contains(event.relatedTarget)) return;
    focusedProject = null;
    updateProjectPreview();
  });
}
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !previewProject || dialog.open) return;
  hoveredProject = focusedProject = null;
  updateProjectPreview();
});
finePointer.addEventListener("change", () => {
  hoveredProject = focusedProject = null;
  updateProjectPreview();
});
addEventListener("resize", positionPreview);

if (projectClips.length) {
  const previewObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .3) visibleClips.add(entry.target);
      else visibleClips.delete(entry.target);
    }
    updatePreviewPlayback();
  }, { threshold: .3 });
  projectClips.forEach(clip => previewObserver.observe(clip));
  motionButton.addEventListener("click", updatePreviewPlayback);
  reducedMotion.addEventListener("change", updatePreviewPlayback);
  document.addEventListener("visibilitychange", updatePreviewPlayback);
}

const themeButton = $("#theme-toggle");
function syncTheme() {
  const isLight = root.dataset.theme === "light";
  updatePressed(themeButton, isLight, isLight ? "Switch to dark mode" : "Switch to light mode");
  $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim();
}
let themeRipple;
function toggleTheme(event) {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  remember("portfolio-theme", root.dataset.theme);
  syncTheme();

  if (reducedMotion.matches) return;
  const bounds = themeButton.getBoundingClientRect();
  const x = event?.clientX || bounds.left + bounds.width / 2;
  const y = event?.clientY || bounds.top + bounds.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  themeRipple?.remove();
  const ripple = make("span", "theme-ripple");
  themeRipple = ripple;
  ripple.setAttribute("aria-hidden", "true");
  ripple.style.setProperty("--theme-x", x + "px");
  ripple.style.setProperty("--theme-y", y + "px");
  document.body.append(ripple);
  ripple.animate({
    clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"],
    opacity: [.26, 0]
  }, { duration: 490, easing: "ease-out" }).finished.then(() => ripple.remove()).catch(() => ripple.remove());
}

syncTheme();
themeButton.addEventListener("click", toggleTheme);
const navShortcuts = new Map([
  ["h", $('.nav-links a[aria-keyshortcuts="H"]')],
  ["p", $('.nav-links a[aria-keyshortcuts="P"]')],
  ["s", soundButton],
  ["t", themeButton],
  ["d", themeButton]
]);
$(".site-nav").addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.repeat || event.isComposing) return;
  const shortcut = navShortcuts.get(event.key.toLowerCase());
  if (!shortcut || shortcut.disabled) return;
  event.preventDefault();
  shortcut.click();
});

root.classList.add("js-motion");
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  }
}, { threshold: .06 });
$$(".reveal").filter((node) => !node.hidden).forEach((node) => observer.observe(node));

const progress = $(".reading-progress");
const pageLink = $('.nav-links a[aria-current="page"]');
const localLinks = $$('.nav-links a[href^="#"]:not([hidden])').filter(link => link !== pageLink);
function updateReadingState() {
  const max = root.scrollHeight - innerHeight;
  progress.style.setProperty("--read", String(max > 0 ? Math.min(1, scrollY / max) : 0));
  let active = pageLink;
  for (const link of localLinks) {
    if (document.querySelector(link.hash).getBoundingClientRect().top < innerHeight * .47) active = link;
  }
  for (const link of [pageLink, ...localLinks]) {
    if (link === active) link.setAttribute("aria-current", link === pageLink ? "page" : "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("scroll", updateReadingState, { passive: true });
addEventListener("resize", updateReadingState);
updateReadingState();

const pointer = $(".cursor-ring");
const cat = $(".companion");
const catButton = $("#companion-toggle");
let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, catX = 24, catY = 24;
let pointerSeen = false;
let catEnabled = false;
let frame = 0;
function animatePointer() {
  frame = 0;
  if (!pointerSeen || reducedMotion.matches || !finePointer.matches) return;
  cursorX += (mouseX - cursorX) * .22;
  cursorY += (mouseY - cursorY) * .22;
  pointer.style.transform = "translate3d(" + cursorX + "px," + cursorY + "px,0) translate(-50%,-50%)";
  const catTargetX = Math.min(innerWidth - 26, Math.max(6, mouseX - 32));
  const catTargetY = Math.min(innerHeight - 22, mouseY + 24);
  if (catEnabled) {
    catX += (catTargetX - catX) * .035;
    catY += (catTargetY - catY) * .035;
    cat.style.transform = "translate3d(" + catX + "px," + catY + "px,0)";
  }
  if (Math.hypot(mouseX - cursorX, mouseY - cursorY) > .2 ||
      (catEnabled && Math.hypot(catTargetX - catX, catTargetY - catY) > .3)) frame = requestAnimationFrame(animatePointer);
}
function syncPointerOptions() {
  const allowPointer = finePointer.matches && !reducedMotion.matches;
  if (catButton) catButton.hidden = !allowPointer;
  cat.classList.toggle("active", allowPointer && catEnabled);
  if (!allowPointer) {
    pointerSeen = false;
    pointer.classList.remove("active");
  }
}
catButton?.addEventListener("click", () => {
  catEnabled = !catEnabled;
  updatePressed(catButton, catEnabled);
  syncPointerOptions();
  if (!frame) frame = requestAnimationFrame(animatePointer);
});
finePointer.addEventListener("change", syncPointerOptions);
reducedMotion.addEventListener("change", syncPointerOptions);
syncPointerOptions();
document.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
  mouseX = event.clientX;
  mouseY = event.clientY;
  if (!pointerSeen) {
    cursorX = mouseX;
    cursorY = mouseY;
    pointerSeen = true;
  }
  pointer.classList.add("active");
  pointer.classList.toggle("over-target", Boolean(event.target.closest("button, a, summary")));
  if (!frame) frame = requestAnimationFrame(animatePointer);
});
document.documentElement.addEventListener("pointerleave", () => {
  pointerSeen = false;
  pointer.classList.remove("active");
});
