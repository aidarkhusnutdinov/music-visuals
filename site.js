const player = document.querySelector(".player");
const media = player.querySelector(".player-media");
const playerTitle = player.querySelector("#player-title");
const playerSource = player.querySelector(".player-source");

for (const preview of document.querySelectorAll("[data-video]")) {
  preview.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !player.showModal) return;

    event.preventDefault();
    const source = new URL(preview.href);
    const isLocal = preview.dataset.video === "local";
    const isVimeo = preview.dataset.video === "vimeo";
    const video = document.createElement(isLocal ? "video" : "iframe");
    if (isLocal) {
      video.src = preview.href;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
    } else {
      video.src = isVimeo
        ? `https://player.vimeo.com/video${source.pathname}?autoplay=1`
        : `https://www.youtube-nocookie.com/embed/${encodeURIComponent(source.searchParams.get("v"))}?autoplay=1`;
      video.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      video.allowFullscreen = true;
    }
    playerTitle.replaceChildren(...preview.closest("figure").querySelector("figcaption > span").cloneNode(true).childNodes);
    video.title = playerTitle.textContent;
    playerSource.href = preview.href;
    playerSource.textContent = isLocal ? "Open MP4" : isVimeo ? "Open on Vimeo" : "Open on YouTube";
    player.classList.toggle("is-portrait", preview.hasAttribute("data-portrait"));
    media.replaceChildren(video);
    player.showModal();
  });
}

player.addEventListener("close", () => media.replaceChildren());

const copyEmail = document.querySelector(".copy-email");
const emailAddress = document.querySelector(".contact-address a");
const copyStatus = document.querySelector(".copy-email-status");

copyEmail.hidden = false;
copyEmail.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailAddress.textContent.trim());
    copyStatus.textContent = "Email address copied.";
  } catch {
    copyStatus.textContent = "Couldn’t copy the address. You can select and copy it manually.";
  }
});
