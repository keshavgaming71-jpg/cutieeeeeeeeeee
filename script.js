// Page poori load hone ke baad hi JS chale
document.addEventListener("DOMContentLoaded", () => {

  const yesBtn = document.getElementById("yes");
  const noBtn  = document.getElementById("no");
  const area   = document.getElementById("btn-area");

  // Safety check
  if (!yesBtn || !noBtn || !area) {
    console.log("Buttons not found");
    return;
  }

  // YES normal kaam
  yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
  });

  // NO sirf move kare
  noBtn.addEventListener("mouseenter", moveNo);
  noBtn.addEventListener("touchstart", moveNo);

  function moveNo() {
    const maxX = area.clientWidth  - noBtn.offsetWidth;
    const maxY = area.clientHeight - noBtn.offsetHeight;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    noBtn.style.left = x + "px";
    noBtn.style.top  = y + "px";
  }

});