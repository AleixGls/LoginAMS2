// Diccionari global d’usuaris (nom -> contrasenya)
let usuaris = {
  "admin": "1234"   // usuari inicial
};

window.onload = function() {
  const missatge = document.getElementById("missatge");
  const loginSection = document.getElementById("loginSection");
  const registerSection = document.getElementById("registerSection");
  const toggleBtn = document.getElementById("toggleBtn");

  // --- Alternar entre Login i Registre ---
  toggleBtn.addEventListener("click", () => {
    if (loginSection.style.display === "none") {
      loginSection.style.display = "block";
      registerSection.style.display = "none";
      toggleBtn.textContent = "Canvia a Registre";
      missatge.textContent = "";
    } else {
      loginSection.style.display = "none";
      registerSection.style.display = "block";
      toggleBtn.textContent = "Canvia a Login";
      missatge.textContent = "";
    }
  });

  // --- LOGIN ---
  document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("loginUser").value;
    const pass = document.getElementById("loginPass").value;

    if (usuaris[user] && usuaris[user] === pass) {
      missatge.style.color = "green";
      missatge.textContent = `Benvingut/da, ${user}!`;
    } else {
      missatge.style.color = "red";
      missatge.textContent = "Usuari o contrasenya incorrectes.";
    }
  });

  // --- REGISTRE ---
  document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("regEmail").value;
    const user = document.getElementById("regUser").value;
    const pass1 = document.getElementById("regPass").value;
    const pass2 = document.getElementById("regPass2").value;

    if (usuaris[user]) {
      missatge.style.color = "red";
      missatge.textContent = "Aquest usuari ja existeix.";
    } else if (pass1 !== pass2) {
      missatge.style.color = "red";
      missatge.textContent = "Les contrasenyes no coincideixen.";
    } else {
      usuaris[user] = pass1;  // Guardem al diccionari
      missatge.style.color = "green";
      missatge.textContent = `Usuari ${user} registrat correctament!`;

      // Tornar al login automàticament
      registerSection.style.display = "none";
      loginSection.style.display = "block";
      toggleBtn.textContent = "Canvia a Registre";
    }

    console.log(usuaris);
  });
};
