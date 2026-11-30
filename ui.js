let wybranyTydzien = null;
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

// Słownik mapujący nazwy kategorii na klasy CSS
const koloryKategorii = {
    "ćwiczenia": "kat-cwiczenia",
    "ćwiczenia projektowe": "kat-cwiczenia",
    "ćwiczenia na moodlu": "kat-wyklad-zdalny",
    "wykład": "kat-wyklad",
    "wykład zdalny": "kat-wyklad-zdalny",
    "laboratorium": "kat-laboratorium",
    "konwersatorium": "kat-laboratorium",
    "lektorat": "kat-lektorat",
    "odwołane": "kat-odwolane",
    "domyslny": "kat-inne"
};

function pobierzKlaseKategorii(kategoria) {
    if (!kategoria) return koloryKategorii.domyslny;
    const klucz = kategoria.toLowerCase().trim();
    return koloryKategorii[klucz] || koloryKategorii.domyslny;
}

function ustawTydzien(typ) {
    wybranyTydzien = typ;
    document.querySelectorAll('.kontrolki button').forEach(b => b.classList.remove('aktywny'));
    if (typ === null) document.getElementById('btn-auto').classList.add('aktywny');
    if (typ === 'parzysty') document.getElementById('btn-parz').classList.add('aktywny');
    if (typ === 'nieparzysty') document.getElementById('btn-nieparz').classList.add('aktywny');
    odswiezEkran();
}

// Funkcja budująca HTML całego planu danej osoby (z kolorami kategorii)
function generujHtmlPelnegoPlanu(zajecia) {
    const aktywnyTydzien = wybranyTydzien || pobierzTypTygodnia(new Date());
    let html = "";
    const kolejnoscDni = new Array(1, 2, 3, 4, 5, 6, 0);

    // Wyliczamy zakres dat bieżącego tygodnia (Poniedziałek - Niedziela) dla planów .ics
    const teraz = new Date();
    const dzienTyg = teraz.getDay() || 7; // Pn=1 ... Nd=7
    const poniedzialek = new Date(teraz.getFullYear(), teraz.getMonth(), teraz.getDate() - (dzienTyg - 1));
    const niedziela = new Date(poniedzialek.getFullYear(), poniedzialek.getMonth(), poniedzialek.getDate() + 6);
    
    const ponStr = `${poniedzialek.getFullYear()}-${String(poniedzialek.getMonth() + 1).padStart(2, "0")}-${String(poniedzialek.getDate()).padStart(2, "0")}`;
    const ndStr = `${niedziela.getFullYear()}-${String(niedziela.getMonth() + 1).padStart(2, "0")}-${String(niedziela.getDate()).padStart(2, "0")}`;

    kolejnoscDni.forEach(dzien => {
        const zajeciaDnia = zajecia
            .filter(z => z.dzien === dzien)
            .filter(z => {
                if (z.data) return z.data >= ponStr && z.data <= ndStr; // Tylko bieżący tydzień z .ics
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
                    <span>${z.sala || ""}</span>
                </div>
                `;
            });
        }
    });

    return html || "<div style='color:#64748b'>Brak zajęć w tym tygodniu</div>";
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
        ...sprawdzStatusOsoby(osoba, wybranyTydzien)
    })).sort((a, b) => priorytetStatusu[a.status] - priorytetStatusu[b.status]);

    wyniki.forEach(osoba => {
        const karta = document.createElement("div");
        const czyOtwarta = otwarteKarty.has(osoba.imie);
        karta.className = `karta ${osoba.status} ${czyOtwarta ? "rozwinieta" : ""}`;

        const sciezkaLogo = logaUczelni[osoba.uczelnia.toLowerCase()];
        const imgLogo = sciezkaLogo ? `<img src="${sciezkaLogo}" alt="${osoba.uczelnia}" class="logo-uczelni">` : "";

        karta.innerHTML = `
        <div class="karta-glowna">
            <div class="karta-lewa">
                <div class="imie">${osoba.imie}</div>
                <div class="status">${osoba.etykieta}</div>
                <div class="szczegoly">${osoba.szczegoly}</div>
            </div>
            <div class="karta-prawa">
                <span class="kierunek">${osoba.kierunek}</span>
                ${imgLogo}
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
                    // Zastępujemy sztywny plan nowym z uczelni + dodajemy ekstra zajęcia
                    osoba.zajecia = new Array(...pobranePlany[osoba.imie], ...ekstra);
                }
            });
            odswiezEkran();
        }
    } catch (e) {
        console.log("Używam sztywnych planów z plany.js");
    }
}

wczytajPlanyZUczelni();
