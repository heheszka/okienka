const planyZnajomych = [
    {
        imie: "Ola",
        kierunek: "Finanse i rachunkowość",
        uczelnia: "uek",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "18:30",
                koniec: "20:00",
                przedmiot: "Podstawy prawa",
                sala: "Bibl. 440",
                kategoria: "ćwiczenia",
                tydzien: "nieparzysty"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Matematyka",
                sala: "Teams",
                kategoria: "wykład zdalny",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Rachunkowość",
                sala: "Teams",
                kategoria: "wykład zdalny",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Podstawy ekonomii środowiska",
                sala: "Paw.A 117",
                kategoria: "ćwiczenia",
                tydzien: "nieparzysty"
            },
            {
                dzien: 3,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Rachunkowość",
                sala: "Paw.F 616",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Finanse",
                sala: "Paw.F 307",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Matematyka",
                sala: "Paw.F 515",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Mikroekonomia",
                sala: "Paw.C sala C",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Rachunkowość / Finanse",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Podstawy prawa",
                sala: "Teams",
                kategoria: "wykład zdalny",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Finanse",
                sala: "Teams",
                kategoria: "wykład zdalny",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Podstawy ekonomii środowiska",
                sala: "Teams",
                kategoria: "wykład zdalny",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Lena",
        kierunek: "Fizyka techniczna",
        uczelnia: "agh",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "13:15",
                koniec: "15:30",
                przedmiot: "Fizyka",
                kategoria: "laboratorium",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "18:30",
                koniec: "20:00",
                przedmiot: "Statystyka matematyczna",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "08:00",
                koniec: "10:15",
                przedmiot: "Matematyka",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Wstęp do fizyki kwantowej",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "11:15",
                przedmiot: "Statystyka matematyczna",
                kategoria: "ćwiczenia projektowe",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Python",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "18:30",
                koniec: "20:00",
                przedmiot: "Współczesny",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "10:30",
                koniec: "12:45",
                przedmiot: "Python",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Statystyka matematyczna",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Matematyka",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "11:30",
                koniec: "13:45",
                przedmiot: "Wstęp do fizyki kwantowej",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Natala",
        kierunek: "Informatyka społeczna",
        uczelnia: "agh",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Probablistyka",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Probablistyka",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Interfejsy",
                kategoria: "wykład",
                tydzien: "parzysty"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "07:00",
                koniec: "09:15",
                przedmiot: "Francuski",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Środowisko R w badaniach socjologicznych",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Smart community, smart city",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "15:45",
                koniec: "17:15",
                przedmiot: "Studia nad przyszłościami",
                kategoria: "konwersatorium",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Społeczeństwo sieci",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Bazy danych",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "14:00",
                koniec: "16:00",
                przedmiot: "Praca",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "18:30",
                koniec: "20:00",
                przedmiot: "Interfejsy",
                kategoria: "ćwiczenia",
                tydzien: "parzysty"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Współczesne technologie AI",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "12:15",
                koniec: "15:45",
                przedmiot: "Praca",
                kategoria: "inne",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Klara",
        kierunek: "Ekonomia",
        uczelnia: "uj",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Technologie informacyjne",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Matematyka zaawansowana",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Niemiecki",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Socjologia organizacji",
                kategoria: "konwersatorium",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Mikroekonomia",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Mikroekonomia",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Podstawy zarządzania przedsiębiorstwem",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Podstawy psychologii",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Matematyka zaawansowana",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Niemiecki",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Podstawy zarządzania przedsiębiorstwem",
                kategoria: "ćwiczenia",
                tydzien: "nieparzysty"
            },
            {
                dzien: 4,
                start: "13:15",
                koniec: "15:30",
                przedmiot: "Historia gospodarcza",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Podstawy prawa gospodarczego",
                kategoria: "wykład",
                tydzien: "wszystkie"
            }
        ]
    },
        {
        imie: "Jagoda",
        kierunek: "Architektura",
        uczelnia: "pk",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "12:45",
                koniec: "14:15",
                przedmiot: "Teoria proj. arch. - urban. - zasady proj",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "14:30",
                koniec: "16:00",
                przedmiot: "Teoria proj. arch. - urban. - warunki proj",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "16:15",
                koniec: "17:45",
                przedmiot: "Francuski",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "08:15",
                koniec: "10:30",
                przedmiot: "Ruralistyka",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "10:45",
                koniec: "12:15",
                przedmiot: "Budownictwo",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "13:00",
                koniec: "16:45",
                przedmiot: "Projekt 3A willa",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Zintegrowane narzędzia prez. arch., rysunek",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Bud. ogólne i fiz. bud.",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "12:30",
                koniec: "14:45",
                przedmiot: "Ruralistyka",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Projekt 3A willa",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "16:30",
                koniec: "18:45",
                przedmiot: "Projekt. wnętrz",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            }
        ]
    },
        {
        imie: "Nina",
        kierunek: "Prawo",
        uczelnia: "uj",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "09:45",
                koniec: "12:00",
                przedmiot: "Prawo ustrojowe UE",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "14:30",
                koniec: "17:30",
                przedmiot: "Introduction au droit francais",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "18:30",
                koniec: "20:00",
                przedmiot: "Francais juridique",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "20:30",
                koniec: "22:00",
                przedmiot: "Heelsy",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Prawo ustrojowe UE",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "11:15",
                koniec: "14:45",
                przedmiot: "Prawo cywilne",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "14:30",
                koniec: "17:30",
                przedmiot: "Introduction au droit francais",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "16:00",
                koniec: "18:15",
                przedmiot: "Prawo cywilne",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Prawo administracyjne",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Prawo administracyjne",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "12:30",
                koniec: "14:45",
                przedmiot: "Prawo ochrony środowiska w Polsce i w UE",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "14:30",
                koniec: "17:30",
                przedmiot: "Introduction au droit francais",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "16:00",
                koniec: "18:15",
                przedmiot: "Prawo cywilne",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "20:30",
                koniec: "22:00",
                przedmiot: "Kabaret",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Prawo ochrony środowiska w Polsce i w UE",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "14:30",
                koniec: "17:30",
                przedmiot: "Introduction au droit francais",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "18:30",
                koniec: "20:00",
                przedmiot: "Francais juridique",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "20:30",
                koniec: "23:00",
                przedmiot: "Kabaret",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "14:30",
                koniec: "17:30",
                przedmiot: "Introduction au droit francais",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "20:00",
                koniec: "21:30",
                przedmiot: "Kabaret",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Sobota (6)
            {
                dzien: 6,
                start: "20:00",
                koniec: "21:30",
                przedmiot: "Kabaret",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Niedziela (0)
            {
                dzien: 0,
                start: "20:00",
                koniec: "21:30",
                przedmiot: "Kabaret",
                kategoria: "inne",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Magda",
        kierunek: "Psychologia",
        uczelnia: "uj",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1, // 1 = Poniedziałek, 2 = Wtorek, 3 = Środa, 4 = Czwartek, 5 = Piątek
                start: "11:30",
                koniec: "13:00",
                przedmiot: "English for Psychology",
                sala: "134, bud. Ing3-WCH",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Osobowość",
                sala: "0.04, bud. Ing6",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Psychologia społeczna II",
                sala: "6.01, bud. Ing6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Różnice indywidualne",
                sala: "6.01, bud. Ing6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Różnice indywidualne",
                sala: "1.09, bud. Ing6",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Psychologia rozwoju",
                sala: "6.01, bud. Ing6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Pomiar w psychologii I",
                sala: "6.01, bud. Ing6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "08:45",
                koniec: "10:15",
                przedmiot: "English for Psychology",
                sala: "134, bud. Ing3-WCH",
                kategoria: "lektorat",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Psychologia rozwoju",
                sala: "0.04, bud. Ing6",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Pomiar w psychologii I",
                sala: "0.03, bud. Ing6",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Psychologia społeczna II",
                sala: "0.04, bud. Ing6",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Kuba",
        kierunek: "Teleinformatyka",
        uczelnia: "agh",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Wprowadzenie do sieci Internet",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Algebra",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Podstawy informatyki",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "08:00",
                koniec: "10:15",
                przedmiot: "Analiza matematyczna",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "12:30",
                koniec: "14:00",
                przedmiot: "WF",
                kategoria: "WF",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Architektura komputerów i systemy operacyjne",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Podstawy informatyki",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Wprowadzenie do sieci Internet",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Podstawy telekomunikacji",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Architektura komputerów i systemy operacyjne",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Analiza matematyczna",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Podstawy telekomunikacji",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Algebra",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Analiza matematyczna",
                kategoria: "wykład",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Wojtek",
        kierunek: "Automatyka i robotyka",
        uczelnia: "agh",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Analiza matematyczna",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Eksploracja danych",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Eksploracja danych",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "16:45",
                koniec: "18:30",
                przedmiot: "Fizyka",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Wtorek (2)
            {
                dzien: 2,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Wstęp do informatyki",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Analiza matematyczna",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Projektowanie konstrukcji z rysunkiem",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 2,
                start: "16:45",
                koniec: "18:15",
                przedmiot: "Wstęp do informatyki",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Środa (3)
            {
                dzien: 3,
                start: "09:30",
                koniec: "11:00",
                przedmiot: "WF",
                kategoria: "WF",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Analiza matematyczna",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Fizyka",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Wprowadzenie do automatyki i robotyki",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Projektowanie konstrukcji z rysunkiem",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Algebra liniowa",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 5,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Algebra liniowa",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            }
        ]
    },
    {
        imie: "Szymon",
        kierunek: "Teleinformatyka",
        uczelnia: "agh",
        zajecia: [
            // Poniedziałek (1)
            {
                dzien: 1,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Wprowadzenie do sieci Internet",
                sala: "201, bud. D6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Podstawy informatyki",
                sala: "302, bud. D6",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Algebra",
                sala: "1.09, bud. C7",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Wprowadzenie do sieci Internet",
                sala: "111, bud. B9",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 1,
                start: "17:00",
                koniec: "18:30",
                przedmiot: "AZS szermierka",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Wtorek (2) - brak zajęć
            // Środa (3)
            {
                dzien: 3,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Architektura komputerów i systemy operacyjne",
                sala: "201, bud. D6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Podstawy informatyki",
                sala: "201, bud. D6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Podstawy telekomunikacji",
                sala: "011, bud. B9",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 3,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Architektura komputerów i systemy operacyjne",
                sala: "102, bud. B9",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            // Czwartek (4)
            {
                dzien: 4,
                start: "08:00",
                koniec: "09:30",
                przedmiot: "Analiza matematyczna",
                sala: "1, bud. D5",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "09:45",
                koniec: "11:15",
                przedmiot: "Podstawy telekomunikacji",
                sala: "201, bud. D6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "11:30",
                koniec: "13:00",
                przedmiot: "Algebra",
                sala: "1.9, bud. B7",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "13:15",
                koniec: "14:45",
                przedmiot: "Analiza matematyczna",
                sala: "012, bud. B9",
                kategoria: "ćwiczenia",
                tydzien: "wszystkie"
            },
            {
                dzien: 4,
                start: "15:00",
                koniec: "16:30",
                przedmiot: "Analiza matematyczna",
                sala: "201, bud. D6",
                kategoria: "wykład",
                tydzien: "wszystkie"
            },
            // Piątek (5)
            {
                dzien: 5,
                start: "18:00",
                koniec: "22:00",
                przedmiot: "sesja RPG",
                sala: "Discord",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Sobota (6)
            {
                dzien: 6,
                start: "18:00",
                koniec: "20:00",
                przedmiot: "korki z matmy",
                sala: "Discord",
                kategoria: "inne",
                tydzien: "wszystkie"
            },
            // Niedziela (0)
            {
                dzien: 0,
                start: "18:00",
                koniec: "22:00",
                przedmiot: "sesja RPG",
                sala: "Discord",
                kategoria: "inne",
                tydzien: "wszystkie"
            }
        ]
    }


];
