document.querySelectorAll(".custom-video-container").forEach((container) => {
  const video = container.querySelector("figure video");
  const button = container.querySelector(".play-btn");

  if (video && button) {
    // botão play
    button.addEventListener("click", () => {
      if (video.paused) {
        video.play();
        button.style.display = "none";
      }
    });

    // toggle ao clicar no vídeo
    video.addEventListener("click", () => {
      if (video.paused) {
        video.play();
        button.style.display = "none";
      } else {
        video.pause();
        button.style.display = "block";
      }
    });

    // ao terminar, mostra botão
    video.addEventListener("ended", () => {
      button.style.display = "block";
    });
  }
});