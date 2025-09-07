document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".search-box input");

  searchInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      const query = this.value.toLowerCase().trim();

      // daftar kata kunci dan id section
      const sections = {
        "home": "home",
        "about": "about",
        "services": "services",
        "gallery": "testimoni",
        "contact": "footer"
      };

      if (sections[query]) {
        document.getElementById(sections[query]).scrollIntoView({
          behavior: "smooth"
        });
      } else {
        alert("Bagian tidak ditemukan!");
      }

      this.value = ""; // reset input
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const cols = document.querySelectorAll(".footer-col");

  function showOnScroll() {
    cols.forEach(col => {
      const rect = col.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        col.style.opacity = "1";
        col.style.animationPlayState = "running";
      }
    });
  }

  window.addEventListener("scroll", showOnScroll);
  showOnScroll(); // cek langsung kalau sudah di layar
});

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const successMsg = document.getElementById("contact-success");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    contactForm.reset(); // kosongkan form
    successMsg.style.display = "block";
    alert("Pesan sudah terkirim!");
  });
});
// === SIGN UP ===
function handleSignup(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // Simpan ke localStorage
  localStorage.setItem("userName", name);
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  alert("Akun berhasil dibuat!");
  window.location.href = "login.html"; // pindah ke halaman login
}

// === LOGIN ===
function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  // cek apakah email & password cocok
  if (email === storedEmail && password === storedPassword) {
    alert("Login berhasil!");
    window.location.href = "profile.html"; // arahkan ke halaman profile
  } else {
    alert("Email atau password salah!");
  }
}

// === PROFILE ===
function loadProfile() {
  const name = localStorage.getItem("userName");
  const email = localStorage.getItem("userEmail");

  if (name && email) {
    document.getElementById("profileName").innerText = name;
    document.getElementById("profileEmail").innerText = email;
  } else {
    document.body.innerHTML = "<h2>Tidak ada data pengguna. Silakan login dulu.</h2>";
  }
}

// === Pasang Event Listener ===
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  if (signupForm) signupForm.addEventListener("submit", handleSignup);

  const loginForm = document.getElementById("loginForm");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);

  // kalau halaman profile, tampilkan data
  if (document.getElementById("profileName")) {
    loadProfile();
  }
});
