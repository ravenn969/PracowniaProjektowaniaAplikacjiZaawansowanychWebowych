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
        div.textContent = "Nazwa: " + this.nazwa + " ilość: " + this.ilosc + " data: " + this.dataWaznosci;
        return div;
    }
}
