const fs = require("fs");

const zrodlaPlanow = {
    "Ola": [
        "https://" + "a2c" + ".uek.krakow.pl/api/calendar?url=https%3A%2F%2Fplanzajec.uek.krakow.pl%2Findex.php%3Ftyp%3DG%26id%3D188531%26okres%3D3",
        "https://" + "appsusos" + ".uek.krakow.pl/services/tt/upcoming_ical?lang=pl&user_id=212626&key=r2Dmut3A7jAJeLkRtY6e"
    ],
    "Kuba": "https://" + "apps" + ".usos.agh.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=155135&key=ev9nAaXbXSEYWM6xYp4E",
    "Wojtek": "https://" + "apps" + ".usos.agh.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=153671&key=TzSaxGKDmWhGp6jk8LLc",
    "Szymon": "https://" + "apps" + ".usos.agh.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=155120&key=XTQnJudCdCXc76M46A6g",
    "Lena": "https://" + "apps" + ".usos.agh.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=142992&key=QCLq4X4SE9pHTpCtypYq",
    "Natala": "https://" + "apps" + ".usos.agh.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=143800&key=UqUjx7ttZyDEqY2VxVXa",
    "Klara": "https://" + "apps" + ".usos.uj.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=364989&key=QyVnB3cpEwSdJNMtxFCV",
    "Nina": "https://" + "apps" + ".usos.uj.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=365350&key=rvTBdZvCAmBN8kLDyYAV",
    "Magda": "https://" + "apps" + ".usos.uj.edu.pl/services/tt/upcoming_ical?lang=pl&user_id=362159&key=z2QAUxfCbtWdgDJ8MmC6",
};

async function start() {
    const wynikKoncowy = {};

    for (const [imie, zrodlo] of Object.entries(zrodlaPlanow)) {
        const linki = Array.isArray(zrodlo) ? zrodlo : [zrodlo];
        const zajeciaOsoby = [];

        for (const link of linki) {
            try {
                console.log(`Pobieram plan dla: ${imie}...`);
                const res = await fetch(link, {
                    headers: {
                        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
                        "Accept": "text/calendar, text/plain, */*"
                    }
                });
                console.log(`Status odpowiedzi dla ${imie}: ${res.status}`);

                if (res.ok) {
                    const tekst = await res.text();
                    parsujIcs(tekst, imie, zajeciaOsoby);
                }
            } catch (err) {
                console.error(`Błąd dla ${imie}:`, err.message);
            }
        }

        if (zajeciaOsoby.length > 0) {
            wynikKoncowy[imie] = zajeciaOsoby;
            console.log(`Sukces! Pobrano ${zajeciaOsoby.length} zajęć dla: ${imie}`);
        } else {
            console.log("Brak zajęć w odpowiedzi dla:", imie);
        }
    }

    fs.writeFileSync("plany-z-uczelni.json", JSON.stringify(wynikKoncowy, null, 2));
}

function parsujIcs(tekst, imie = "", wynik = []) {
    const czystyTekst = tekst.replace(/\r?\n[ \t]/g, "");
    const linie = czystyTekst.split(/\r?\n/);
    let aktualne = null;

    for (const linia of linie) {
        if (linia === "BEGIN:VEVENT") {
            aktualne = {};
        } else if (linia === "END:VEVENT" && aktualne) {
            if (aktualne.data && aktualne.start && aktualne.koniec) {
                if (aktualne.salaZOpisu) {
                    aktualne.sala = aktualne.salaZOpisu;
                }
                delete aktualne.salaZOpisu;

                if (imie === "Klara" && aktualne.przedmiot && aktualne.przedmiot.toLowerCase() === "kurs językowy") {
                    aktualne.przedmiot = "Niemiecki";
                }

                const czyUkrycUNiny = imie === "Nina" &&
                    aktualne.przedmiot &&
                    aktualne.przedmiot.toLowerCase().includes("introduction au droit fran");

                const czyUkrycUSzymona = imie === "Szymon" &&
                    aktualne.dzien === 5 &&
                    (
                        aktualne.kategoria === "WF" ||
                        (aktualne.przedmiot && aktualne.przedmiot.toLowerCase().includes("wychowanie fizyczne"))
                    );

                if (!czyUkrycUNiny && !czyUkrycUSzymona) {
                    const duplikat = wynik.find(z =>
                        z.data === aktualne.data &&
                        z.start === aktualne.start &&
                        z.koniec === aktualne.koniec &&
                        z.przedmiot === aktualne.przedmiot
                    );

                    if (duplikat) {
                        if (aktualne.sala && !(duplikat.sala || "").includes(aktualne.sala)) {
                            duplikat.sala = duplikat.sala
                                ? `${duplikat.sala} / ${aktualne.sala}`
                                : aktualne.sala;
                        }
                    } else {
                        wynik.push(aktualne);
                    }
                }
            }
            aktualne = null;
        } else if (aktualne) {
            if (linia.startsWith("DTSTART")) {
                const p = wyciagnijDateICzas(linia);
                if (p) { aktualne.data = p.data; aktualne.dzien = p.dzien; aktualne.start = p.czas; }
            } else if (linia.startsWith("DTEND")) {
                const p = wyciagnijDateICzas(linia);
                if (p) { aktualne.koniec = p.czas; }
            } else if (linia.startsWith("SUMMARY")) {
                const surowaNazwa = linia.split(":").slice(1).join(":").replace(/\\,/g, ",").trim();
                const przetworzone = parsujNazweIKategorie(surowaNazwa);
                aktualne.przedmiot = przetworzone.przedmiot;
                aktualne.kategoria = przetworzone.kategoria;
            } else if (linia.startsWith("DESCRIPTION")) {
                const opis = linia.split(":").slice(1).join(":").replace(/\\,/g, ",");
                const dopasowanieSali = opis.match(/Sala:\s*([^\n\\]+)\\n([^\n\\]+)/i);
                if (dopasowanieSali) {
                    const numerSali = dopasowanieSali.at(1).trim();
                    const budynek = dopasowanieSali.at(2).trim()
                        .replace(/^III\s+Kampus[,\s-]+budynek\s+/i, "");
                    aktualne.salaZOpisu = (numerSali.toLowerCase().includes("zdaln") || budynek.toLowerCase() === "online")
                        ? "Online"
                        : `${budynek}, s. ${numerSali}`;
                }
            } else if (linia.startsWith("LOCATION")) {
                let sala = linia.split(":").slice(1).join(":").replace(/\\,/g, ",").trim();
                if (sala.toLowerCase().includes("moodle")) {
                    sala = "Moodle";
                    aktualne.kategoria = "ćwiczenia na moodlu";
                } else if (sala.startsWith("http")) {
                    sala = "Online";
                    if (aktualne.kategoria === "wykład") {
                        aktualne.kategoria = "wykład zdalny";
                    }
                }
                aktualne.sala = sala;
            }
        }
    }
    return wynik;
}

