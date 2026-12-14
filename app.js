// Keep project content here so additional reels can be added without changing layout.
const projects = [
  {
    id: "magic-puzzle-quest",
    title: "Magic: The Gathering – Puzzle Quest",
    category: "mobile",
    categoryLabel: "Mobile · Live game",
    studio: "Oktagon Games",
    duration: "0:30",
    label: "FEATURED PROJECT",
    summary:
      "Bringing the depth of Magic to puzzle gameplay. Live content, complex card mechanics, and systems built around the rules of the tabletop game.",
    description:
      "At Oktagon Games, I developed live content for Magic: The Gathering – Puzzle Quest, implementing complex card mechanics and adapting physical trading card game rules into puzzle gameplay systems.",
    contributions: [
      "Live content and card mechanics",
      "Tabletop rules adapted to gameplay",
      "Live feature maintenance and gameplay fixes",
    ],
    featured: true,
  },
  {
    id: "overglitched",
    title: "OverGlitched",
    category: "prototype",
    categoryLabel: "Game jam · Survival roguelike",
    studio: "The MFG Gambler’s Jam",
    label: "8-DAY GAME JAM",
    duration: "0:30",
    summary: "A survival roguelike where changing CPU speed and memory becomes part of your strategy.",
    description: "Created by four game engineers for an eight-day game jam, OverGlitched challenges you to survive enemy hordes, collect and upgrade equipment, and push for a high score. Adjust CPU speed to change the pace of the game and memory to alter how many items you can carry.",
    links: [
      { label: "Play in browser on itch.io ↗", url: "https://rafos.itch.io/overglitched" },
      { label: "View public project on GitHub ↗", url: "https://github.com/RafaelDiasMoraes/gamblers-jam-project" },
    ],
  },
  {
    id: "cozy-farm",
    title: "Unannounced Cozy Farm Game",
    category: "mobile",
    categoryLabel: "Mobile · Multiplayer",
    studio: "Unannounced title",
    duration: "0:32",
    label: "UNANNOUNCED",
    summary:
      "A glimpse of a multiplayer farming world, from tending crops to sharing a cozy space.",
    description:
      "Gameplay footage from an unannounced multiplayer cozy farming game. The showcase offers a look at the world and its interactions.",
  },
  {
    id: "battle-game",
    title: "Unannounced Battle Game",
    category: "mobile",
    categoryLabel: "Mobile · Battle",
    studio: "Unannounced title",
    duration: "0:43",
    label: "UNANNOUNCED",
    summary:
      "A look at a battle game built around pinball-like action and combat encounters.",
    description:
      "Gameplay footage from an unannounced battle game. Watch the showcase for a closer look at the combat and pinball-like action.",
  },
  {
    id: "dobra-dobra",
    title: "Dobra Dobra",
    category: "interactive",
    categoryLabel: "Interactive · Quiz",
    studio: "A project for Virtual Sipat",
    duration: "0:31",
    label: "WORK IN PROGRESS",
    summary: "A colorful quiz experience with solo play and team-based rounds.",
    description:
      "A gameplay showcase of Dobra Dobra, including the quiz interface, solo and team play, and results. The supplied footage is marked as work in progress.",
  },
  {
    id: "flipper-game",
    title: "FlipperGame",
    category: "interactive",
    categoryLabel: "Interactive · Safety education",
    studio: "A project for Virtual Sipat",
    duration: "0:34",
    label: "GAMEPLAY SHOWCASE",
    summary:
      "Safety knowledge becomes a game, with quick decisions and playful feedback.",
    description:
      "A gameplay showcase featuring fire-safety questions, extinguisher choices, and interactive feedback.",
  },
  {
    id: "raspadinha",
    title: "Raspadinha Digital",
    category: "interactive",
    categoryLabel: "Interactive · Scratch card",
    studio: "Gameplay showcase",
    duration: "0:31",
    label: "GAMEPLAY SHOWCASE",
    summary:
      "A digital scratch-card experience with campaign rewards and prize reveals.",
    description:
      "A showcase of a digital scratch-card experience, including its reward library and scratch-to-reveal interaction.",
  },
  {
    id: "supercolony",
    title: "Supercolony",
    category: "prototype",
    categoryLabel: "Prototype · Simulation",
    studio: "Development build",
    duration: "0:28",
    label: "WORK IN PROGRESS",
    summary:
      "An ant-colony prototype exploring movement and an evolving underground world.",
    description:
      "A work-in-progress showcase of an ant-colony prototype, with directional movement visualization and an underground environment.",
  },
];

const grid = document.querySelector("#project-grid");
const dialog = document.querySelector("#project-dialog");
const dialogPlayer = document.querySelector("#dialog-player");
let activeVideo = null;
let lastTrigger = null;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const previewToggle = document.querySelector("#preview-toggle");
let previewsPaused = reducedMotion.matches;
const visiblePreviews = new Set();

function syncPreviews() {
  grid.querySelectorAll(".project-preview").forEach((video) => {
    const shouldPlay =
      !previewsPaused &&
      !document.hidden &&
      !dialog.open &&
      !video.closest(".project-card").hidden &&
      visiblePreviews.has(video);
    if (shouldPlay) {
      if (!video.hasAttribute("src")) video.src = video.dataset.src;
      video.muted = true;
      if (video.paused)
        video.play().catch(() => {
          /* Keep the poster if autoplay is blocked. */
        });
    } else video.pause();
  });
  previewToggle.textContent = previewsPaused
    ? "Play previews"
    : "Pause previews";
}

const previewObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) visiblePreviews.add(target);
      else visiblePreviews.delete(target);
    });
    syncPreviews();
  },
  { threshold: 0.1 },
);

