let wybranaMojaOsoba = localStorage.getItem("moja_osoba_plan") || planyZnajomych.at(0)?.imie || "";

function inicjalizujWyborMojejOsoby() {
    const select = document.getElementById("wybor-mojego-planu");
    if (!select) return;

    select.innerHTML = planyZnajomych
        .map(o => `<option value="${o.imie}" ${o.imie === wybranaMojaOsoba ? "selected" : ""}>${o.imie}</option>`)
        .join("");
}

function zmienMojaOsobe(imie) {
    wybranaMojaOsoba = imie;
    localStorage.setItem("moja_osoba_plan", imie);
    odswiezMojDzien();
}

function odswiezMojDzien() {
    const kontener = document.getElementById("os-czasu-kontener");
    const naglowekDnia = document.getElementById("os-naglowek-dnia");
    if (!kontener) return;

    const teraz = new Date();
    const dniSkrot = ["ND.", "PON.", "WT.", "ŚR.", "CZW.", "PT.", "SOB."];
    const miesiaceDopelniacz = [
        "STYCZNIA", "LUTEGO", "MARCA", "KWIETNIA", "MAJA", "CZERWCA",
        "LIPCA", "SIERPNIA", "WRZEŚNIA", "PAŹDZIERNIKA", "LISTOPADA", "GRUDNIA"
    ];

    if (naglowekDnia) {
        naglowekDnia.textContent = `${dniSkrot.at(teraz.getDay())} ${teraz.getDate()} ${miesiaceDopelniacz.at(teraz.getMonth())}`;
    }

    const startGodzina = 6;  // Oś zaczyna się o 06:00
    const koniecGodzina = 23; // Oś kończy się o 23:00
    const startMinuty = startGodzina * 60;
    const koniecMinuty = koniecGodzina * 60;

    kontener.innerHTML = "";

    // 1. Rysujemy siatkę godzin (07:00 - 21:00)
    for (let h = startGodzina; h < koniecGodzina; h++) {
        const topPx = (h - startGodzina) * 60;
        const godzTekst = `${String(h).padStart(2, "0")}:00`;
        kontener.innerHTML += `
            <div class="os-godzina-wiersz" style="top: ${topPx}px;">
                <span class="os-godzina-etykieta">${godzTekst}</span>
                <div class="os-godzina-linia"></div>
            </div>
        `;
    }

    // 2. Pobieramy zajęcia wybranej osoby tylko na DZISIAJ (z pominięciem odwołanych)
    const osoba = planyZnajomych.find(o => o.imie === wybranaMojaOsoba);
    if (!osoba) return;

    const dzisStr = `${teraz.getFullYear()}-${String(teraz.getMonth() + 1).padStart(2, "0")}-${String(teraz.getDate()).padStart(2, "0")}`;
    const aktualnyDzien = teraz.getDay();
    const aktualnyTydzien = pobierzTypTygodnia(teraz);

    const zajeciaDzis = osoba.zajecia
        .filter(z => z.kategoria !== "odwołane")
        .filter(z => {
            if (z.data) return z.data === dzisStr;
            return z.dzien === aktualnyDzien && (z.tydzien === "wszystkie" || z.tydzien === aktualnyTydzien);
        });

    // 3. Rysujemy kafelki zajęć na odpowiedniej wysokości (1 min = 1 px)
    zajeciaDzis.forEach(z => {
        const sMin = naMinuty(z.start);
        const kMin = naMinuty(z.koniec);
        if (kMin <= startMinuty || sMin >= koniecMinuty) return;

        const topPx = Math.max(0, sMin - startMinuty);
        const heightPx = Math.max(24, Math.min(koniecMinuty, kMin) - Math.max(startMinuty, sMin));
        const klasaKoloru = pobierzKlaseKategorii(z.kategoria);
        const salaTekst = z.sala ? ` • ${z.sala}` : "";

        kontener.innerHTML += `
            <div class="os-kafelek-zajec ${klasaKoloru}" style="top: ${topPx}px; height: ${heightPx}px;">
                <div class="os-kafelek-tytul">${z.przedmiot}</div>
                <div class="os-kafelek-czas">${z.start}–${z.koniec}${salaTekst}</div>
            </div>
        `;
    });

    // 4. Rysujemy czerwoną linię aktualnej godziny
    const terazMin = teraz.getHours() * 60 + teraz.getMinutes();
    if (terazMin >= startMinuty && terazMin <= koniecMinuty) {
        const terazTop = terazMin - startMinuty;
        kontener.innerHTML += `<div class="os-linia-teraz" style="top: ${terazTop}px;"></div>`;
    }
}

inicjalizujWyborMojejOsoby();
odswiezMojDzien();
setInterval(odswiezMojDzien, 60000);