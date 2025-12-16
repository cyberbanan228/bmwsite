document.addEventListener("click", e => {
  if (!e.target.classList.contains("gallery-img")) return;
  const overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.innerHTML = `<img src="${e.target.src}">`;
  overlay.onclick = () => overlay.remove();
  document.body.appendChild(overlay);
});

