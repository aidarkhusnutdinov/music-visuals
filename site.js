const player = document.querySelector(".player");
const media = player.querySelector(".player-media");
const preview = document.querySelector("[data-video]");

preview.addEventListener("click", (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !player.showModal) return;

  event.preventDefault();
  const videoId = new URL(preview.href).searchParams.get("v");
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;
  frame.title = document.querySelector("#player-title").textContent;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  media.replaceChildren(frame);
  player.showModal();
});

player.addEventListener("close", () => media.replaceChildren());
