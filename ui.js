let przesuniecieTygodnia = 0;
const otwarteKarty = new Set();

const priorytetStatusu = {
    okienko: 1,
    przerwa: 2,
    przed: 3,
    zajecia: 4,
    po: 5,
    wolne: 6
};

const logaUczelni = {
    "agh": "images/loga_uczelni/logo-agh.png",
    "uek": "images/loga_uczelni/logo-uek.png",
    "uj": "images/loga_uczelni/logo-uj.png",
    "pk": "images/loga_uczelni/logo-pk.png"
};

const nazwyDni = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"];

const koloryKategorii = {
    "ćwiczenia": "kat-cwiczenia",
    "ćwiczenia projektowe": "kat-cwiczenia",
    "ćwiczenia na moodlu": "kat-wyklad-zdalny",
    "wykład": "kat-wyklad",
    "wykład zdalny": "kat-wyklad-zdalny",
    "laboratorium": "kat-laboratorium",
    "konwersatorium": "kat-konwersatorium",
    "lektorat": "kat-lektorat",
    "wf": "kat-wf",
    "odwołane": "kat-odwolane",
    "domyslny": "kat-inne"
};

const zdjeciaProfilowe = {
    "Nina": "images/pfp/nina.jpg",
    "Ola": "images/pfp/ola.jpg",
    "Kuba": "images/pfp/kuba.jpg",
    "Wojtek": "images/pfp/wojtek.jpg",
    "Natala": "images/pfp/natala.jpg",
    "Szymon": "images/pfp/szymon.jpg",
    "Lena": "images/pfp/lena.jpg",
    "Klara": "images/pfp/klara.jpg",
    "Jagoda": "images/pfp/jagoda.jpg",
    "Magda": "images/pfp/magda.jpg",
};

function pobierzKlaseKategorii(kategoria) {
    if (!kategoria) return koloryKategorii.domyslny;
    const klucz = kategoria.toLowerCase().trim();
    return koloryKategorii[klucz] || koloryKategorii.domyslny;
}

// Zwraca daty Poniedziałku i Niedzieli dla wybranego przesunięcia (0, 1 lub 2)
function pobierzZakresTygodnia(offsetTygodni) {
    const teraz = new Date();
    const dzienTyg = teraz.getDay() || 7; // Pn = 1 ... Nd = 7
    const pon = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate() - (dzienTyg - 1) + (offsetTygodni * 7));
    const nd = new Date(pon.getFullYear(), pon.getMonth(), pon.getDate() + 6);
    return { pon, nd };
}

// Wpisuje małe daty pod napisami na przyciskach, np. (30.11 - 6.12)
function aktualizujEtykietyTygodni() {
    const formatKrotki = (d) => `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, "0")}`;

    [0, 1, 2].forEach(offset => {
        const el = document.getElementById(`daty-tydz-${offset}`);
        if (el) {
            const { pon, nd } = pobierzZakresTygodnia(offset);
            el.textContent = `(${formatKrotki(pon)} - ${formatKrotki(nd)})`;
        }
    });
}

function ustawPrzesuniecieTygodnia(offset, kliknietyBtn) {
    przesuniecieTygodnia = offset;
    document.querySelectorAll('.kontrolki button').forEach(b => b.classList.remove('aktywny'));
    kliknietyBtn.classList.add('aktywny');
    odswiezEkran();
}

// Funkcja budująca HTML całego planu danej osoby (z kolorami kategorii)
function generujHtmlPelnegoPlanu(zajecia) {
    const { pon, nd } = pobierzZakresTygodnia(przesuniecieTygodnia);
    const aktywnyTydzien = pobierzTypTygodnia(pon); // automatyczna parzystość dla wybranego tygodnia
    let html = "";
    const kolejnoscDni = new Array(1, 2, 3, 4, 5, 6, 0);

    // Numer dzisiejszego dnia w układzie Pn = 1 ... Nd = 7
    const dzisNumerTyg = new Date().getDay() || 7;

    const ponStr = `${pon.getFullYear()}-${String(pon.getMonth() + 1).padStart(2, "0")}-${String(pon.getDate()).padStart(2, "0")}`;
    const ndStr = `${nd.getFullYear()}-${String(nd.getMonth() + 1).padStart(2, "0")}-${String(nd.getDate()).padStart(2, "0")}`;

    kolejnoscDni.forEach(dzien => {
        // W zakładce "Aktualny" (0) pomijamy dni wcześniejsze niż dzisiaj
        const numerDnia = dzien || 7; // zamieniamy niedzielę (0) na 7
        if (przesuniecieTygodnia === 0 && numerDnia < dzisNumerTyg) {
            return;
        }

        const zajeciaDnia = zajecia
            .filter(z => z.dzien === dzien)
            .filter(z => {
                if (z.data) return z.data >= ponStr && z.data <= ndStr; // Dla .ics sprawdzamy zakres dat wybranego tygodnia
                return z.tydzien === "wszystkie" || z.tydzien === aktywnyTydzien;
            })
            .sort((a, b) => naMinuty(a.start) - naMinuty(b.start));

        if (zajeciaDnia.length > 0) {
            html += `<div class="dzien-naglowek">${nazwyDni[dzien]}</div>`;
            zajeciaDnia.forEach(z => {
                const klasaKoloru = pobierzKlaseKategorii(z.kategoria);
                const tag = z.kategoria ? `<span class="tag-kategoria">${z.kategoria}</span>` : "";

                html += `
                <div class="wiersz-zajec ${klasaKoloru}">
                    <span><strong>${z.start}–${z.koniec}</strong> ${z.przedmiot} ${tag}</span>
                    <span class="sala-zajec">${z.sala || ""}</span>
                </div>
                `;
            });
        }
    });

    return html || "<div style='color:#64748b'>Brak zajęć do końca tygodnia</div>";
}

