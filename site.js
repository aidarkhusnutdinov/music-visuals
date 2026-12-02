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
