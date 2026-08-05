const form = document.getElementById("employeeForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const age = document.getElementById("age");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const genderInputs = document.querySelectorAll('input[name="gender"]');
const successMsg = document.getElementById("successMsg");
const termsModal = document.getElementById("termsModal");
const openTerms = document.getElementById("openTerms");
const closeTerms = document.getElementById("closeTerms");
const acceptTerms = document.getElementById("acceptTerms");
const browserInfo = document.getElementById("browserInfo");

const nameRegex = /^[A-Za-z]+(?:\s+[A-Za-z]+)+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function detectBrowser() {
  const ua = navigator.userAgent;

  if (ua.includes("Edg/")) return "Microsoft Edge";
  if (ua.includes("OPR/") || ua.includes("Opera")) return "Opera";
  if (ua.includes("Chrome/") && !ua.includes("Edg/") && !ua.includes("OPR/")) return "Google Chrome";
  if (ua.includes("Firefox/")) return "Mozilla Firefox";
  if (ua.includes("Safari/") && !ua.includes("Chrome/")) return "Safari";

  return "Navegador no identificado";
}

function showBrowserInfo() {
  const browserName = detectBrowser();

  if (browserInfo) {
    browserInfo.textContent = "Navegador en uso: " + browserName;
  }

  alert("Estas usando: " + browserName);
}

function setError(fieldId, message) {
  document.getElementById(fieldId).textContent = message;
}

function clearErrors() {
  const errorIds = [
    "fullNameError",
    "emailError",
    "ageError",
    "passwordError",
    "confirmPasswordError",
    "genderError",
    "termsError"
  ];

  errorIds.forEach((id) => setError(id, ""));
  successMsg.textContent = "";
}

function getSelectedGender() {
  const selected = Array.from(genderInputs).find((radio) => radio.checked);
  return selected ? selected.value : "";
}

function validateForm() {
  clearErrors();
  let isValid = true;

  // 1) Nombre completo
  const trimmedName = fullName.value.trim();
  if (!trimmedName) {
    setError("fullNameError", "El nombre completo es obligatorio.");
    isValid = false;
  } else if (!nameRegex.test(trimmedName)) {
    setError("fullNameError", "Ingrese nombre y apellido, solo letras y espacios.");
    isValid = false;
  }

  // 2) Correo electronico
  const trimmedEmail = email.value.trim();
  if (!trimmedEmail) {
    setError("emailError", "El correo electronico es obligatorio.");
    isValid = false;
  } else if (!email.validity.valid) {
    setError("emailError", "Ingrese un correo electronico valido.");
    isValid = false;
  }

  // 3) Edad
  const ageValue = Number(age.value);
  if (!age.value) {
    setError("ageError", "La edad es obligatoria.");
    isValid = false;
  } else if (ageValue === 0) {
    setError("ageError", "La edad no puede ser 0.");
    isValid = false;
  } else if (!Number.isInteger(ageValue) || ageValue < 18 || ageValue > 65) {
    setError("ageError", "La edad debe ser un numero entre 18 y 65.");
    isValid = false;
  }

  // 4) Contrasena
  if (!password.value) {
    setError("passwordError", "La contrasena es obligatoria.");
    isValid = false;
  } else if (!passwordRegex.test(password.value)) {
    setError(
      "passwordError",
      "Minimo 8 caracteres con mayuscula, minuscula, numero y simbolo."
    );
    isValid = false;
  }

  // 5) Confirmar contrasena
  if (!confirmPassword.value) {
    setError("confirmPasswordError", "Debe confirmar la contrasena.");
    isValid = false;
  } else if (confirmPassword.value !== password.value) {
    setError("confirmPasswordError", "Las contrasenas no coinciden.");
    isValid = false;
  }

  // 6) Genero
  if (!getSelectedGender()) {
    setError("genderError", "Seleccione un genero.");
    isValid = false;
  }

  // 7) Terminos y condiciones
  if (!terms.checked) {
    setError("termsError", "Debe aceptar los terminos y condiciones.");
    isValid = false;
  }

  return isValid;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (validateForm()) {
    successMsg.textContent = "Empleado registrado correctamente.";
    form.reset();
  }
});

function openTermsModal() {
  termsModal.showModal();
}

function closeTermsModal() {
  termsModal.close();
}

openTerms.addEventListener("click", openTermsModal);
closeTerms.addEventListener("click", closeTermsModal);
acceptTerms.addEventListener("click", closeTermsModal);

termsModal.addEventListener("click", (event) => {
  const dialogRect = termsModal.getBoundingClientRect();
  const clickedOutside =
    event.clientX < dialogRect.left ||
    event.clientX > dialogRect.right ||
    event.clientY < dialogRect.top ||
    event.clientY > dialogRect.bottom;

  if (clickedOutside) {
    closeTermsModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && termsModal.open) {
    closeTermsModal();
  }
});

showBrowserInfo();
