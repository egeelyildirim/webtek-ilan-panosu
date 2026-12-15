const form = document.getElementById("basvuru");
const ileti = document.getElementById("basvuru-ileti");

if (form && ileti) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    ileti.textContent = "Başvurunuz alındı.";
    ileti.dataset.durum = "basarili";
    form.reset();
  });
}
