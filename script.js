const toTopBtn = document.getElementById("toTop");

toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


document.querySelectorAll(".icon").forEach(icon => {
  icon.addEventListener("click", () => {
    icon.style.color = icon.style.color === "crimson" ? "#0078ff" : "crimson";
  });
});
