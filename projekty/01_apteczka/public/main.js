import { Lek } from "./models/Lek.js";
const nazwaInput = document.querySelector("#nazwaInput");
const iloscInput = document.querySelector("#iloscInput");
const dataInput = document.querySelector("#dataInput");
const dodajButton = document.querySelector("#dodajButton");
const listaLekow = document.querySelector("#listaLekow");
let licznik = 1;
let leki = [];
dodajButton?.addEventListener("click", (e) => {
    if (!nazwaInput || !iloscInput || !dataInput) {
        return;
    }
    const nazwa = nazwaInput.value;
    const ilosc = Number(iloscInput.value);
    const data = dataInput.value;
    const lek = new Lek(licznik, nazwa, ilosc, data);
    leki.push(lek);
    licznik++;
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";
    listaLekow.appendChild(lek.render());
});
