// app.js: ilanları süzgeçler ve Başvuracaklarım listesini yönetir.
import { ilanlariGetir } from "./veri.js";

const ADRES = "ilanlar.json";
const DEPO_ANAHTARI = "basvuracaklarim";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];
let secilenIdler = kayitlariOku();

// Tarayıcı hafızasındaki (localStorage) kayıtlı ilan numaralarını okur.
function kayitlariOku() {
  try {
    const ham = localStorage.getItem(DEPO_ANAHTARI);
    const liste = ham ? JSON.parse(ham) : [];
    return Array.isArray(liste) ? liste.map(Number).filter((n) => !Number.isNaN(n)) : [];
  } catch {
    return [];
  }
}

// Seçilen ilan numaralarını metne çevirip localStorage içine kaydeder.
function kayitlariYaz() {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(secilenIdler));
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const seciliMi = secilenIdler.includes(Number(ilan.id));
  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugme.dataset.id = ilan.id;
  dugme.textContent = seciliMi ? "Listemden çıkar" : "Listeme ekle";
  if (seciliMi) dugme.classList.add("secili");
  dugme.addEventListener("click", () => listeDegistir(Number(dugme.dataset.id)));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// İlanı Başvuracaklarım listesine ekler veya çıkarır.
function listeDegistir(id) {
  if (secilenIdler.includes(id)) {
    secilenIdler = secilenIdler.filter((mevcutId) => mevcutId !== id);
  } else {
    secilenIdler = [...secilenIdler, id];
  }
  kayitlariYaz();
  suz();
  basvuracaklarimiCiz();
}

// Seçilen ilanları #basvuracaklarim bölümüne ve sayaca çizer.
function basvuracaklarimiCiz() {
  const secilenIlanlar = ilanlar.filter((ilan) => secilenIdler.includes(Number(ilan.id)));
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${secilenIlanlar.length}`;
  $("#basvuracaklarim").replaceChildren(...secilenIlanlar.map(kart));
  if (secilenIlanlar.length === 0) {
    $("#liste-durum").textContent = "Henüz listeye ilan eklemediniz.";
  } else {
    $("#liste-durum").textContent = `${secilenIlanlar.length} ilan seçildi`;
  }
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Alan seçimi ve arama kutusuna göre ilanları süzer.
function suz() {
  const secilenAlan = $("#alan").value;
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const suzulen = ilanlar.filter((ilan) => {
    const alanUygun = secilenAlan === "" || ilan.alan === secilenAlan;
    const metinUygun =
      aranan === "" ||
      ilan.pozisyon.toLocaleLowerCase("tr").includes(aranan) ||
      ilan.firma.toLocaleLowerCase("tr").includes(aranan);
    return alanUygun && metinUygun;
  });

  ciz(suzulen);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

async function baslat() {
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    ilanlar = await ilanlariGetir(ADRES);
    suz();
    basvuracaklarimiCiz();
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();