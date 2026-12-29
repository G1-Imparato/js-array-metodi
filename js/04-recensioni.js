// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: creare due array
  Metodo: usero filter
  Restituisce: due array, uno con almeno 4 stelle e un altro con piu di 4 stelle

  STEPS
  1 - devo creare due array
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const Recensioni4Stelle = stelleRecensioni.filter((recensione) => recensione >= 4)
const Recensioni4StelleInSu = stelleRecensioni.filter((recensione) => recensione > 4)
const Recensioni5StelleInSu = stelleRecensioni.filter((recensione) => recensione > 5)

console.log(Recensioni4Stelle.length)
console.log(Recensioni4StelleInSu.length)
console.log(Recensioni5StelleInSu.length)