function odswiezEkran() {
    const teraz = new Date();
    const dniKrotkie = ["Nd", "Pon", "Wt", "Śr", "Czw", "Pt", "Sob"];
    const godzina = teraz.toTimeString().slice(0, 5);
    document.getElementById("zegar").textContent = `${dniKrotkie[teraz.getDay()]}, ${godzina}`;

    const kontener = document.getElementById("lista-znajomych");
    kontener.innerHTML = "";

    const wyniki = planyZnajomych.map(osoba => ({
        imie: osoba.imie,
        kierunek: osoba.kierunek || "",
        uczelnia: osoba.uczelnia || "",
        zajecia: osoba.zajecia,
        ...sprawdzStatusOsoby(osoba, null)
    })).sort((a, b) => priorytetStatusu[a.status] - priorytetStatusu[b.status]);

    wyniki.forEach(osoba => {
        const karta = document.createElement("div");
        const czyOtwarta = otwarteKarty.has(osoba.imie);
        karta.className = `karta ${osoba.status} ${czyOtwarta ? "rozwinieta" : ""}`;

        const sciezkaLogo = logaUczelni[osoba.uczelnia.toLowerCase()];
        const imgLogo = sciezkaLogo ? `<img src="${sciezkaLogo}" alt="${osoba.uczelnia}" class="logo-uczelni">` : "";

        const sciezkaAvatar = zdjeciaProfilowe[osoba.imie];
        const htmlAvatar = sciezkaAvatar
            ? `<img src="${sciezkaAvatar}" alt="${osoba.imie}" class="avatar-profilowy">`
            : `<div class="avatar-zastepczy">${osoba.imie.charAt(0)}</div>`;

        karta.innerHTML = `
        <div class="karta-glowna">
            ${htmlAvatar}
            <div class="karta-tresc">
                <div class="karta-gora">
                    <span class="imie">${osoba.imie}</span>
                    <span class="kierunek">${osoba.kierunek}</span>
                </div>
                <div class="karta-dol">
                    <div class="karta-teksty">
                        <div class="status">${osoba.etykieta}</div>
                        <div class="szczegoly">${osoba.szczegoly}</div>
                    </div>
                    ${imgLogo}
                </div>
            </div>
        </div>
        <div class="pelny-plan">
            ${generujHtmlPelnegoPlanu(osoba.zajecia)}
        </div>
        `;

        // Obsługa kliknięcia w kartę
        karta.addEventListener("click", () => {
            karta.classList.toggle("rozwinieta");
            if (karta.classList.contains("rozwinieta")) {
                otwarteKarty.add(osoba.imie);
            } else {
                otwarteKarty.delete(osoba.imie);
            }
        });

        kontener.appendChild(karta);
    });
}

// 1. Na start: do sztywnych planów z plany.js doklejamy dodatkowe.js (zapas na wypadek awarii)
if (typeof dodatkoweZajecia !== "undefined") {
    planyZnajomych.forEach(osoba => {
        if (dodatkoweZajecia[osoba.imie]) {
            osoba.zajecia = new Array(...osoba.zajecia, ...dodatkoweZajecia[osoba.imie]);
        }
    });
}

aktualizujEtykietyTygodni();
odswiezEkran();
setInterval(odswiezEkran, 30000);

function zmienEkran(idEkranu, kliknietyPrzycisk) {
    document.querySelectorAll('.ekran').forEach(e => e.classList.remove('aktywny'));
    document.getElementById(idEkranu).classList.add('aktywny');

    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('aktywny'));
    kliknietyPrzycisk.classList.add('aktywny');

    window.scrollTo(0, 0);
}

// 2. Jeśli jest pobrany plan z uczelni -> zastępuje sztywny plan z plany.js + dokleja dodatkowe.js
async function wczytajPlanyZUczelni() {
    try {
        const res = await fetch("plany-z-uczelni.json");
        if (res.ok) {
            const pobranePlany = await res.json();
            planyZnajomych.forEach(osoba => {
                if (pobranePlany[osoba.imie] && pobranePlany[osoba.imie].length > 0) {
                    const ekstra = (typeof dodatkoweZajecia !== "undefined" && dodatkoweZajecia[osoba.imie])
                        ? dodatkoweZajecia[osoba.imie]
                        : new Array();
                    osoba.zajecia = new Array(...pobranePlany[osoba.imie], ...ekstra);
                }
            });
            odswiezEkran();
            if (typeof odswiezMojDzien === "function") odswiezMojDzien();
        }
    } catch (e) {
        console.log("Używam sztywnych planów z plany.js");
    }
}

wczytajPlanyZUczelni();