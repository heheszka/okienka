// Konfiguracja świąt i imprez (miesiąc 1-12, dzień 1-31)
const wydarzenia = new Array(
    // --- NASZE IMPREZY 2026 ---
    { miesiac: 12, dzien: 4, nazwa: "Heated Rivalry Party", typ: "impreza" },
    { miesiac: 12, dzien: 31, nazwa: "Szonwester", typ: "impreza" },

    // --- ŚWIĘTA STAŁE ---
    { miesiac: 1, dzien: 1, nazwa: "Nowy Rok", typ: "swieto" },
    { miesiac: 1, dzien: 6, nazwa: "Trzech Króli", typ: "swieto" },
    { miesiac: 5, dzien: 1, nazwa: "Święto Pracy", typ: "swieto" },
    { miesiac: 5, dzien: 3, nazwa: "Święto Konstytucji 3 Maja", typ: "swieto" },
    { miesiac: 11, dzien: 1, nazwa: "Wszystkich Świętych", typ: "swieto" },
    { miesiac: 11, dzien: 11, nazwa: "Święto Niepodległości", typ: "swieto" },
    { miesiac: 12, dzien: 24, nazwa: "Wigilia Bożego Narodzenia", typ: "swieto" },
    { miesiac: 12, dzien: 25, nazwa: "Boże Narodzenie (1. dzień)", typ: "swieto" },
    { miesiac: 12, dzien: 26, nazwa: "Boże Narodzenie (2. dzień)", typ: "swieto" },

    // --- URODZINY ---
    { miesiac: 2, dzien: 28, nazwa: "Urodziny Szymona", typ: "urodziny" },
    { miesiac: 3, dzien: 6, nazwa: "Urodziny Magdy", typ: "urodziny" },
    { miesiac: 3, dzien: 10, nazwa: "Urodziny Oli", typ: "urodziny" },
    { miesiac: 5, dzien: 28, nazwa: "Urodziny Kuby", typ: "urodziny" },
    { miesiac: 7, dzien: 7, nazwa: "Urodziny Natalii", typ: "urodziny" },
    { miesiac: 7, dzien: 14, nazwa: "Urodziny Niny", typ: "urodziny" },
    { miesiac: 7, dzien: 21, nazwa: "Urodziny Jagody", typ: "urodziny" },
    { miesiac: 9, dzien: 6, nazwa: "Urodziny Wojtka", typ: "urodziny" },
    { miesiac: 9, dzien: 27, nazwa: "Urodziny Klary i Leny", typ: "urodziny" },
);

const nazwyMiesiecy = new Array(
    "Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec",
    "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"
);

function aktualizujOdliczanie() {
    const elTytul = document.getElementById("odliczanie-tytul");
    const elLiczba = document.getElementById("licznik-dni");
    const elOpis = document.getElementById("licznik-szczegoly");
    if (!elLiczba) return;

    const teraz = new Date();
    const dzisPolnoc = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate());

    // Szukamy wszystkich imprez (nie świąt) i znajdujemy najbliższą
    const imprezy = wydarzenia.filter(w => w.typ === "impreza");
    let najblizsza = null;
    let minDni = Infinity;

    imprezy.forEach(imp => {
        let dataImp = new Date(teraz.getFullYear(), imp.miesiac - 1, imp.dzien);
        // Jeśli impreza w tym roku już minęła, bierzemy przyszły rok
        if (dataImp < dzisPolnoc) {
            dataImp = new Date(teraz.getFullYear() + 1, imp.miesiac - 1, imp.dzien);
        }
        const roznicaDni = Math.round((dataImp - dzisPolnoc) / (1000 * 60 * 60 * 24));
        if (roznicaDni < minDni) {
            minDni = roznicaDni;
            najblizsza = { ...imp, data: dataImp, dni: roznicaDni };
        }
    });

    if (!najblizsza) return;

    elTytul.textContent = `Do ${najblizsza.nazwa} zostało`;

    if (najblizsza.dni === 0) {
        elLiczba.textContent = "TO DZIŚ! 🎉";
        elOpis.textContent = `Udanej imprezy: ${najblizsza.nazwa}!`;
    } else if (najblizsza.dni === 1) {
        elLiczba.textContent = "1 dzień";
        elOpis.textContent = `Jutro (${najblizsza.dzien} ${nazwyMiesiecy.at(najblizsza.miesiac - 1).toLowerCase()})`;
    } else {
        elLiczba.textContent = `${najblizsza.dni} dni`;
        elOpis.textContent = `${najblizsza.dzien} ${nazwyMiesiecy.at(najblizsza.miesiac - 1).toLowerCase()} ${najblizsza.data.getFullYear()}`;
    }
}

