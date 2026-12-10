export class Lek {
    id;
    nazwa;
    ilosc;
    dataWaznosci;
    constructor(id, nazwa, ilosc, dataWaznosci) {
        this.id = id;
        this.nazwa = nazwa;
        this.ilosc = ilosc;
        this.dataWaznosci = dataWaznosci;
    }
    render() {
        const div = document.createElement("div");
        div.className = "lek";
        const opisLeku = document.createElement("label");
        opisLeku.textContent = "Nazwa: " + this.nazwa + "Ilosc: " + this.ilosc + "Data waznosci: " + this.dataWaznosci;
        div.appendChild(opisLeku);
        return div;
    }
}
