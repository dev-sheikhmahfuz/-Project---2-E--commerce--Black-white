(function () {
  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("id_email");
  const passwordInput = document.getElementById("id_password");
  const togglePassBtn = document.getElementById("toggle-password-btn");
  const eyeOpen = document.getElementById("eye-open");
  const eyeClosed = document.getElementById("eye-closed");
  const alertBox = document.getElementById("auth-alert");
  const submitBtn = document.getElementById("login-submit-btn");

  document.addEventListener("DOMContentLoaded", () => {
    if (!form) return;
    bindLoginEvents();
  });

  function showAlert(message, type) {
    alertBox.textContent = message;
    alertBox.className = `auth-alert ${type || "error"}`;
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

  function bindLoginEvents() {
    togglePassBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      eyeOpen.classList.toggle("hidden", isPassword);
      eyeClosed.classList.toggle("hidden", !isPassword);
    });

    [emailInput, passwordInput].forEach((input) => {
      input.addEventListener("input", () => {
        input.parentElement.classList.remove("invalid");
        hideAlert();
      });
    });

    document.getElementById("forgot-pass-btn").addEventListener("click", () => {
      const val = emailInput.value.trim();
      if (!val) {
        showAlert("Enter your account email above first to receive a reset link.", "error");
        emailInput.focus();
        return;
      }
      notify(`Recovery link dispatched to ${val}.`);
    });

    document.getElementById("passkey-btn").addEventListener("click", () => {
      notify("Waiting for hardware security key or biometric prompt...");
    });

    document.getElementById("sso-btn").addEventListener("click", () => {
      notify("Redirecting to AETHER ID single sign-on...");
    });

    form.addEventListener("submit", (e) => {
      const emailVal = emailInput.value.trim();
      const passVal = passwordInput.value;

      emailInput.parentElement.classList.remove("invalid");
      passwordInput.parentElement.classList.remove("invalid");

      if (!emailVal || !emailVal.includes("@")) {
        e.preventDefault();
        emailInput.parentElement.classList.add("invalid");
        showAlert("Please enter a valid email address.", "error");
        emailInput.focus();
        return;
      }

      if (passVal.length < 6) {
        e.preventDefault();
        passwordInput.parentElement.classList.add("invalid");
        showAlert("Password must be at least 6 characters long.", "error");
        passwordInput.focus();
        return;
      }

      hideAlert();

      // If no Django backend action URL is wired yet, preview the state cleanly
      const actionAttr = (form.getAttribute("action") || "").trim();
      if (!actionAttr || actionAttr === "#") {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.textContent = "Authenticating...";
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = "Sign In to Archive";
          notify(`Signed in as ${emailVal}.`);
        }, 700);
      }
    });
  }
})();