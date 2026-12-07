// Click-to-load player: no YouTube requests until the visitor asks for it.
// Without JS, the "Open in YouTube Music" link next to it still works.
document.querySelectorAll(".player[data-list]").forEach((box) => {
  const button = box.querySelector(".load");
  if (!button) return;
  button.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(box.dataset.list)}`;
    frame.title = "Playlist player";
    frame.allow = "encrypted-media; picture-in-picture";
    frame.allowFullscreen = true;
    box.replaceChildren(frame);
    frame.focus();
  });
});
