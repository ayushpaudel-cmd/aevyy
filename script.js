function moveRandomEl(elm) {
  elm.style.position = "absolute";
  elm.style.top = Math.floor(Math.random() * 90 + 5) + "%";
  elm.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

document.addEventListener("DOMContentLoaded", function () {
  const moveRandom = document.querySelector("#move-random");
  if (moveRandom) {
    moveRandom.addEventListener("mouseenter", function (e) {
      moveRandomEl(e.target);
    });
  }

  let yesAudio = null;
  let yesAudioLoaded = false;
  const yesAudioSrc = "./audio/maya01.mp3";

  function getYesAudio() {
    if (yesAudio) return yesAudio;

    yesAudio = document.createElement("audio");
    yesAudio.preload = "auto";
    yesAudio.loop = true;
    yesAudio.volume = 0.6;
    yesAudio.playsInline = true;
    document.body.appendChild(yesAudio);

    return yesAudio;
  }

  function loadYesAudio() {
    if (yesAudioLoaded) return;
    const audio = getYesAudio();
    audio.src = yesAudioSrc;
    yesAudioLoaded = true;
  }

  async function startYesAudio() {
    const audio = getYesAudio();
    loadYesAudio();
    try {
      await audio.play();
      return true;
    } catch (err) {
      // Ignore play errors to avoid blocking the page.
      return false;
    }
  }

  let heartsActive = false;
  let heartsTimer = null;

  function startFallingHearts() {
    if (heartsActive) return;
    heartsActive = true;

    const layer = document.createElement("div");
    layer.className = "falling-hearts";
    document.body.appendChild(layer);

    const spawnHeart = function () {
      const heart = document.createElement("div");
      heart.className = "falling-heart";
      heart.textContent = "❤";

      const size = 12 + Math.random() * 18;
      const left = Math.random() * 100;
      const duration = 4 + Math.random() * 3;
      const drift = (Math.random() * 2 - 1) * 40;

      heart.style.left = left + "vw";
      heart.style.fontSize = size + "px";
      heart.style.animationDuration = duration + "s";
      heart.style.setProperty("--drift", drift + "px");

      layer.appendChild(heart);
      heart.addEventListener("animationend", function () {
        heart.remove();
      });

    };

    heartsTimer = setInterval(spawnHeart, 180);
    spawnHeart();
  }

  const isYesPage =
    window.location.pathname.toLowerCase().endsWith("/yes.html") ||
    window.location.pathname.toLowerCase().endsWith("\\yes.html");

  if (isYesPage) {
    const heart = document.getElementById("start-audio");
    if (heart) {
      let started = false;
      const onHeartClick = async function () {
        if (started) return;
        started = true;
        await startYesAudio();
        startFallingHearts();
      };

      heart.addEventListener("click", onHeartClick);
      heart.addEventListener("touchstart", onHeartClick, { passive: true });
    }
  }
});
