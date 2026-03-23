function enterFullscreenAndStart() {
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  }
  showNext();
}

function showNext() {
  const first = document.getElementById("firstSection");
  const second = document.getElementById("secondSection");

  setTimeout(() => {
    first.classList.add("fadeOut");
    second.classList.remove("hidden");
    const music = document.getElementById("bgMusic");

    if (music) {
        music.volume = 0.4;
      music.currentTime = 0;
      music.play().catch(() => {});
    }
    document.getElementById("bannerImage").classList.add("floatBanner");
    second.style.opacity = "1";

    document.getElementById("birthdayText").classList.add("heroText");

    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#FFB7A5", "#F8C8DC", "#FFD580", "#E6E6FA"],
      });
    }, 500);

    setInterval(createBalloon, 800);
    setTimeout(() => {
      const cakeBtn = document.getElementById("cakeBtn");
      cakeBtn.style.display = "inline-block";
      cakeBtn.classList.add("fadeInButton");
    }, 13000);
  }, 800);
}

function showMemory() {

  const cake =
    document.getElementById("cakeSection");

  const memory =
    document.getElementById("memorySection");

  const finalBtn =
    document.getElementById("finalBtn");

  // Fade cake section
  cake.style.opacity = "0";

  setTimeout(() => {

    cake.style.display = "none";

    memory.classList.remove("hidden");
    memory.style.opacity = "1";
    checkScrollEnd();

    // Animate memory cards

    const cards =
      document.querySelectorAll(".memory-card");

    cards.forEach((card, index) => {

      setTimeout(() => {

        card.classList.add("showMemoryCard");

      }, index * 400);

    });

    // Show final button AFTER cards finish

    setTimeout(() => {

      if (finalBtn) {

        finalBtn.classList.remove("hidden");
        finalBtn.classList.add("fadeInElement");

      }

    }, cards.length * 400 + 800);

  }, 800);

}

function createBalloon() {
  const balloon = document.createElement("img");
  balloon.src = "singleBalloon.png"; // your small balloon file name
  balloon.classList.add("balloon");

  balloon.style.left = Math.random() * 100 + "vw";

  const size = 40 + Math.random() * 80;
  balloon.style.width = size + "px";

  const duration = 6 + Math.random() * 6;
  balloon.style.animationDuration = duration + "s";

  document.getElementById("balloonArea").appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, duration * 1000);
}

function showCakeSection() {
  const second = document.getElementById("secondSection");
  const cake = document.getElementById("cakeSection");

  // Fade out second section
  second.style.opacity = "0";

  setTimeout(() => {
    // Hide second section
    second.style.display = "none";

    // Show cake section
    cake.classList.remove("hidden");
    cake.style.opacity = "1";

    // Attach cake click AFTER section appears
    const fullCake = document.getElementById("cakeFull");

    if (fullCake) {
      fullCake.addEventListener("click", splitCake);
    }
  }, 800);
}

function splitCake() {
  const full = document.getElementById("cakeFull");
  const left = document.getElementById("cakeLeft");
  const right = document.getElementById("cakeRight");

  const instruction = document.getElementById("cakeInstruction");

  const memoryBtn = document.getElementById("memoryBtn");

  // Hide full cake
  full.style.display = "none";

  // Show halves
  left.style.display = "block";
  right.style.display = "block";

  // Animate halves
  left.classList.add("split-left");
  right.classList.add("split-right");

  // After split finishes
  setTimeout(() => {
    // 🎉 Confetti
    confetti({
      particleCount: 180,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#FFB7A5", "#F8C8DC", "#FFD580", "#E6E6FA"],
    });

    // Replace instruction text
    if (instruction) {
      instruction.textContent = "Yayyy! Cake Cut Successfully 🎉";
    }

    // Show memory button
    if (memoryBtn) {
      memoryBtn.classList.remove("hidden");
      memoryBtn.classList.add("fadeInElement");
    }
  }, 900);
}

function checkScrollEnd() {

  const container =
    document.querySelector(".memory-container");

  const finalBtn =
    document.getElementById("finalBtn");

  if (!container || !finalBtn) return;

  container.addEventListener("scroll", () => {

    const scrollPosition =
      container.scrollTop + container.clientHeight;

    const threshold =
      container.scrollHeight - 10;

    if (scrollPosition >= threshold) {

      finalBtn.classList.remove("hidden");
      finalBtn.classList.add("fadeInElement");

    }

  });

}

function showFinalSection() {

  const memory =
    document.getElementById("memorySection");

  const final =
    document.getElementById("finalSection");

  const finalBtn =
    document.getElementById("finalBtn");

  // Remove button immediately
  if (finalBtn) {
    finalBtn.style.display = "none";
  }

  // Fade memory section
  memory.style.opacity = "0";

  setTimeout(() => {

    memory.style.display = "none";

    final.classList.remove("hidden");
    final.style.opacity = "1";

    // Show exit fullscreen message

    setTimeout(() => {

      const exitMsg =
        document.createElement("p");

      exitMsg.textContent =
        "Press ESC to exit fullscreen";

      exitMsg.style.marginTop = "40px";
      exitMsg.style.fontSize = "16px";
      exitMsg.style.opacity = "0.7";

      document
        .getElementById("finalMessage")
        .appendChild(exitMsg);

    }, 2000);

  }, 800);

}