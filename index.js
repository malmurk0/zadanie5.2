/*
kod działa prawidłowo ale żeby pętla była niewskończona można popełnic takie błędy jak te:

Błąd1;let sum = 0;

let number = 1;



while (number = 100) {   !!!! wystarczy nie dać znaku mniejszości co spowoduje nie możliwe zakończenie pętli

 if (number % 2 === 0) {

  sum += number;

 }
 number++;

}

console.log(`Suma liczb parzystych od 1 do 100: ${sum}`);


Błąd 2:
let sum = 0;

let number = 1;



while (number <= 100) {

    if (number % 2 === 0) {

        sum += number;

    }

    sum++;   !!!! Wystarczy zrobić głupi błąd taki jak ten czyli zamiast number++ jest sum++ co powoduje nie możliwe zakończenie pętli

}



console.log(`Suma liczb parzystych od 1 do 100: ${sum}`);
Bląd 3:
let sum = 0;

let number = 1;



while (number = 100) {

    if (number % 2 === 0) {

        sum += number;

    }

   sum++;

}



console.log(`Suma liczb parzystych od 1 do 100: ${sum}`);


Powyżej też mamy pętle która się nie kończy bo zostały popełnione dwa błędy które to powodują
 */
