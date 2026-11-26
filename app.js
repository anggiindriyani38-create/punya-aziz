const loginPage = document.getElementById("loginPage");
const dashboardPage = document.getElementById("dashboardPage");
const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");
const noteList = document.getElementById("noteList");
const noteCount = document.getElementById("noteCount");

// Akun demo untuk latihan. Ganti dengan sistem autentikasi server untuk aplikasi sungguhan.
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "123456";

function showDashboard(username) {
  loginPage.classList.add("hidden");
  dashboardPage.classList.remove("hidden");
  document.getElementById("welcomeUser").textContent = username;
  document.getElementById("welcomeName").textContent = username;
  document.getElementById("todayDate").textContent = new Intl.DateTimeFormat("id-ID", {
    day: "numeric", month: "short", year: "numeric"
  }).format(new Date());
  renderNotes();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    sessionStorage.setItem("dashboardUser", username);
    loginError.textContent = "";
    showDashboard(username);
  } else {
    loginError.textContent = "Username atau password salah. Coba admin / 123456.";
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("dashboardUser");
  dashboardPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
  loginForm.reset();
});

function getNotes() {
  return JSON.parse(localStorage.getItem("dashboardNotes") || "[]");
}
function saveNotes(notes) {
  localStorage.setItem("dashboardNotes", JSON.stringify(notes));
}
function renderNotes() {
  const notes = getNotes();
  noteCount.textContent = notes.length;
  noteList.innerHTML = "";
  if (!notes.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = "Belum ada catatan. Tambahkan catatan pertamamu.";
    noteList.appendChild(empty);
    return;
  }
  notes.forEach((note, index) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = note;
    const remove = document.createElement("button");
    remove.className = "delete-note";
    remove.textContent = "Hapus";
    remove.setAttribute("aria-label", "Hapus catatan");
    remove.addEventListener("click", () => {
      const updated = getNotes();
      updated.splice(index, 1);
      saveNotes(updated);
      renderNotes();
    });
    item.append(text, remove);
    noteList.appendChild(item);
  });
}
document.getElementById("noteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("noteInput");
  const value = input.value.trim();
  if (!value) return;
  const notes = getNotes();
  notes.unshift(value);
  saveNotes(notes);
  input.value = "";
  renderNotes();
});

const savedUser = sessionStorage.getItem("dashboardUser");
if (savedUser) showDashboard(savedUser);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker gagal didaftarkan:", error);
    });
  });
}
