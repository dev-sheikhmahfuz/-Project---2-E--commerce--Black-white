(function () {
  const form = document.getElementById("contact-form");
  const topicInput = document.getElementById("id_topic");
  const nameInput = document.getElementById("id_full_name");
  const emailInput = document.getElementById("id_email");
  const messageInput = document.getElementById("id_message");
  const consentInput = document.getElementById("id_consent");
  const charCounter = document.getElementById("char-counter");
  const alertBox = document.getElementById("contact-alert");
  const submitBtn = document.getElementById("contact-submit-btn");

  document.addEventListener("DOMContentLoaded", () => {
    if (!form) return;
    bindContactEvents();
  });

  function showAlert(message, type) {
    alertBox.textContent = message;
    alertBox.className = `contact-alert ${type || "error"}`;
    alertBox.classList.remove("hidden");
  }

  function hideAlert() {
    alertBox.classList.add("hidden");
    alertBox.textContent = "";
  }

  function notify(message) {
    if (typeof window.showToast === "function") {
      window.showToast(message);
    } else {
      showAlert(message, "success");
    }
  }

  function bindContactEvents() {
    document.querySelectorAll(".topic-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".topic-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        topicInput.value = pill.dataset.topic;
      });
    });

    messageInput.addEventListener("input", () => {
      const len = messageInput.value.length;
      charCounter.textContent = `${len} / ${messageInput.maxLength || 600}`;
      messageInput.parentElement.classList.remove("invalid");
      hideAlert();
    });

    [nameInput, emailInput].forEach((input) => {
      input.addEventListener("input", () => {
        input.parentElement.classList.remove("invalid");
        hideAlert();
      });
    });

    form.addEventListener("submit", (e) => {
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();

      nameInput.parentElement.classList.remove("invalid");
      emailInput.parentElement.classList.remove("invalid");
      messageInput.parentElement.classList.remove("invalid");

      if (!nameVal) {
        e.preventDefault();
        nameInput.parentElement.classList.add("invalid");
        showAlert("Please enter your full name.", "error");
        nameInput.focus();
        return;
      }

      if (!emailVal || !emailVal.includes("@")) {
        e.preventDefault();
        emailInput.parentElement.classList.add("invalid");
        showAlert("Please enter a valid email address.", "error");
        emailInput.focus();
        return;
      }

      if (msgVal.length < 10) {
        e.preventDefault();
        messageInput.parentElement.classList.add("invalid");
        showAlert("Please write at least 10 characters in your message.", "error");
        messageInput.focus();
        return;
      }

      if (!consentInput.checked) {
        e.preventDefault();
        showAlert("Please confirm consent so our team can reply.", "error");
        return;
      }

      hideAlert();

      const actionAttr = (form.getAttribute("action") || "").trim();
      if (!actionAttr || actionAttr === "#") {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message";
          form.reset();
          charCounter.textContent = "0 / 600";
          document.querySelectorAll(".topic-pill").forEach((p, i) => {
            p.classList.toggle("active", i === 0);
          });
          topicInput.value = "Order & Dispatch";
          notify("Dispatch received. Our concierge desk will reply shortly.");
        }, 650);
      }
    });
  }
})();