function wyciagnijDateICzas(linia) {
    const wartosc = linia.split(":").pop().trim();
    const m = wartosc.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/);
    if (!m) return null;

    let rok = Number(m.at(1)), miesiac = Number(m.at(2)), dzien = Number(m.at(3));
    let godz = Number(m.at(4)), min = Number(m.at(5));

    if (wartosc.endsWith("Z")) {
        const dUtc = new Date(Date.UTC(rok, miesiac - 1, dzien, godz, min));
        const waw = new Date(dUtc.toLocaleString("en-US", { timeZone: "Europe/Warsaw" }));
        rok = waw.getFullYear(); miesiac = waw.getMonth() + 1; dzien = waw.getDate();
        godz = waw.getHours(); min = waw.getMinutes();
    }

    const dataObj = new Date(rok, miesiac - 1, dzien);
    return {
        data: `${rok}-${String(miesiac).padStart(2, "0")}-${String(dzien).padStart(2, "0")}`,
        dzien: dataObj.getDay(),
        czas: `${String(godz).padStart(2, "0")}:${String(min).padStart(2, "0")}`
    };
}

function parsujNazweIKategorie(surowa) {
    const n = surowa.toLowerCase();

    //nina francais juridique = lektorat
    if (n.includes("français juridique") || n.includes("francais juridique")) {
        const czysta = surowa
            .replace(/^[A-ZŁŚĆŻŹŃ]{1,5}\s*-\s*/, "")
            .replace(/\s*\([^)]*\d+\/\d+\)\s*$/, "")
            .trim();
        return { przedmiot: czysta, kategoria: "lektorat" };
    }

    const dopasowanieAgh = surowa.match(/^([A-ZŁŚĆŻŹŃ]{1,5})\s*-\s*(.+)$/);
    if (dopasowanieAgh) {
        const skrot = dopasowanieAgh.at(1).toUpperCase();
        const czystaNazwa = dopasowanieAgh.at(2).trim()
            .replace(/\s*-\s*ćwiczenia$/i, "")
            .replace(/-\d+\s+godzin\s*-\s*\d+\s+semest\w*$/i, "");
        let kat = "inne";

        if (skrot === "W" || skrot === "WYK") kat = "wykład";
        else if (skrot === "CWA" || skrot === "CW" || skrot === "ĆW" || skrot === "ĆWA") kat = "ćwiczenia";
        else if (skrot === "CWP" || skrot === "ĆWP") kat = "ćwiczenia projektowe";
        else if (skrot === "CWL" || skrot === "L" || skrot === "LAB") kat = "laboratorium";
        else if (skrot === "K" || skrot === "KON" || skrot === "KONW") kat = "konwersatorium";
        else if (skrot === "LEK" || skrot === "LEKT" || skrot === "JO" || skrot === "KRS") kat = "lektorat";
        else if (skrot === "WF") kat = "WF";
        else if (skrot === "EGZ") kat = "egzamin";

        return { przedmiot: czystaNazwa, kategoria: kat };
    }

    let katUek = "inne";
    if (n.includes("(przen")) katUek = "odwołane";
    else if (n.includes("-el")) katUek = "wykład zdalny";
    else if (n.includes("(wyk")) katUek = "wykład";
    else if (n.includes("(ćw")) katUek = "ćwiczenia";
    else if (n.includes("(lab")) katUek = "laboratorium";
    else if (n.includes("(konw")) katUek = "konwersatorium";
    else if (n.includes("(lek")) katUek = "lektorat";
    else if (n.includes("(egz") || n.includes("- egzamin")) katUek = "egzamin";

    const czystaUek = surowa
        .replace(/\s*\([^)]*\d+\/\d+\)\s*$/, "")
        .replace(/\s*-\s*egzamin$/i, "")
        .trim();
    return { przedmiot: czystaUek, kategoria: katUek };
}

start();