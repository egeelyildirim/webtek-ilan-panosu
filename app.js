const ADRES = "ilanlar.json";

const ALAN_ETIKETLERI = {
  "on-yuz": "Ön yüz",
  "arka-uc": "Arka uç",
  veri: "Veri",
  sistem: "Sistem"
};

const TUR_ETIKETLERI = {
  staj: "Staj",
  is: "İş"
};

const durumEl = document.getElementById("durum");
const ilanlarEl = document.getElementById("ilanlar");

let ilanlar = [];

function durum(tur, mesaj) {
  if (!durumEl) return;
  durumEl.dataset.durum = tur;
  durumEl.textContent = mesaj;
}

function tarihBicimle(isoTarih) {
  const tarih = new Date(`${isoTarih}T00:00:00`);
  if (Number.isNaN(tarih.getTime())) {
    return isoTarih;
  }
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(tarih);
}

function kart(ilan) {
  const oge = document.createElement("li");
  oge.className = "kart";
  oge.dataset.id = String(ilan.id);

  const ust = document.createElement("div");
  ust.className = "kart-ust";

  const turRozet = document.createElement("span");
  turRozet.className = `rozet ${ilan.tur === "staj" ? "rozet-staj" : "rozet-is"}`;
  turRozet.textContent = TUR_ETIKETLERI[ilan.tur] || ilan.tur;

  const alanRozet = document.createElement("span");
  alanRozet.className = "rozet rozet-alan";
  alanRozet.textContent = ALAN_ETIKETLERI[ilan.alan] || ilan.alan;

  ust.append(turRozet, alanRozet);

  const baslik = document.createElement("h3");
  baslik.className = "kart-baslik";
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.className = "kart-firma";
  firma.textContent = ilan.firma;

  const aciklama = document.createElement("p");
  aciklama.className = "kart-aciklama";
  aciklama.textContent = ilan.aciklama;

  const bilgi = document.createElement("div");
  bilgi.className = "kart-bilgi";

  const sehir = document.createElement("span");
  sehir.className = "kart-sehir";
  sehir.textContent = ilan.sehir;

  const sonBasvuru = document.createElement("span");
  sonBasvuru.append("Son: ");
  const zaman = document.createElement("time");
  zaman.dateTime = ilan.sonBasvuru;
  zaman.textContent = tarihBicimle(ilan.sonBasvuru);
  sonBasvuru.append(zaman);

  bilgi.append(sehir, sonBasvuru);
  oge.append(ust, baslik, firma, aciklama, bilgi);
  return oge;
}

function ciz(liste) {
  if (!ilanlarEl) return;
  ilanlarEl.replaceChildren();

  if (!Array.isArray(liste) || liste.length === 0) {
    durum("bos", "Gösterilecek ilan yok.");
    return;
  }

  const parca = document.createDocumentFragment();
  for (const ilan of liste) {
    parca.append(kart(ilan));
  }
  ilanlarEl.append(parca);
  durum("veri", `${liste.length} ilan gösteriliyor.`);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor...");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }
    ilanlar = await yanit.json();
    ciz(ilanlar);
  } catch (hata) {
    durum("hata", `İlanlar yüklenemedi (${hata.message}).`);
  }
}

baslat();
