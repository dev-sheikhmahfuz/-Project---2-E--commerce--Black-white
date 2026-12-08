(function () {
  function init() {
    // 1. Redirect "Create a Account" button to Sign Up page
    const createAccountBtn = document.getElementById("create_account");

    if (createAccountBtn) {
      createAccountBtn.addEventListener("click", (event) => {
        // Allow Ctrl+Click or Cmd+Click to open in a new tab
        if (event.ctrlKey || event.metaKey) return;

        const targetUrl = createAccountBtn.getAttribute("href");
        if (targetUrl && targetUrl !== "#") {
        event.preventDefault();
          event.stopPropagation();
          window.location.href = createAccountBtn.href;
         }
        });
      }


    // 2. Login form logic
    const form = document.getElementById("login-form");
    if (!form) return;

    const emailInput = document.getElementById("id_email");
    const passwordInput = document.getElementById("id_password");
    const togglePassBtn = document.getElementById("toggle-password-btn");
    const eyeOpen = document.getElementById("eye-open");
    const eyeClosed = document.getElementById("eye-closed");
    const alertBox = document.getElementById("auth-alert");
    const submitBtn = document.getElementById("login-submit-btn");

    function showAlert(message, type) {
      if (!alertBox) return;
      alertBox.textContent = message;
      alertBox.className = `auth-alert ${type || "error"}`;
      alertBox.classList.remove("hidden");
    }

    function hideAlert() {
      if (!alertBox) return;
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

    if (togglePassBtn && passwordInput) {
      togglePassBtn.addEventListener("click", () => {
        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";
        if (eyeOpen) eyeOpen.classList.toggle("hidden", isPassword);
        if (eyeClosed) eyeClosed.classList.toggle("hidden", !isPassword);
      });
    }

    [emailInput, passwordInput].forEach((input) => {
      if (!input) return;
      input.addEventListener("input", () => {
        input.parentElement.classList.remove("invalid");
        hideAlert();
      });
    });

    const forgotBtn = document.getElementById("forgot-pass-btn");
    if (forgotBtn && emailInput) {
      forgotBtn.addEventListener("click", () => {
        const val = emailInput.value.trim();
        if (!val) {
          showAlert("Enter your account email above first to receive a reset link.", "error");
          emailInput.focus();
          return;
        }
        notify(`Recovery link dispatched to ${val}.`);
      });
    }

    const passkeyBtn = document.getElementById("passkey-btn");
    if (passkeyBtn) {
      passkeyBtn.addEventListener("click", () => {
        notify("Waiting for hardware security key or biometric prompt...");
      });
    }

    const ssoBtn = document.getElementById("sso-btn");
    if (ssoBtn) {
      ssoBtn.addEventListener("click", () => {
        notify("Redirecting to AETHER ID single sign-on...");
      });
    }

    form.addEventListener("submit", (e) => {
      const emailVal = emailInput ? emailInput.value.trim() : "";
      const passVal = passwordInput ? passwordInput.value : "";

      if (emailInput) emailInput.parentElement.classList.remove("invalid");
      if (passwordInput) passwordInput.parentElement.classList.remove("invalid");

      if (!emailVal || !emailVal.includes("@")) {
        e.preventDefault();
        if (emailInput) {
          emailInput.parentElement.classList.add("invalid");
          emailInput.focus();
        }
        showAlert("Please enter a valid email address.", "error");
        return;
      }

      if (passVal.length < 6) {
        e.preventDefault();
        if (passwordInput) {
          passwordInput.parentElement.classList.add("invalid");
          passwordInput.focus();
        }
        showAlert("Password must be at least 6 characters long.", "error");
        return;
      }

      hideAlert();

      const actionAttr = (form.getAttribute("action") || "").trim();
      if (!actionAttr || actionAttr === "#") {
        e.preventDefault();
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Authenticating...";
        }
        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = "Sign In to Archive";
          }
          notify(`Signed in as ${emailVal}.`);
        }, 700);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
