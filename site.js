const tabs = Array.from(document.querySelectorAll(".tab"));
const image = document.querySelector("#dashboard-preview");
const fullImage = document.querySelector("#open-preview");
const caption = document.querySelector("#preview-caption");

for (const tab of tabs) {
  tab.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    for (const item of tabs) item.removeAttribute("aria-current");
    tab.setAttribute("aria-current", "true");
    const name = tab.textContent.trim();
    image.src = tab.href;
    image.alt = `Tangkapan layar halaman ${name} di Power BI`;
    fullImage.href = tab.href;
    caption.textContent = `${name} · Klik gambar untuk membuka ukuran penuh.`;
  });
}
