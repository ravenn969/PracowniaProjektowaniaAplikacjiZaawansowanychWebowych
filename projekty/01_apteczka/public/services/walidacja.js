export function walidujLek(nazwa, ilosc, data) {
    let blad = "";
    if (nazwa.trim().length === 0) {
        blad = "Wypełnij pole nazwa";
        return blad;
    }
    ;
    if (Number.isInteger(Number(ilosc))) {
        if (Number(ilosc) < 1 || Number(ilosc) > 1000) {
            blad = "Niepoprawna ilość";
            return blad;
        }
    }
    if (data.trim().length === 0) {
        blad = "Wypełnij pole data";
        return blad;
    }
    return null;
}
