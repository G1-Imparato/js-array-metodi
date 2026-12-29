// Traccia 06 · Sotto zero
// La consegna è nel README, alla voce "06 · Sotto zero".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const temperatureMedie = [3.5, 1.2, -0.8, 2.1, 4, -2.3, 0.5];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: vedere se almeno una delle temperature è sotto 0
  Metodo: userò some
  Restituisce: booleano

 QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: voglio contare quanti gradi sotto 0 ci sono, acumolo
  Metodo: userò forEach
  Restituisce: un numero

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const AlmenoUnoSottoZero = ((temperature) => temperature.some((gradi) => gradi < 0))

/*
let GiorniSottoZero = 0
const QuantiSottoZero = temperatureMedie.forEach((grado) => {
  if (grado < 0) {
    GiorniSottoZero++
  }
})
  */


const QuantiSottoZero = (temperature) => {
  let GiorniSottoZero = 0
  temperature.forEach((temp) => {
    if (temp < 0) {
      GiorniSottoZero++
    }
  });
  return GiorniSottoZero
}


console.log(QuantiSottoZero(temperatureMedie))
console.log(AlmenoUnoSottoZero(temperatureMedie))