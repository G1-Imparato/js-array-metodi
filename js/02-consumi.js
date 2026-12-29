// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: stampare il giorno con il rispettivo kwh
  Metodo: userò forEach
  Restituisce: una stringa

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

consumiKwh.forEach((consumo, indice) => {
  if (consumo > sogliaAllarme) {
    console.warn(`Soglia superata!`)
  }
  else {
    console.log(`Giorno ${indice + 1} ${consumo} kwh`)
  }
})
