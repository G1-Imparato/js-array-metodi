// Traccia 10 · Le ore in minuti
// La consegna è nel README, alla voce "10 · Le ore in minuti".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniSettimana = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'];
const oreLavorate = [8, 7.5, 9, 6, 8.25];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: un array che mi da le orelavorate in minuti
  Metodo: con il metodo map
  Restituisce: un array di numeri

  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: stampare i minuti con il rispettivo giotno es: lunedi 480 minuti ecc
  Metodo: usero un forEach
  Restituisce: una stringa

    QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: il totale dei minuti lavprati es: 2325 minuti
  Metodo: usero un forEach
  Restituisce: numero


  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const MinutiLavorati = oreLavorate.map((ora) => (ora * 60))
console.log(MinutiLavorati)  //[ 480, 450, 540, 360, 495 ]


let MinutiTotali = 0
const GiornoMinuti = MinutiLavorati.forEach((minuti, indice) => {
  MinutiTotali += minuti
  console.log(`${giorniSettimana[indice]} ${minuti}`)
})
console.log(`${MinutiTotali}`)