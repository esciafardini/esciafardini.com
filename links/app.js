// Called by renderLinks() in blog.js each time the links page is injected.
function initLinks() {
  const harvester = document.getElementById("harvester");
  const dedBox = document.getElementById("ded-box");
  const hint = document.querySelector("#links-body .hint");
  const soul = '<img src="links/gifs/soul.gif" alt="soul" class="soul-gif">';

  // Match the page to the audio state.
  const update = () => {
    dedBox.innerHTML = harvester.paused ? "" : soul + soul;
    hint.textContent = harvester.paused
      ? 'touch an orb to hearing this "theme song"??'
      : "NOW PLAYING: HARVESTER BY TODD CAGE";
  };

  harvester.onplay = harvester.onpause = update;

  document.querySelectorAll("#links-body .mega-head").forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      if (harvester.paused) harvester.play();
      else harvester.pause();
    });
  });

  update();
}
