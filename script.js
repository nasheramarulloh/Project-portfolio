// Toggle password (untuk semua eye icons)
function togglePassword(inputId, icon) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  } else {
    input.type = "password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}

// Redirect setelah Register dengan validasi password
function redirectAfterRegister(event) {
  event.preventDefault();

  const password = document.getElementById("loginPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const errorMessage = document.getElementById("passwordError");

  if (password !== confirmPassword) {
    errorMessage.textContent = "Password tidak sama!";
    errorMessage.style.display = "block";
    return;
  } else {
    errorMessage.style.display = "none";
  }

  // Jika sama, lanjut ke halaman login
  alert("Registrasi berhasil! Mengarahkan ke halaman login...");
  window.location.href = "login.html";
}

// Redirect setelah Reset Password
function redirectAfterReset(event) {
  event.preventDefault(); // mencegah reload halaman
  alert("Password berhasil direset! Mengarahkan ke halaman login...");
  window.location.href = "login.html";
}

function redirectAfterIndex(event) {
  event.preventDefault(); // mencegah reload halaman
  alert("Mengarah ke halaman login...");
  window.location.href = "login.html";
}
