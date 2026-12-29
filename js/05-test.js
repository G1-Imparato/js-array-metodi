// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: creare un array tuttisuperati per vedere se esiti test da tutti true
  Metodo: userò every
  Restituisce: true o false

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const TuttiSuperati = esitiTest.every((test) => test === true)
console.log(TuttiSuperati)

const EsitoFinale = esitiTest.some((esito) => esito === false)
console.log(EsitoFinale)