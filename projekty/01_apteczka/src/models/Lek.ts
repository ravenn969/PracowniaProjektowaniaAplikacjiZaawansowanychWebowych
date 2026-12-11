/**
 * Plik: models/Lek.ts
 * Opis: Definiuje klasę Lek przechowującą dane leku,
 * wyświetlającą jego informacje oraz określającą status ważności.
 * Etap: 3
 */

export class Lek{
    id: number;
    nazwa: string;
    ilosc: number;
    dataWaznosci: string;

    constructor(id:number, nazwa: string, ilosc: number, dataWaznosci: string){
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }
    // Tworzy element HTML wyświetlający informacje o leku, jego status i przycisk usuwania.
    render(): HTMLElement{
        const div = document.createElement("div");
        div.className = "lek";
        const plakietka = document.createElement("span");
        plakietka.className = "status";
        plakietka.textContent = this.status(new Date());
        plakietka.classList.add("badge", this.kolorStatusu(new Date()));
        plakietka.style.fontSize = "medium";
        const opisLeku = document.createElement("label");
        opisLeku.textContent = "Nazwa: " + this.nazwa + " Ilosc: " + this.ilosc + " Data waznosci: " + this.dataWaznosci;
        const przyciskUsun = document.createElement("button");
        przyciskUsun.setAttribute("data-id", this.id.toString());
        przyciskUsun.className = "usun-btn";
        przyciskUsun.classList.add("btn", "bg-danger");
        przyciskUsun.textContent = "Usuń"
        div.appendChild(opisLeku);
        div.appendChild(plakietka);
        div.appendChild(przyciskUsun);
        return div;
    }
     // Określa status leku na podstawie liczby dni pozostałych do końca ważności.
     status(dzis: Date){
        const data = new Date(this.dataWaznosci);
        dzis.setHours(0, 0, 0, 0);
        data.setHours(0, 0, 0, 0);
        const dni = (data.getTime() - dzis.getTime()) / 86400000;
        if(data < dzis){
            return "przeterminowany"
        }
        if(dni <= 30 && dni >= 0){
            return "konczy-sie";
        }
        return " ok";
     }
      // Dobiera kolor plakietki w zależności od statusu ważności leku.
    kolorStatusu(dzis: Date): string {
        const status = this.status(dzis);

        if (status === "przeterminowany") {
            return "bg-danger";
        }

        if (status === "konczy-sie") {
            return "bg-warning";
        }

        return "bg-success";
    }
}