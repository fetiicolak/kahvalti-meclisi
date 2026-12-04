const venues = [
  {
    id: "zula",
    name: "ZULA CAFE",
    emoji: "🥞",
    district: "BAHÇELİEVLER · ÇANKAYA",
    area: "Yukarı Bahçelievler",
    address: "Taşkent Cd. No:107 F-G, Çankaya / Ankara",
    tagline: "Ağaç gölgesi, uzun sohbet ve serpme kahvaltı. Grubun ‘bir çay daha’ lobisi burada güçlü.",
    rating: 4.8,
    reviews: 745,
    price: "≈ 800 ₺ / kişi",
    priceNote: "İki kişilik serpme için 1.600 ₺ bildiren yakın tarihli müşteri yorumu. Gitmeden teyit önerilir.",
    priceShort: "≈ 800 ₺",
    priceType: "Müşteri yorumu",
    transitTitle: "Beşevler + kısa yürüyüş",
    transit: "ANKARAY Beşevler durağından Taşkent Caddesi yönüne yaklaşık 10–15 dk yürüyüş. Alternatif: Kızılay’dan Bahçelievler yönü EGO hatları.",
    rail: true,
    view: false,
    vibeTitle: "Sohbet uzatmalık",
    vibe: "Kahvaltı sonrası Türk kahvesi ikramından ve ilgili servisten söz eden yorumlar var.",
    verdict: "Puan + merkezî konum ittifakının güçlü adayı",
    oneLiner: "‘Ben hem kahvaltı hem Anıtkabir yürüyüşü yaparım’ diyenlerin diplomatik seçimi.",
    source: "https://www.sehirpusulasi.com/mekan/zula-cafe/",
    map: "https://www.google.com/maps/search/?api=1&query=ZULA+CAFE+Ta%C5%9Fkent+Caddesi+107+Ankara",
  },
  {
    id: "agah",
    name: "Agah Cafe & Gözleme",
    emoji: "🫓",
    district: "BAHÇELİEVLER · ÇANKAYA",
    area: "Bahçelievler",
    address: "Taşkent Cd. No:39, Çankaya / Ankara",
    tagline: "El açması gözleme, yöresel ürünler ve ‘sabah 06.00’da bile hazırım’ enerjisi.",
    rating: 4.9,
    reviews: 316,
    price: "200–600 ₺ / kişi",
    priceNote: "Bu serpme fiyatı değil; güncel yorumlarda görülen genel kahvaltı/gözleme hesap aralığı.",
    priceShort: "200–600 ₺",
    priceType: "Genel hesap",
    transitTitle: "Beşevler’e 5–7 dk",
    transit: "ANKARAY Beşevler durağına yaklaşık 490 m. Taşkent Caddesi üzerinde yürüyerek ulaşım en basit seçenek.",
    rail: true,
    view: false,
    vibeTitle: "Esnaf lokantası sıcaklığı",
    vibe: "Porsiyon, gözleme hamuru ve samimi hizmet övülüyor; otoparkın zor olabildiği yorumları var.",
    verdict: "Listenin puan şampiyonu; serpme değil gözleme cephesi",
    oneLiner: "Serpme kahvaltı protokolünü bırakıp gözlemeye iltica edebilirim diyenlere.",
    source: "https://restaurantguru.com/Agah-Cafe-and-Unlu-Mamuller-Yoresel-Urunler-Ankara",
    map: "https://www.google.com/maps/search/?api=1&query=Agah+Cafe+G%C3%B6zleme+Ta%C5%9Fkent+Cd+39+Ankara",
  },
  {
    id: "sarvizan",
    name: "Sarvizan",
    emoji: "🫕",
    district: "BARBAROS · ÇANKAYA",
    area: "Tahran Caddesi",
    address: "Barbaros, Tahran Cd. No:21/B, Çankaya / Ankara",
    tagline: "Karadeniz kahvaltısı, kuymak/muhlama ve reçel diplomasisi. Rize heyeti masaya indi.",
    rating: 4.6,
    reviews: 438,
    price: "800–1.000 ₺ / kişi",
    priceNote: "2026 tarihli Google müşteri yorumlarında belirtilen kahvaltı hesap aralığı.",
    priceShort: "800–1.000 ₺",
    priceType: "Güncel yorum",
    transitTitle: "Kızılay + Tunalı bağlantısı",
    transit: "Kızılay’dan Tunalı Hilmi / Kuğulu Park yönü EGO otobüsleriyle; Kuğulu Park çevresinden Tahran Caddesi’ne 10–15 dk yürüyüş.",
    rail: false,
    view: false,
    vibeTitle: "Karadeniz kontenjanı",
    vibe: "Ev yapımı reçeller, kuymak ve sıcak işletmecilik öne çıkıyor. Salı günleri kapalı görünüyor.",
    verdict: "Muhlama sevenlerin doğal koalisyon lideri",
    oneLiner: "Peyniri uzadıkça arkadaşlık bağları güçlenir diyen bilim insanlarına.",
    source: "https://restaurantguru.com/Sarvizan-Ankara",
    map: "https://www.google.com/maps/search/?api=1&query=Sarvizan+Tahran+Caddesi+21+B+Ankara",
  },
  {
    id: "leni",
    name: "Leni Artisan Cafe",
    emoji: "🥐",
    district: "ÇANKAYA MAHALLESİ · ÇANKAYA",
    area: "Üsküp Caddesi",
    address: "Çankaya Mah., Üsküp Cd. 37/A, Çankaya / Ankara",
    tagline: "Artizan dokunuşlar, küçük bahçe ve hafta sonu serpmesi. Fotoğraf çekmeden çatal atmak zor.",
    rating: 4.7,
    reviews: 402,
    price: "800–1.000 ₺ / kişi",
    priceNote: "Restaurant Guru güncel genel kişi başı fiyat bandı; serpme yalnız hafta sonu verilebiliyor.",
    priceShort: "800–1.000 ₺",
    priceType: "Genel fiyat bandı",
    transitTitle: "Kızılay + Çankaya otobüsü",
    transit: "Kızılay’dan Çankaya / Atakule yönü EGO hatlarıyla; Üsküp Caddesi çevresindeki duraklardan kısa yürüyüş.",
    rail: false,
    view: true,
    vibeTitle: "Butik ve fotojenik",
    vibe: "Masa sayısı sınırlı. Hafta sonu serpme için rezervasyon öneriliyor; evcil hayvan dostu yorumları var.",
    verdict: "Sunum ve ambiyans bakanlığının favorisi",
    oneLiner: "Kahvaltı tabağı önce kameraya, sonra mideye gider diyen estetik kuruluna.",
    source: "https://tr.restaurantguru.com/Leni-Artisan-Cafe-Ankara",
    map: "https://www.google.com/maps/search/?api=1&query=Leni+Artisan+Cafe+%C3%9Csk%C3%BCp+Cad+37+A+Ankara",
  },
  {
    id: "florya",
    name: "Florya Lounge",
    emoji: "🛋️",
    district: "BEŞTEPE · YENİMAHALLE",
    area: "Moment Beştepe",
    address: "Moment, Cumhurbaşkanlığı Blv. No:65/263, Yenimahalle / Ankara",
    tagline: "Geniş, sakin, lounge rahatlığında bir sofra. Kahvaltıdan sonra koltukla duygusal bağ kurulabilir.",
    rating: 4.5,
    reviews: 146,
    price: "400–1.200 ₺ / kişi",
    priceNote: "Güncel genel fiyat bandı; serpme fiyatı açık menüde doğrulanamadı. Telefonla teyit edilmeli.",
    priceShort: "400–1.200 ₺",
    priceType: "Genel fiyat bandı",
    transitTitle: "Söğütözü + kısa bağlantı",
    transit: "M2 Söğütözü durağından Beştepe / Cumhurbaşkanlığı Bulvarı yönü otobüs veya taksi bağlantısı; son bölüm yürünebilir.",
    rail: true,
    view: true,
    vibeTitle: "Kalabalık grup dostu",
    vibe: "Sakinlik, geniş oturma ve ilgili servis öne çıkıyor. Kahvaltı yorumları olumlu; veri sayısı rakiplerden az.",
    verdict: "Mekân ferahlığı yüksek, fiyat verisi sisli",
    oneLiner: "‘Altı kişi geldik, sandalyeler birbirine değmesin’ diyen genişlik koalisyonuna.",
    source: "https://restaurantguru.com/amp/Florya-Lounge-Ankara",
    map: "https://www.google.com/maps/search/?api=1&query=Florya+Lounge+Moment+Be%C5%9Ftepe+Ankara",
  },
  {
    id: "museum",
    name: "Museum Cafe Bistro",
    emoji: "🏰",
    district: "ANKARA KALESİ · ALTINDAĞ",
    area: "İç Hisar",
    address: "Kale, İç Hisar Sk. No:1, Altındağ / Ankara",
    tagline: "Kale manzarası ve serpme kahvaltı. ‘Kahvaltıdan sonra kültür’ planı burada gerçekten uygulanabilir.",
    rating: 4.0,
    reviews: 1219,
    price: "790 ₺ / kişi",
    priceNote: "İşletme tarafından yüklenen menüde serpme kahvaltı; sınırsız çay ve sıcaklar dahil.",
    priceShort: "790 ₺",
    priceType: "İşletme menüsü",
    transitTitle: "Ulus + Kale çıkışı",
    transit: "M1/M2 Ulus Metro’dan Ankara Kalesi yönü belediye otobüsü veya yaklaşık 20–25 dk yokuşlu yürüyüş. Son bölüm taşlı ve eğimli.",
    rail: true,
    view: true,
    vibeTitle: "Manzara + tarih",
    vibe: "Kale manzarası güçlü; yorum puanı listedeki en düşük. Açık alan var, tekerlekli sandalye erişimi sınırlı görünüyor.",
    verdict: "Puan düşük, manzara dramatik: tam bir sürpriz aday",
    oneLiner: "Çayın yanında Ankara manzarası da demlensin diyen tarih komisyonuna.",
    source: "https://tr.restaurantguru.com/Museum-Cafe-Bistro-Turkey/menu",
    map: "https://www.google.com/maps/search/?api=1&query=Museum+Cafe+Bistro+%C4%B0%C3%A7+Hisar+Sokak+1+Ankara",
  },
  {
    id: "filotto",
    name: "FİLOTTO",
    emoji: "🍳",
    district: "KIZILIRMAK · ÇANKAYA",
    area: "Muhsin Yazıcıoğlu Caddesi",
    address: "Kızılırmak, Muhsin Yazıcıoğlu Cd. No:25/A, Çankaya / Ankara",
    tagline: "Şık teras, oyun alanı ve güçlü serpme kadrosu. Kahvaltı masası küçük bir aile zirvesine dönüşebilir.",
    rating: 4.4,
    reviews: 6485,
    price: "950–1.100 ₺ / kişi",
    priceNote: "2026 menüsünde Filotto Kahvaltısı hafta içi 950 ₺, hafta sonu ve resmî tatillerde 1.100 ₺; kişi başı servis ediliyor.",
    priceShort: "950–1.100 ₺",
    priceType: "2026 menüsü",
    transitTitle: "Söğütözü + otobüs/yürüyüş",
    transit: "M2 Söğütözü durağından Çukurambar–Muhsin Yazıcıoğlu Caddesi yönü EGO bağlantısı kullanılabilir; uygun hatta göre son bölüm yaklaşık 8–15 dk yürüyüş.",
    rail: true,
    view: false,
    vibeTitle: "Aile ve kalabalık masa",
    vibe: "Çocuk oyun alanı, geniş oturma ve kahvaltı çeşitliliği övülüyor; hafta sonu fiyatı ve vale konusunda eleştiriler var.",
    verdict: "Konfor yüksek, hafta sonu bütçe komisyonu tetikte",
    oneLiner: "Çocuklar oynasın, büyükler üçüncü çayı söylesin diyen aile konseyi için.",
    source: "https://nelerimeshur.com/ankara/populer-restoranlar/filotto/menu/kahvalti",
    map: "https://www.google.com/maps/search/?api=1&query=F%C4%B0LOTTO+Muhsin+Yaz%C4%B1c%C4%B1o%C4%9Flu+Cd+25+A+Ankara",
  },
  {
    id: "bahane",
    name: "BAHANE BİSTRO LOUNGE",
    emoji: "🫖",
    district: "HAMAMÖNÜ · ALTINDAĞ",
    area: "Hamamönü",
    address: "Hacettepe, Hamamönü Sk. No:1, Altındağ / Ankara",
    tagline: "Tarihî sokak, parka bakan teras ve dolu dolu serpme. Kahvaltı sonrası Hamamönü turu pakete dahilmiş gibi.",
    rating: 4.4,
    reviews: 5034,
    price: "≈ 600 ₺ / kişi",
    priceNote: "2026 tarihli yakın dönem müşteri yorumunda dört kişilik serpme için kişi başı 600 ₺ bildirilmiş; güncel fiyatı işletmeden teyit etmek en güvenlisi.",
    priceShort: "≈ 600 ₺",
    priceType: "Güncel yorum",
    transitTitle: "Kurtuluş ANKARAY + yürüyüş",
    transit: "ANKARAY Kurtuluş durağından Hamamönü yönüne yaklaşık 12–18 dk yürüyüş. Alternatif olarak Sıhhiye/Ulus’tan Hamamönü yönü EGO hatları kullanılabilir.",
    rail: true,
    view: true,
    vibeTitle: "Tarihî doku + teras",
    vibe: "Parka bakan teras, erken açılış ve geniş serpme öne çıkıyor; kalabalık saatlerde servis temposu değişebilir.",
    verdict: "Yorum ordusu güçlü, Hamamönü atmosferi ayrı madde",
    oneLiner: "Kahvaltıdan sonra ‘biraz yürüyelim’ önerisini gerçekten uygulayan kültür heyetine.",
    source: "https://tr.restaurantguru.com/Kahve-Bahane-Ankara",
    map: "https://www.google.com/maps/search/?api=1&query=BAHANE+B%C4%B0STRO+LOUNGE+Hamam%C3%B6n%C3%BC+Ankara",
  }
];

