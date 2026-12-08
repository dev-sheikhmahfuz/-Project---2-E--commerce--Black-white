document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("otp-form");
  const boxes = Array.from(document.querySelectorAll(".otp-digit-box"));
  const hiddenInput = document.getElementById("otp-hidden-input");
  const errorEl = document.getElementById("otp-error");
  const submitBtn = document.getElementById("otp-submit-btn");
  const btnLabel = document.getElementById("btn-label");
  const cardEl = document.querySelector(".liquid-otp-card");
  const timerEl = document.getElementById("countdown-timer");
  const resendBtn = document.getElementById("resend-otp-btn");
  const resendStatus = document.getElementById("resend-status");

  if (!form || boxes.length === 0 || !hiddenInput) return;

  function syncOtpValue() {
    const code = boxes.map((box) => box.value.trim()).join("");
    hiddenInput.value = code;
    return code;
  }

  function startLoadingAnimation(text = "Verifying...") {
    if (!submitBtn) return;
    submitBtn.disabled = true;
    submitBtn.classList.remove("is-verified");
    submitBtn.classList.add("is-loading");
    if (btnLabel) btnLabel.textContent = text;
  }

  function playVerifiedRedirect(redirectUrl = "/auth/login/") {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.remove("is-loading");
      submitBtn.classList.add("is-verified");
    }
    if (btnLabel) btnLabel.textContent = "Verified · Redirecting...";
    if (cardEl) cardEl.classList.add("is-leaving");

    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 500);
  }

  // অন্য জায়গা থেকে প্রয়োজন হলে সরাসরি কল করার জন্য এক্সপোজ করা হলো
  window.playOtpVerifiedRedirect = playVerifiedRedirect;

  boxes.forEach((box, index) => {
    box.addEventListener("input", () => {
      box.value = box.value.replace(/\D/g, "").slice(0, 1);
      if (errorEl) errorEl.textContent = "";

      if (box.value && index < boxes.length - 1) {
        boxes[index + 1].focus();
      }
      syncOtpValue();
    });

    box.addEventListener("keydown", (e) => {
      if (e.key === "Backspace" && !box.value && index > 0) {
        boxes[index - 1].focus();
      }
      setTimeout(syncOtpValue, 0);
    });

    box.addEventListener("paste", (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData)
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, boxes.length);

      if (!pasted) return;

      pasted.split("").forEach((char, idx) => {
        boxes[idx].value = char;
      });

      const nextIndex = Math.min(pasted.length, boxes.length - 1);
      boxes[nextIndex].focus();
      syncOtpValue();
    });
  });

  form.addEventListener("submit", (e) => {
    const code = syncOtpValue();
    if (code.length < boxes.length) {
      e.preventDefault();
      if (errorEl) {
        errorEl.textContent = "Please enter all 6 digits.";
      }
      boxes[0].focus();
      return;
    }

    startLoadingAnimation("Verifying...");
  });

  // ৬০ সেকেন্ড কাউন্টডাউন টাইমার
  let secondsLeft = 60;
  const interval = setInterval(() => {
    secondsLeft -= 1;
    if (timerEl) {
      const sec = String(Math.max(secondsLeft, 0)).padStart(2, "0");
      timerEl.textContent = `00:${sec}`;
    }
    if (secondsLeft <= 0) {
      clearInterval(interval);
      if (resendBtn) resendBtn.disabled = false;
      if (resendStatus) resendStatus.style.display = "none";
    }
  }, 1000);

  if (resendBtn) {
    resendBtn.addEventListener("click", () => {
      secondsLeft = 60;
      resendBtn.disabled = true;
      if (resendStatus) resendStatus.style.display = "inline";
      if (timerEl) timerEl.textContent = "00:60";
    });
  }

  boxes[0].focus();
});