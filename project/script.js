document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loginForm = document.getElementById("loginForm");
  const passwordInput = document.getElementById("regPassword");
  const passwordHelp = document.getElementById("passwordHelp");

  
  if (passwordInput) {
    passwordInput.addEventListener("input", () => {
      const password = passwordInput.value;
      const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?]).{8,}$/;

      if (regex.test(password)) {
        passwordHelp.textContent = "✅ Strong Password";
        passwordHelp.className = "help-text valid";
      } else {
        passwordHelp.textContent = "❌ Weak Password (must have 8+ chars, 1 uppercase, 1 number, 1 special)";
        passwordHelp.className = "help-text invalid";
      }
    });
  }

  
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("regUsername").value;
      const password = document.getElementById("regPassword").value;
      const email = document.getElementById("regEmail").value;

      const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?]).{8,}$/;
      if (!regex.test(password)) {
        alert("Password is weak! Follow rules.");
        return;
      }

      localStorage.setItem("username", username);
      localStorage.setItem("password", password);
      localStorage.setItem("email", email);

      alert("Registration successful! Please login.");
      window.location.href = "index.html";
    });
  }

  
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUsername").value;
      const password = document.getElementById("loginPassword").value;

      const storedUser = localStorage.getItem("username");
      const storedPass = localStorage.getItem("password");

      if (username === storedUser && password === storedPass) {
        alert("Login successful!");
        window.location.href = "dashboard.html";
      } else {
        alert("Invalid Username or Password");
      }
    });
  }


  if (window.location.pathname.includes("dashboard.html")) {
    document.getElementById("displayUsername").innerText = localStorage.getItem("username");
    document.getElementById("displayEmail").innerText = localStorage.getItem("email");
  }
});


function logout() {
  alert("Logged out!");
  window.location.href = "index.html";
}
