const holded = document.getElementById("holded");
const h = document.getElementById("h");

holded.addEventListener("touchstart", () => {
  holdTimeout = setTimeout(() => {
   window.location.href = "https://fing-six.vercel.app/";
  }, 5000);
});

