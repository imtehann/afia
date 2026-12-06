(() => {
  const cfg = window.LOVE || {};
  const form = document.getElementById("form");
  const input = document.getElementById("pw");
  const msg = document.getElementById("msg");
  document.getElementById("hint").textContent = cfg.hint || "";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const guess = input.value.trim().toLowerCase();
    const answer = String(cfg.password || "").trim().toLowerCase();

    if (guess === answer) {
      try { sessionStorage.setItem("unlocked", "1"); } catch (err) { /* private mode */ }
      msg.textContent = "opening…";
      form.classList.add("opening");
      setTimeout(() => { location.href = "letter.html"; }, 1100);
    } else {
      msg.textContent = "not quite, love. try once more.";
      form.classList.remove("shake");
      void form.offsetWidth; // restart the animation
      form.classList.add("shake");
      input.select();
    }
  });

  input.focus({ preventScroll: true });
})();
