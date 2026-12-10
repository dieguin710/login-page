(() => {
  const REMEMBERED_EMAIL_KEY = "auth_remembered_email";
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const MIN_PASSWORD_LENGTH = 6;

  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const rememberCheckbox = document.getElementById("remember-me");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const statusBanner = document.getElementById("form-status");
  const togglePasswordBtn = document.getElementById("toggle-password-btn");
  const forgotPasswordBtn = document.getElementById("forgot-password-btn");
  const submitBtn = document.getElementById("submit-btn");

  /**
   * Exibe ou oculta a mensagem de erro de um campo.
   * @param {HTMLInputElement} input
   * @param {HTMLElement} errorEl
   * @param {string} message
   */
  function setFieldError(input, errorEl, message) {
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.hidden = false;
      return;
    }

    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  /**
   * Atualiza o banner de status do formulário.
   * @param {"success" | "error" | "info" | ""} type
   * @param {string} message
   */
  function setStatusBanner(type, message) {
    statusBanner.className = "status-banner";

    if (!type || !message) {
      statusBanner.textContent = "";
      statusBanner.hidden = true;
      return;
    }

    statusBanner.classList.add(`status-banner--${type}`);
    statusBanner.textContent = message;
    statusBanner.hidden = false;
  }

  function validateEmail() {
    const value = emailInput.value.trim();

    if (!value) {
      setFieldError(emailInput, emailError, "Informe seu e-mail.");
      return false;
    }

    if (!EMAIL_REGEX.test(value)) {
      setFieldError(emailInput, emailError, "Digite um e-mail válido.");
      return false;
    }

    setFieldError(emailInput, emailError, "");
    return true;
  }

  function validatePassword() {
    const value = passwordInput.value;

    if (!value) {
      setFieldError(passwordInput, passwordError, "Informe sua senha.");
      return false;
    }

    if (value.length < MIN_PASSWORD_LENGTH) {
      setFieldError(
        passwordInput,
        passwordError,
        `A senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`
      );
      return false;
    }

    setFieldError(passwordInput, passwordError, "");
    return true;
  }

  function restoreRememberedEmail() {
    try {
      const savedEmail = localStorage.getItem(REMEMBERED_EMAIL_KEY);
      if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
      }
    } catch {
      // Ignora erro caso storage esteja bloqueado no navegador
    }
  }

  function persistRememberedEmail(email) {
    try {
      if (rememberCheckbox.checked) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }
    } catch {
      // Ignora erro caso storage esteja bloqueado no navegador
    }
  }

  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.textContent = isHidden ? "Ocultar" : "Mostrar";
    togglePasswordBtn.setAttribute("aria-pressed", String(isHidden));
    togglePasswordBtn.setAttribute(
      "aria-label",
      isHidden ? "Ocultar senha" : "Mostrar senha"
    );
  });

  forgotPasswordBtn.addEventListener("click", () => {
    const email = emailInput.value.trim();
    if (email && EMAIL_REGEX.test(email)) {
      setStatusBanner(
        "info",
        `Se o e-mail ${email} estiver cadastrado, enviaremos instruções de recuperação.`
      );
      return;
    }

    setStatusBanner(
      "info",
      "Informe um e-mail válido no campo acima para solicitar a recuperação de senha."
    );
    emailInput.focus();
  });

  emailInput.addEventListener("blur", validateEmail);
  emailInput.addEventListener("input", () => {
    if (emailInput.getAttribute("aria-invalid") === "true") {
      validateEmail();
    }
  });

  passwordInput.addEventListener("blur", validatePassword);
  passwordInput.addEventListener("input", () => {
    if (passwordInput.getAttribute("aria-invalid") === "true") {
      validatePassword();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    setStatusBanner("", "");

    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
      setStatusBanner("error", "Revise os campos destacados antes de continuar.");
      if (!isEmailValid) {
        emailInput.focus();
      } else {
        passwordInput.focus();
      }
      return;
    }

    const email = emailInput.value.trim();
    persistRememberedEmail(email);

    submitBtn.disabled = true;
    submitBtn.textContent = "Entrando...";

    // Simulação de autenticação local enquanto não há integração com API
    window.setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Entrar";
      setStatusBanner("success", `Login validado com sucesso para ${email}.`);
    }, 400);
  });

  restoreRememberedEmail();
})();
