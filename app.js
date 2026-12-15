const ADRES = "ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";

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
const alanSecim = document.getElementById("alan");
const aramaGiris = document.getElementById("arama");
const listeSayisiEl = document.getElementById("liste-sayisi");

let ilanlar = [];
let basvuracaklarim = listeyiOku();

function listeyiOku() {
  try {
    const ham = localStorage.getItem(DEPO_ANAHTARI);
    if (!ham) return [];
    const veri = JSON.parse(ham);
    if (!Array.isArray(veri)) return [];
    const temiz = veri
      .map((deger) => Number(deger))
      .filter((sayi) => Number.isFinite(sayi));
    return [...new Set(temiz)];
  } catch {
    return [];
  }
}

function listeyiKaydet(liste) {
  try {
    localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(liste));
  } catch {
    // Depolama kısıtlıysa sessizce yoksay
  }
}

function sayaciGuncelle() {
  if (!listeSayisiEl) return;
  listeSayisiEl.textContent = `Başvuracaklarım: ${basvuracaklarim.length}`;
}

function dugmeDurumuAyarla(dugme, secili) {
  dugme.textContent = secili ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", String(secili));
  dugme.classList.toggle("secili", secili);
}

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

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  const listedeMi = basvuracaklarim.includes(Number(ilan.id));
  dugmeDurumuAyarla(dugme, listedeMi);

  oge.append(ust, baslik, firma, aciklama, bilgi, dugme);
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

function filtrele() {
  const secilenAlan = alanSecim ? alanSecim.value : "";
  const aranan = aramaGiris ? aramaGiris.value.trim().toLocaleLowerCase("tr") : "";

  const suzulmus = ilanlar.filter((ilan) => {
    const alanUygun = !secilenAlan || ilan.alan === secilenAlan;
    if (!alanUygun) return false;
    if (!aranan) return true;

    const pozisyon = ilan.pozisyon.toLocaleLowerCase("tr");
    const firma = ilan.firma.toLocaleLowerCase("tr");
    return pozisyon.includes(aranan) || firma.includes(aranan);
  });

  ciz(suzulmus);
}

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor...");
  try {
    const yanit = await fetch(ADRES);
    if (!yanit.ok) {
      throw new Error(`HTTP ${yanit.status}`);
    }
    ilanlar = await yanit.json();
    filtrele();
  } catch (hata) {
    durum("hata", `İlanlar yüklenemedi (${hata.message}).`);
  }
}

if (alanSecim) {
  alanSecim.addEventListener("change", filtrele);
}
if (aramaGiris) {
  aramaGiris.addEventListener("input", filtrele);
}
if (ilanlarEl) {
  ilanlarEl.addEventListener("click", (event) => {
    const dugme = event.target.closest("button.basvur");
    if (!dugme || !ilanlarEl.contains(dugme)) return;

    const kartEl = dugme.closest(".kart");
    if (!kartEl) return;

    const ilanId = Number(kartEl.dataset.id);
    if (!Number.isFinite(ilanId)) return;

    const listede = basvuracaklarim.includes(ilanId);
    if (listede) {
      basvuracaklarim = basvuracaklarim.filter((id) => id !== ilanId);
    } else {
      basvuracaklarim = [...basvuracaklarim, ilanId];
    }

    listeyiKaydet(basvuracaklarim);
    dugmeDurumuAyarla(dugme, !listede);
    sayaciGuncelle();
  });
}

sayaciGuncelle();
baslat();
