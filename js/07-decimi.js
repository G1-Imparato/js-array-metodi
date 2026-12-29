// Traccia 07 · Da trentesimi a decimi
// La consegna è nel README, alla voce "07 · Da trentesimi a decimi".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiTrentesimi = [18, 24, 27, 30, 21, 15, 3];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: l'array votiDecimi → [6, 8, 9, 10, 7];
  Metodo: uso un map
  Restituisce: il numero in trendesimi in decimi

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const VotiDecimi = votiTrentesimi.map((voto) => (voto / 30) * 10)
console.log(VotiDecimi)
