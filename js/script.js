document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("name-popup");
  const popupInput = document.getElementById("popup-name");
  const popupSubmit = document.getElementById("popup-submit");

  const usernameSpan = document.getElementById("username");
  const userNameEl = document.getElementById("user-name");
  const logoutBtn = document.getElementById("logout-btn");

  const savedName = localStorage.getItem("username");
  if (savedName) {
    if (usernameSpan) usernameSpan.textContent = savedName;
    if (userNameEl) userNameEl.textContent = savedName;
    popup.style.display = "none";
  } else {
    popup.style.display = "flex";
    setTimeout(() => popupInput.focus(), 0);
  }
  function validateName(name) {
    return /^[A-Za-z]{8,12}$/.test(name);
  }

  function handlePopupSubmit() {
    const name = popupInput.value.trim();
    if (!validateName(name)) {
      alert("Name must be 8–12 alphabetic characters (letters only).");
      popupInput.focus();
      return;
    }

    localStorage.setItem("username", name);
    if (usernameSpan) usernameSpan.textContent = name;
    if (userNameEl) userNameEl.textContent = name;
    popup.style.display = "none";
  }

  popupSubmit.addEventListener("click", handlePopupSubmit);
  popupInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handlePopupSubmit();
  });

  // Tombol logout: hapus nama & reload
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    location.reload();
  });

  // === FORM MESSAGE US ===
  const form = document.getElementById("messageForm");
  const result = document.getElementById("result");
  const resultList = document.getElementById("result-list");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const birthplace = document.getElementById("birthplace").value.trim();
      const birthdate = document.getElementById("birthdate").value;
      const gender = form.gender.value;
      const comment = document.getElementById("comment").value.trim();

      if (!/^[A-Za-z]{8,12}$/.test(name)) {
        alert("Name must be 8–12 alphabetic characters (letters only).");
        return;
      }

      resultList.innerHTML = `
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Birthplace:</strong> ${birthplace}</li>
        <li><strong>Birthdate:</strong> ${birthdate}</li>
        <li><strong>Gender:</strong> ${gender}</li>
        <li><strong>Comment:</strong> ${comment}</li>
      `;
      result.classList.remove("hidden");
    });
  }
});
