/**
 * Plik: src/main.ts
 * Opis: Główny plik aplikacji odpowiedzialny za obsługę formularza
 * oraz zarządzanie listą leków.
 * Etap: 3
 */
import { Lek } from "./models/Lek.js";
import { walidujLek } from "./services/walidacja.js";
const nazwaInput = document.querySelector("#nazwaInput");
const iloscInput = document.querySelector("#iloscInput");
const dataInput = document.querySelector("#dataInput");
const dodajButton = document.querySelector("#dodajButton");
const listaLekow = document.querySelector("#listaLekow");
const lblKomunikat = document.querySelector("#lblKomunikat");
const komunikat = document.querySelector("#komunikat");
const leki = [];
let id = 1;
// Ukrycie komunikatu o błędzie podczas uruchamiania aplikacji.
komunikat.style.display = "none";
// Obsługa kliknięcia przycisku dodawania leku.
dodajButton?.addEventListener("click", (event) => {
    if (!nazwaInput || !iloscInput || !dataInput) {
        return;
    }
    const nazwa = nazwaInput?.value.trim();
    const ilosc = Number(iloscInput?.value);
    const data = dataInput?.value;
    // Sprawdzenie poprawności danych formularza.
    const walidacjaKomunikat = walidujLek(nazwa, String(ilosc), data);
    // Wyświetlenie komunikatu i przerwanie dodawania w przypadku błędu.
    if (walidacjaKomunikat) {
        lblKomunikat.textContent = walidacjaKomunikat;
        komunikat.style.display = "block";
        return;
    }
    // Obsługa usuwania leku z listy po kliknięciu przycisku Usuń.
    listaLekow?.addEventListener("click", (event) => {
        const target = event.target;
        if (target.classList.contains("usun-btn")) {
            const idLeku = Number(target.getAttribute("data-id"));
            // Wyszukanie leku w tablicy na podstawie jego identyfikatora.
            const index = leki.findIndex(lek => lek.id === idLeku);
            // Usunięcie leku z tablicy, jeśli został znaleziony.
            if (index !== -1) {
                leki.splice(index, 1);
            }
            target.parentElement?.remove();
        }
    });
    // Utworzenie nowego obiektu klasy Lek.
    const nowyLek = new Lek(id, String(nazwa), ilosc, String(data));
    // Dodanie leku do tablicy oraz wyświetlenie go na stronie.
    leki.push(nowyLek);
    listaLekow?.appendChild(nowyLek.render());
    // Wyczyszczenie pól formularza po dodaniu leku.
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
    id++;
});