for (const project of projects) {
  const card = document.createElement("article");
  card.className = `project-card${project.featured ? " featured" : ""}`;
  card.dataset.category = project.category;
  card.innerHTML = `
    <div class="project-media">
      <button class="project-open" data-project="${project.id}" aria-label="Open ${project.title} details">
        <video class="project-preview" data-src="assets/videos/${project.id}.mp4" poster="assets/posters/${project.id}.jpg" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture disableremoteplayback></video>
        <span class="preview-open-label" aria-hidden="true">View project</span>
      </button>
      <span class="media-label">${project.label}</span>${project.duration ? `<span class="media-duration">${project.duration}</span>` : ""}
    </div>
    <div class="project-info"><div><h3>${project.title}</h3><p>${project.categoryLabel} <span aria-hidden="true">/</span> ${project.studio}</p></div></div>
    <p class="project-summary">${project.summary}</p>`;
  grid.append(card);
  const preview = card.querySelector(".project-preview");
  if (preview) {
    preview.defaultMuted = true;
    preview.muted = true;
    preview.volume = 0.25;
    previewObserver.observe(preview);
  }
}

previewToggle.addEventListener("click", () => {
  previewsPaused = !previewsPaused;
  syncPreviews();
});
reducedMotion.addEventListener("change", () => {
  previewsPaused = reducedMotion.matches;
  syncPreviews();
});
syncPreviews();

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    let count = 0;
    grid.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) count++;
    });
    document.querySelector("#filter-status").textContent =
      `${count} ${count === 1 ? "project" : "projects"} shown`;
    syncPreviews();
  });
});

grid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-project]");
  if (!trigger) return;
  const project = projects.find((item) => item.id === trigger.dataset.project);
  if (!project) return;
  lastTrigger = trigger;
  document.querySelector("#dialog-title").textContent = project.title;
  dialogPlayer.innerHTML = `
    <div class="player-shell">
      <video controls muted playsinline preload="metadata" poster="assets/posters/${project.id}.jpg" aria-label="${project.title} gameplay showcase">
        <source src="assets/videos/${project.id}.mp4" type="video/mp4">
        Your browser does not support this video. <a href="assets/videos/${project.id}.mp4">Open the MP4</a>.
      </video>
      <div class="player-controls"><button class="sound-toggle" aria-pressed="false">Unmute sound</button><label class="volume-label">Volume <input type="range" min="0" max="100" value="25" aria-label="Video volume"><output>25%</output></label><span class="player-help">Sound starts off. You’re in control.</span></div>
    </div>`;
  const details = document.querySelector("#dialog-description");
  details.replaceChildren();
  const detailsLayout = document.createElement("div");
  detailsLayout.className = "dialog-details";
  const description = document.createElement("p");
  description.textContent = project.description;
  detailsLayout.append(description);
  if (project.contributions) {
    const contribution = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = "My contribution";
    const list = document.createElement("ul");
    project.contributions.forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    });
    contribution.append(heading, list);
    detailsLayout.append(contribution);
  } else if (project.context) {
    const context = document.createElement("p");
    context.textContent = project.context;
    detailsLayout.append(context);
  }
  if (project.links) {
    const links = document.createElement("div");
    links.className = "project-links";
    project.links.forEach(({ label, url }) => {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = label;
      link.target = "_blank";
      link.rel = "noopener";
      links.append(link);
    });
    detailsLayout.append(links);
  }
  details.append(detailsLayout);
  activeVideo = dialogPlayer.querySelector("video");
  // Set both the HTML mute default and runtime state before requesting playback.
  activeVideo.defaultMuted = true;
  activeVideo.muted = true;
  activeVideo.volume = 0.25;
  const video = activeVideo;
  const toggle = dialogPlayer.querySelector(".sound-toggle");
  const slider = dialogPlayer.querySelector("input");
  const output = dialogPlayer.querySelector("output");
  const syncSound = () => {
    const audible = !video.muted && video.volume > 0;
    toggle.textContent = audible ? "Mute sound" : "Unmute sound";
    toggle.setAttribute("aria-pressed", String(audible));
    slider.value = Math.round(video.volume * 100);
    output.value = `${slider.value}%`;
  };
  toggle.addEventListener("click", () => {
    if (video.muted || video.volume === 0) {
      if (video.volume === 0) video.volume = 0.25;
      video.muted = false;
    } else video.muted = true;
    syncSound();
  });
  slider.addEventListener("input", () => {
    video.volume = Number(slider.value) / 100;
    syncSound();
  });
  video.addEventListener("volumechange", syncSound);
  video.addEventListener("error", () => {
    const error = document.createElement("p");
    error.className = "video-error";
    error.innerHTML = `Video couldn’t load. <a href="assets/videos/${project.id}.mp4">Open the MP4 directly</a>.`;
    dialogPlayer.append(error);
  });
  dialog.showModal();
  syncPreviews();
  document.body.style.overflow = "hidden";
  document.querySelector("#close-dialog").focus();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    video.play().catch(() => {
      /* Native play controls remain available. */
    });
  }
});

document
  .querySelector("#close-dialog")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  )
    dialog.close();
});
dialog.addEventListener("close", () => {
  if (activeVideo) {
    activeVideo.pause();
    activeVideo.muted = true;
    activeVideo.removeAttribute("src");
    activeVideo.querySelectorAll("source").forEach((source) => source.remove());
    activeVideo.load();
  }
  activeVideo = null;
  dialogPlayer.replaceChildren();
  document.body.style.overflow = "";
  lastTrigger?.focus();
  syncPreviews();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && activeVideo) activeVideo.pause();
  syncPreviews();
});
document.querySelector("#year").textContent = new Date().getFullYear();
