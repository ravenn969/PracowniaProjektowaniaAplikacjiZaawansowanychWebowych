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
    render(): HTMLElement{
        const div = document.createElement("div");
        div.className = "lek";

        const opisLeku = document.createElement("label");
        opisLeku.textContent = "Nazwa: " + this.nazwa + "Ilosc: " + this.ilosc + "Data waznosci: " + this.dataWaznosci;
        div.appendChild(opisLeku);
        return div;
    }
}