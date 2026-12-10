import { Lek } from "./models/Lek.js";
import { walidujLek } from "./services/walidacja.js";

const nazwaInput: HTMLInputElement | null = document.querySelector("#nazwaInput");
const iloscInput: HTMLInputElement | null = document.querySelector("#iloscInput");
const dataInput: HTMLInputElement | null = document.querySelector("#dataInput");
const dodajButton: HTMLButtonElement | null = document.querySelector("#dodajButton");
const listaLekow: HTMLDivElement | null = document.querySelector("#listaLekow");
const lblKomunikat: HTMLLabelElement | null = document.querySelector("#lblKomunikat")!;


const leki: Lek[] = [];
let id = 1;

dodajButton?.addEventListener("click",(event) => {
    if(!nazwaInput || !iloscInput || !dataInput){return; }
    const nazwa = nazwaInput?.value.trim();
    const ilosc = Number(iloscInput?.value);
    const data = dataInput?.value;
    const walidacjaKomunikat = walidujLek(nazwa, String(ilosc), data);
    if(walidacjaKomunikat){
        lblKomunikat.textContent = walidacjaKomunikat;
        return ;
    }
    const nowyLek = new Lek(id,String(nazwa),ilosc,String(data));

    leki.push(nowyLek);
    listaLekow?.appendChild(nowyLek.render());
    nazwaInput.value = "";
    iloscInput.value = "";
    dataInput.value = "";

});
