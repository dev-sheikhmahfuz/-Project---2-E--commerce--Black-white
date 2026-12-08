document.addEventListener("DOMContentLoaded", () => {
  const successWrap = document.getElementById("successWrap");
  const successCard = document.getElementById("successCard");
  const timerEl = document.getElementById("redirectTimer");
  const pointerLight = document.getElementById("pointerLight");
  const targetUrl = typeof LOGIN_URL !== "undefined" ? LOGIN_URL : "/auth/login/";

  // মাউস মুভমেন্টে সফট গ্লো লাইট
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !pointerLight) return;
    pointerLight.style.opacity = "1";
    pointerLight.style.left = `${e.clientX}px`;
    pointerLight.style.top = `${e.clientY}px`;
  });

  document.addEventListener("pointerleave", () => {
    if (pointerLight) pointerLight.style.opacity = "0";
  });

  // কনফেটি স্প্ল্যাশ জেনারেটর
  function spawnSplash() {
    if (!successWrap) return;
    const colors = ["#10b981", "#34d399", "#6ee7b7", "#ffffff", "#a78bfa", "#22d3ee"];
    const count = 24;
    const baseDist = 85;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const dist = baseDist + Math.random() * 65;
      const cx = Math.cos(angle) * dist;
      const cy = Math.sin(angle) * dist;

      const dot = document.createElement("div");
      dot.className = "confetti";
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--cx", `${cx}px`);
      dot.style.setProperty("--cy", `${cy}px`);
      dot.style.animationDelay = `${0.1 + Math.random() * 0.15}s`;
      dot.style.boxShadow = `0 0 10px ${colors[i % colors.length]}`;

      const size = 6 + Math.random() * 8;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.borderRadius = i % 3 === 0 ? "2px" : "50%";

      successWrap.appendChild(dot);
    }
  }

  spawnSplash();

  // ৪ সেকেন্ড পর স্মুথ ফেড-আউট হয়ে Login পেজে রিডাইরেক্ট
  let secondsLeft = 4;
  const countdown = setInterval(() => {
    secondsLeft -= 1;
    if (timerEl && secondsLeft >= 0) {
      timerEl.textContent = secondsLeft;
    }

    if (secondsLeft <= 0) {
      clearInterval(countdown);
      if (successCard) successCard.classList.add("is-leaving");
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 350);
    }
  }, 1000);
});