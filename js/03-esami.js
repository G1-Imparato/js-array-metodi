// Traccia 03 · Il primo esame non superato
// La consegna è nel README, alla voce "03 · Il primo esame non superato".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiEsami = [24, 28, 17, 30, 15];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: trovare il prino voto inferiore a 18
  Metodo: userò find
  Restituisce: number (primo voto sotto 18)

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const PrimoEsameNoSuperato = votiEsami.find((voto) => voto < 18)
console.log(PrimoEsameNoSuperato)