// Bonus 1 · Città di più parole
// La consegna è nel README, alla voce "Bonus 1 · Città di più parole".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const elencoCitta = ['Roma', 'New York', 'Milano', 'Los Angeles', 'Napoli'];
const Prova = [`Bari`, `Roma`]
/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: sapere se ce almeno una citta con piu parole, es new york
  Metodo: usero un some
  Restituisce: true o false

  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: un array con le citta con piu parole.
  Metodo: usero un filter con includes
  Restituisce: un array
  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"


const AlmenoUnaCittaConSpazi = elencoCitta.some((citta) => citta.includes(" "))
console.log(AlmenoUnaCittaConSpazi)




const CittaConSpazi = (array) => array.filter((oggetto) => oggetto.includes(" "))

console.log(CittaConSpazi(Prova))
console.log(CittaConSpazi(elencoCitta))
