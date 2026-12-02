const player = document.querySelector(".player");
const media = player.querySelector(".player-media");
const playerTitle = player.querySelector("#player-title");
const playerSource = player.querySelector(".player-source");

for (const preview of document.querySelectorAll("[data-video]")) {
  preview.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !player.showModal) return;

    event.preventDefault();
    const source = new URL(preview.href);
    const isVimeo = preview.dataset.video === "vimeo";
    const frame = document.createElement("iframe");
    frame.src = isVimeo
      ? `https://player.vimeo.com/video${source.pathname}?autoplay=1`
      : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(source.searchParams.get("v"))}?autoplay=1`;
    frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    frame.allowFullscreen = true;
    playerTitle.replaceChildren(...preview.closest("figure").querySelector("figcaption > span").cloneNode(true).childNodes);
    frame.title = playerTitle.textContent;
    playerSource.href = preview.href;
    playerSource.textContent = isVimeo ? "Open on Vimeo" : "Open on YouTube";
    player.classList.toggle("is-portrait", preview.hasAttribute("data-portrait"));
    media.replaceChildren(frame);
    player.showModal();
  });
}

player.addEventListener("close", () => media.replaceChildren());

const palettes = [
  { id: "very-peri", name: "Very Peri" },
  { id: "original", name: "Original" },
  { id: "mauve", name: "Mauve" },
  { id: "petrol-coral", name: "Petrol & Coral" },
  { id: "blue-hour", name: "Blue Hour" },
  { id: "oxblood-lime", name: "Oxblood & Lime" },
];
const paletteButton = document.querySelector(".palette-switch");
const paletteName = paletteButton.querySelector("span");
const themeColor = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;
const paletteStorageKey = "music-visuals-palette";
let selectedPalette = 0;

try {
  const savedPalette = localStorage.getItem(paletteStorageKey);
  selectedPalette = Math.max(0, palettes.findIndex(({ id }) => id === savedPalette));
} catch {
  // Palette switching still works when storage is disabled.
}

function applyPalette() {
  const { id, name } = palettes[selectedPalette];
  root.dataset.palette = id;
  paletteName.textContent = name;
  themeColor.content = getComputedStyle(root).getPropertyValue("--paper").trim();
}

function nextPalette() {
  selectedPalette = (selectedPalette + 1) % palettes.length;
  applyPalette();
  try {
    localStorage.setItem(paletteStorageKey, palettes[selectedPalette].id);
  } catch {
    // The current page still uses the selected palette.
  }
}

applyPalette();
paletteButton.hidden = false;
paletteButton.addEventListener("click", nextPalette);
window.addEventListener("keydown", (event) => {
  if (event.code === "KeyP" && event.altKey && event.shiftKey && !event.ctrlKey && !event.metaKey && !event.repeat) {
    event.preventDefault();
    nextPalette();
  }
});
