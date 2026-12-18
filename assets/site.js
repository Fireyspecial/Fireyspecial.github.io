// Click-to-load video: nothing from YouTube loads until the viewer presses play.
document.querySelectorAll(".vid[data-yt]").forEach(function (box) {
  box.querySelector("button").addEventListener("click", function () {
    box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + box.dataset.yt +
      '?autoplay=1" title="Project video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
  });
});
