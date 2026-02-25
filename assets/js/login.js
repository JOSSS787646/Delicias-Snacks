// ===== LOGIN SIMULADO =====
const USER_EMAIL = "nayely@gmail.com";
const USER_PASS = "787646";
const USER_NAME = "Nayely 💖";

function openLogin() {
  document.getElementById("login-modal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("login-modal").style.display = "none";
}

function login(e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value.trim();
  const error = document.getElementById("login-error");

  if (email === USER_EMAIL && pass === USER_PASS) {
    localStorage.setItem("userLogged", USER_NAME);
    closeLogin();
    showUser();
    showToast(`🎉 Bienvenida ${USER_NAME}`);
  } else {
    error.textContent = "❌ Correo o contraseña incorrectos";
  }
}

function showUser() {
  const user = localStorage.getItem("userLogged");

  if (user) {
    document.querySelector(".login-btn").style.display = "none";
    document.getElementById("user-box").style.display = "flex";
    document.getElementById("user-name").textContent = user;
  }
}

function logout() {
  localStorage.removeItem("userLogged");
  document.querySelector(".login-btn").style.display = "inline-block";
  document.getElementById("user-box").style.display = "none";
}

// AUTO LOGIN SI YA ESTÁ LOGEADO
document.addEventListener("DOMContentLoaded", showUser);