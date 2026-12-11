/**
 * Plik: services/walidacja.ts
 * Opis: Zawiera funkcję sprawdzającą poprawność danych
 * wprowadzonych przez użytkownika podczas dodawania leku.
 * Etap: 3
 */

export function walidujLek(nazwa: string, ilosc: string, data: string): string | null{
    let blad = "";
     // Sprawdzenie, czy nazwa leku nie jest pusta.
    if(nazwa.trim().length === 0){
        blad = "Wypełnij pole nazwa";
        return blad;

    };
     // Sprawdzenie, czy ilość jest liczbą całkowitą z zakresu od 1 do 1000.
    if(Number.isInteger(Number(ilosc))){
        if(Number(ilosc) < 1 || Number(ilosc) > 1000){
            blad = "Niepoprawna ilość";
            return blad;
        }
    }
    // Sprawdzenie, czy została podana data ważności.
    if(data.trim().length === 0){
        blad = "Wypełnij pole data"
        return blad;
    }
    return null;
}