function generujKalendarz() {
    const siatka = document.getElementById("kalendarz-siatka");
    const naglowek = document.getElementById("kalendarz-naglowek");
    const legenda = document.getElementById("kalendarz-legenda");
    if (!siatka) return;

    const teraz = new Date();
    const rok = teraz.getFullYear();
    const miesiac = teraz.getMonth(); // 0-11
    const dzisiaj = teraz.getDate();

    naglowek.textContent = `${nazwyMiesiecy.at(miesiac)} ${rok}`;
    siatka.innerHTML = "";
    legenda.innerHTML = "";

    // Pierwszy dzień miesiąca (zamieniamy niedzielę 0 na 7, żeby tydzień zaczynał się od Pn)
    const pierwszyDzienTyg = new Date(rok, miesiac, 1).getDay() || 7;
    const liczbaDniWMiesiacu = new Date(rok, miesiac + 1, 0).getDate();

    // Puste kafelki przed 1. dniem miesiąca
    for (let i = 1; i < pierwszyDzienTyg; i++) {
        const pusty = document.createElement("div");
        pusty.className = "dzien-komorka pusty";
        siatka.appendChild(pusty);
    }

    // Wydarzenia tylko z bieżącego miesiąca
    const wydarzeniaMiesiaca = wydarzenia.filter(w => w.miesiac === miesiac + 1);

    // Kafelki z dniami miesiąca
    for (let d = 1; d <= liczbaDniWMiesiacu; d++) {
        const komorka = document.createElement("div");
        komorka.className = "dzien-komorka";
        komorka.textContent = d;

        if (d === dzisiaj) {
            komorka.classList.add("dzis");
        }

        const zdarzenie = wydarzeniaMiesiaca.find(w => w.dzien === d);
        if (zdarzenie) {
            komorka.classList.add(zdarzenie.typ); // doda klasę "swieto" lub "impreza"
        }

        siatka.appendChild(komorka);
    }

    // Legenda pod kalendarzem dla bieżącego miesiąca
    wydarzeniaMiesiaca.forEach(w => {
        let kolorKropki = "#ef4444"; // domyślnie czerwony (święto)
        if (w.typ === "impreza") kolorKropki = "#9333ea"; // fioletowy
        if (w.typ === "urodziny") kolorKropki = "linear-gradient(135deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7)"; // tęczowy

        legenda.innerHTML += `
            <div class="legenda-wiersz">
                <span class="legenda-kropka" style="background: ${kolorKropki}"></span>
                <span><strong>${w.dzien}.${String(w.miesiac).padStart(2, "0")}</strong> – ${w.nazwa}</span>
            </div>
        `;
    });
}

async function wlaczPowiadomieniaRecznie() {
    const statusEl = document.getElementById("status-powiadomien");
    if (!("Notification" in window)) {
        statusEl.textContent = "Twoja przeglądarka nie obsługuje powiadomień.";
        return;
    }

    const zgoda = await Notification.requestPermission();
    if (zgoda === "granted") {
        statusEl.textContent = "✅ Powiadomienia włączone!";
        wyslijPowiadomienieMobilne("Okienka na Studiach", "🎉 Powiadomienia działają poprawnie!");
        sprawdzPrzypomnienieOImprezie();
    } else {
        statusEl.textContent = "❌ Zablokowano powiadomienia w ustawieniach telefonu.";
    }
}

async function wyslijPowiadomienieMobilne(tytul, tresc) {
    if (Notification.permission !== "granted") return;

    // Na telefonie używamy Service Workera, a na komputerze zapasowo zwykłego Notification
    if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.ready;
        reg.showNotification(tytul, {
            body: tresc,
            icon: "images/ikona-192.png",
            badge: "images/ikona-192.png",
            vibrate: [200, 100, 200]
        });
    } else {
        new Notification(tytul, { body: tresc, icon: "images/ikona-192.png" });
    }
}

async function sprawdzPrzypomnienieOImprezie() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;

    const teraz = new Date();
    const dzisPolnoc = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate());
    const dzisKlucz = dzisPolnoc.toISOString().slice(0, 10);

    const wydarzeniaDoPrzypomnienia = wydarzenia.filter(w => w.typ === "impreza" || w.typ === "urodziny");

    for (const imp of wydarzeniaDoPrzypomnienia) {
        const dataImp = new Date(teraz.getFullYear(), imp.miesiac - 1, imp.dzien);
        const roznicaDni = Math.round((dataImp - dzisPolnoc) / (1000 * 60 * 60 * 24));
        const kluczPowiadomienia = `przypomnienie_${imp.nazwa}_${dzisKlucz}`;

        if ((roznicaDni === 0 || roznicaDni === 1) && !localStorage.getItem(kluczPowiadomienia)) {
            const tekst = roznicaDni === 0
                ? `🎉 Dzisiaj: ${imp.nazwa}!`
                : `⏰ Przypomnienie: Jutro ${imp.nazwa}!`;

            await wyslijPowiadomienieMobilne("Okienka na Studiach", tekst);
            localStorage.setItem(kluczPowiadomienia, "wyslano");
        }
    }
}

// Uruchamiamy wszystko od razu i sprawdzamy co minutę
aktualizujOdliczanie();
generujKalendarz();
sprawdzPrzypomnienieOImprezie();

setInterval(() => {
    aktualizujOdliczanie();
    generujKalendarz();
    sprawdzPrzypomnienieOImprezie();
}, 60000);
