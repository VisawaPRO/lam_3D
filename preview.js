document.addEventListener("DOMContentLoaded", () => {
  
  const chars = document.querySelectorAll("#brand .char");
  chars.forEach((char, i) => {
    setTimeout(() => {
      char.classList.add("reveal");
    }, i * 120);
  });

  const video = document.querySelector(".bg-video");

 
  video.addEventListener("ended", () => {
    window.location.href = "main.html";
  });


  document.body.addEventListener("click", () => {
    window.location.href = "main.html";
  });
});