const GOOGLE_FORM = {
  viewUrl: "https://docs.google.com/forms/d/e/1FAIpQLSekh1D2oBa4PhCTVOcz4IfFov-sMLtyV_e8rG2rkoGOmIPGvQ/viewform",
  choicesEntry: "entry.493081753"
};

const state = { screen: "home", venueIndex: 0, selected: new Set(JSON.parse(localStorage.getItem("kahvaltiVotes") || "[]")), sound: true, filter: "all" };
const app = document.querySelector("#app");
const toast = document.querySelector("#toast");

function saveVotes() {
  localStorage.setItem("kahvaltiVotes", JSON.stringify([...state.selected]));
  const count = state.selected.size;
  document.querySelector("#voteCount").textContent = `${count} aday seçildi`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function tinyBeep() {
  if (!state.sound) return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(440, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + .09);
  gain.gain.setValueAtTime(.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .12);
  osc.connect(gain).connect(ctx.destination);
  osc.start(); osc.stop(ctx.currentTime + .12);
}

function go(screen, index = 0) {
  state.screen = screen;
  state.venueIndex = index;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(() => app.focus({ preventScroll: true }), 50);
}

function toggleVenue(id) {
  if (state.selected.has(id)) state.selected.delete(id); else state.selected.add(id);
  saveVotes();
  tinyBeep();
}

function renderHome() {
  app.replaceChildren(document.querySelector("#homeTemplate").content.cloneNode(true));
  app.querySelector("[data-start]").addEventListener("click", () => go("venue", 0));
  app.querySelector("[data-go='compare']").addEventListener("click", () => go("compare"));
}

function renderVenue() {
  const v = venues[state.venueIndex];
  app.replaceChildren(document.querySelector("#venueTemplate").content.cloneNode(true));
  const set = (selector, value) => app.querySelector(selector).textContent = value;
  set("#venueStep", `ADAY ${state.venueIndex + 1}/${venues.length}`);
  set("#venueProgressText", state.venueIndex === venues.length - 1 ? "FİNALE BİR ADIM" : "DEMOKRASİ DEMLENİYOR");
  app.querySelector("#venueProgressBar").style.width = `${((state.venueIndex + 1) / venues.length) * 100}%`;
  set("#venueDistrict", v.district); set("#venueName", v.name); set("#venueTagline", v.tagline);
  set("#venueRating", v.rating.toFixed(1)); set("#venueReviews", v.reviews.toLocaleString("tr-TR")); set("#venueVerdict", v.verdict);
  set("#venuePrice", v.price); set("#venuePriceNote", v.priceNote); set("#venueTransitTitle", v.transitTitle); set("#venueTransit", v.transit);
  set("#venueArea", v.area); set("#venueAddress", v.address); set("#venueVibeTitle", v.vibeTitle); set("#venueVibe", v.vibe);
  set("#venueChecked", "Kontrol: 4 Aralık 2026"); set("#venueEmoji", v.emoji); set("#venueOneLiner", v.oneLiner);
  app.querySelector("#venueSource").href = v.source; app.querySelector("#venueMap").href = v.map;
  const select = app.querySelector("#venueSelect");
  const refreshSelect = () => { const yes = state.selected.has(v.id); select.classList.toggle("selected", yes); select.textContent = yes ? "✓ Listemde" : "+ Bunu seç"; app.querySelector("#ballotStamp").textContent = yes ? "SEÇİLDİ" : "ADAY"; };
  refreshSelect();
  select.addEventListener("click", () => { toggleVenue(v.id); refreshSelect(); showToast(state.selected.has(v.id) ? `${v.name} pusulaya eklendi` : `${v.name} pusuladan çıktı`); });
  app.querySelector("#prevVenue").textContent = state.venueIndex === 0 ? "Giriş" : "Önceki";
  app.querySelector("#prevVenue").addEventListener("click", () => state.venueIndex === 0 ? go("home") : go("venue", state.venueIndex - 1));
  const next = app.querySelector("#nextVenue");
  next.textContent = state.venueIndex === venues.length - 1 ? "Büyük finale git" : "Sonraki aday";
  next.addEventListener("click", () => state.venueIndex === venues.length - 1 ? go("compare") : go("venue", state.venueIndex + 1));
}

function cardMarkup(v) {
  const selected = state.selected.has(v.id);
  return `<article class="compare-card ${selected ? "selected" : ""}" data-id="${v.id}" data-rating="${v.rating}" data-rail="${v.rail}" data-view="${v.view}">
    <div class="compare-card-top"><span class="compare-emoji">${v.emoji}</span><button class="compare-check" type="button" aria-label="${v.name} seçimini değiştir">${selected ? "✓" : "+"}</button></div>
    <h3>${v.name}</h3><p class="compare-area">${v.area}</p>
    <div class="mini-stats"><div><small>PUAN</small><strong>★ ${v.rating.toFixed(1)}</strong></div><div><small>FİYAT</small><strong>${v.priceShort}</strong></div></div>
    <p>${v.verdict}</p>
    <div class="compare-links"><a href="${v.map}" target="_blank" rel="noreferrer">Harita</a><a href="${v.source}" target="_blank" rel="noreferrer">Kaynak</a></div>
  </article>`;
}

function updateFinal() {
  const selectedVenues = venues.filter(v => state.selected.has(v.id));
  const headline = app.querySelector("#selectionHeadline");
  const names = app.querySelector("#selectionNames");
  const submit = app.querySelector("#submitVote");
  if (!selectedVenues.length) {
    headline.textContent = "Henüz kimseyi seçmedin.";
    names.textContent = "Aday kartlarındaki kutulara dokun; çoklu seçim serbest.";
    submit.disabled = true;
  } else {
    headline.textContent = `${selectedVenues.length} aday finale kaldı.`;
    names.textContent = selectedVenues.map(v => v.name).join(" · ");
    submit.disabled = false;
  }
}

function applyFilter() {
  app.querySelectorAll(".compare-card").forEach(card => {
    const visible = state.filter === "all" || (state.filter === "rating" && Number(card.dataset.rating) >= 4.6) || (state.filter === "metro" && card.dataset.rail === "true") || (state.filter === "view" && card.dataset.view === "true");
    card.hidden = !visible;
  });
}

function renderCompare() {
  app.replaceChildren(document.querySelector("#compareTemplate").content.cloneNode(true));
  const grid = app.querySelector("#compareGrid");
  grid.innerHTML = venues.map(cardMarkup).join("");
  grid.addEventListener("click", event => {
    const button = event.target.closest(".compare-check");
    if (!button) return;
    const card = button.closest(".compare-card");
    toggleVenue(card.dataset.id);
    const v = venues.find(item => item.id === card.dataset.id);
    card.classList.toggle("selected", state.selected.has(v.id));
    button.textContent = state.selected.has(v.id) ? "✓" : "+";
    updateFinal();
  });
  app.querySelector(".filter-row").addEventListener("click", event => {
    const chip = event.target.closest(".chip"); if (!chip) return;
    state.filter = chip.dataset.filter;
    app.querySelectorAll(".chip").forEach(item => item.classList.toggle("active", item === chip));
    applyFilter();
  });
  app.querySelector("#submitVote").addEventListener("click", openForm);
  app.querySelector("#copyVote").addEventListener("click", copyVote);
  updateFinal(); applyFilter();
}

function openForm() {
  const choices = venues.filter(v => state.selected.has(v.id)).map(v => v.name);
  if (!choices.length) return;
  if (!GOOGLE_FORM.viewUrl) {
    showToast("Google Form bağlantısı yayınlamadan önce eklenecek");
    return;
  }
  const url = new URL(GOOGLE_FORM.viewUrl);
  url.searchParams.set("usp", "pp_url");
  choices.forEach(choice => url.searchParams.append(GOOGLE_FORM.choicesEntry, choice));
  window.open(url.toString(), "_blank", "noopener");
}

async function copyVote() {
  const choices = venues.filter(v => state.selected.has(v.id)).map(v => v.name);
  if (!choices.length) { showToast("Önce en az bir aday seçmelisin"); return; }
  const text = `Benim kahvaltı oyum: ${choices.join(", ")} ☕`;
  try { await navigator.clipboard.writeText(text); showToast("Seçimin panoya kopyalandı"); }
  catch { showToast(text); }
}

function render() {
  if (state.screen === "home") renderHome();
  else if (state.screen === "venue") renderVenue();
  else renderCompare();
  saveVotes();
}

document.querySelector(".brand").addEventListener("click", () => go("home"));
document.querySelector("#soundToggle").addEventListener("click", event => {
  state.sound = !state.sound;
  event.currentTarget.textContent = state.sound ? "🔊" : "🔇";
  showToast(state.sound ? "Mini ses efektleri açık" : "Sessiz kahvaltı modu");
});
render();
