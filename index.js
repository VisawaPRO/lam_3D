document.addEventListener("DOMContentLoaded", () => {
  const chars = document.querySelectorAll("#brand .char");
  chars.forEach((char, i) => {
    setTimeout(() => {
      char.classList.add("reveal");
    }, i * 120);
  });

  const enterBtn = document.getElementById("enter-btn");
  enterBtn.addEventListener("click", () => {
    window.location.href = "preview.html";
  });

  document.querySelector(".intro").addEventListener("click", () => {
    window.location.href = "preview.html";
  });
});
