/* =========================================================
   AETHER SIGN-UP — CLIENT VALIDATION, STRENGTH & TOGGLES
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('signup-form');
  if (!form) return;

  const firstNameInput = document.getElementById('first_name');
  const lastNameInput = document.getElementById('last_name');
  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const password1Input = document.getElementById('password1');
  const password2Input = document.getElementById('password2');
  const termsInput = document.getElementById('terms');
  const submitBtn = document.getElementById('signup-submit-btn');

  const strengthBarFill = document.getElementById('strength-bar-fill');
  const strengthLabel = document.getElementById('strength-label');

  // Password visibility toggles
  document.querySelectorAll('.toggle-password-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      if (!input) return;

      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(isPassword));
    });
  });

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message || '';
    }
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
    }
  }

  function evaluatePasswordStrength(value) {
    if (!value) {
      return { score: 0, width: '0%', label: 'Enter password', color: '#949AA8' };
    }

    let score = 0;
    if (value.length >= 8) score += 1;
    if (value.length >= 12) score += 1;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
    if (/\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;

    if (score <= 1) {
      return { score, width: '25%', label: 'Weak', color: '#F87171' };
    }
    if (score === 2) {
      return { score, width: '50%', label: 'Fair', color: '#FBBF24' };
    }
    if (score === 3 || score === 4) {
      return { score, width: '75%', label: 'Good', color: '#60A5FA' };
    }
    return { score, width: '100%', label: 'Strong', color: '#34D399' };
  }

  function updateStrengthMeter() {
    if (!password1Input || !strengthBarFill || !strengthLabel) return;
    const { width, label, color } = evaluatePasswordStrength(password1Input.value);
    strengthBarFill.style.width = width;
    strengthBarFill.style.backgroundColor = color;
    strengthLabel.textContent = label;
    strengthLabel.style.color = color;
  }

  function validateFirstName() {
    if (!firstNameInput) return true;
    const val = firstNameInput.value.trim();
    if (!val) {
      setFieldError(firstNameInput, 'error-first_name', 'First name is required.');
      return false;
    }
    setFieldError(firstNameInput, 'error-first_name', '');
    return true;
  }

  function validateLastName() {
    if (!lastNameInput) return true;
    const val = lastNameInput.value.trim();
    if (!val) {
      setFieldError(lastNameInput, 'error-last_name', 'Last name is required.');
      return false;
    }
    setFieldError(lastNameInput, 'error-last_name', '');
    return true;
  }

  function validateUsername() {
    if (!usernameInput) return true;
    const val = usernameInput.value.trim();
    if (!val) {
      setFieldError(usernameInput, 'error-username', 'Username is required.');
      return false;
    }
    if (!/^[a-zA-Z0-9._-]{3,30}$/.test(val)) {
      setFieldError(
        usernameInput,
        'error-username',
        'Use 3–30 letters, numbers, dots, underscores, or hyphens.'
      );
      return false;
    }
    setFieldError(usernameInput, 'error-username', '');
    return true;
  }

  function validateEmail() {
    if (!emailInput) return true;
    const val = emailInput.value.trim();
    if (!val) {
      setFieldError(emailInput, 'error-email', 'Email address is required.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setFieldError(emailInput, 'error-email', 'Enter a valid email address.');
      return false;
    }
    setFieldError(emailInput, 'error-email', '');
    return true;
  }

  function validatePassword1() {
    if (!password1Input) return true;
    const val = password1Input.value;
    if (!val) {
      setFieldError(password1Input, 'error-password1', 'Password is required.');
      return false;
    }
    if (val.length < 8) {
      setFieldError(password1Input, 'error-password1', 'Password must be at least 8 characters.');
      return false;
    }
    setFieldError(password1Input, 'error-password1', '');
    return true;
  }

  function validatePassword2() {
    if (!password2Input || !password1Input) return true;
    const val = password2Input.value;
    if (!val) {
      setFieldError(password2Input, 'error-password2', 'Please confirm your password.');
      return false;
    }
    if (val !== password1Input.value) {
      setFieldError(password2Input, 'error-password2', 'Passwords do not match.');
      return false;
    }
    setFieldError(password2Input, 'error-password2', '');
    return true;
  }

  function validateTerms() {
    if (!termsInput) return true;
    if (!termsInput.checked) {
      setFieldError(null, 'error-terms', 'You must accept the terms to continue.');
      return false;
    }
    setFieldError(null, 'error-terms', '');
    return true;
  }

  // Live validation listeners
  firstNameInput?.addEventListener('blur', validateFirstName);
  firstNameInput?.addEventListener('input', () => {
    if (firstNameInput.classList.contains('is-invalid')) validateFirstName();
  });

  lastNameInput?.addEventListener('blur', validateLastName);
  lastNameInput?.addEventListener('input', () => {
    if (lastNameInput.classList.contains('is-invalid')) validateLastName();
  });

  usernameInput?.addEventListener('blur', validateUsername);
  usernameInput?.addEventListener('input', () => {
    if (usernameInput.classList.contains('is-invalid')) validateUsername();
  });

  emailInput?.addEventListener('blur', validateEmail);
  emailInput?.addEventListener('input', () => {
    if (emailInput.classList.contains('is-invalid')) validateEmail();
  });

  password1Input?.addEventListener('input', () => {
    updateStrengthMeter();
    if (password1Input.classList.contains('is-invalid')) validatePassword1();
    if (password2Input && password2Input.value) validatePassword2();
  });
  password1Input?.addEventListener('blur', validatePassword1);

  password2Input?.addEventListener('input', () => {
    if (password2Input.classList.contains('is-invalid') || password2Input.value) {
      validatePassword2();
    }
  });
  password2Input?.addEventListener('blur', validatePassword2);

  termsInput?.addEventListener('change', validateTerms);

  // Submit handler
  form.addEventListener('submit', (event) => {
    const isValid = [
      validateFirstName(),
      validateLastName(),
      validateUsername(),
      validateEmail(),
      validatePassword1(),
      validatePassword2(),
      validateTerms(),
    ].every(Boolean);

    if (!isValid) {
      event.preventDefault();
      const firstInvalid = form.querySelector('.is-invalid');
      firstInvalid?.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
    }
  });

  updateStrengthMeter();
});