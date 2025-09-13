// Ambil user dari localStorage
function getUsers() {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
}

// Simpan user ke localStorage
function saveUser(user) {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
}

// Cari user berdasarkan username & password
function findUser(username, password) {
  return getUsers().find(
    (user) => user.username === username && user.password === password
  );
}

// Cari user hanya berdasarkan username
function usernameExists(username) {
  return getUsers().some((user) => user.username === username);
}

// Registrasi
const regForm = document.getElementById("registerForm");
if (regForm) {
  regForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    if (usernameExists(username)) {
      alert("Username sudah digunakan.");
    } else {
      saveUser({ username, password });
      alert("Registrasi berhasil! Silakan login.");
      window.location.href = "login.html";
    }
  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const user = findUser(username, password);
    if (user) {
      localStorage.setItem("loggedInUser", username);
      alert("Login berhasil!");
      window.location.href = "index.html";
    } else {
      alert("Username atau password salah.");
    }
  });
}

// Logout (opsional digunakan di halaman index.html)
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}
