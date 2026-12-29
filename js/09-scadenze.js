// Traccia 09 · Il documento che scade
// La consegna è nel README, alla voce "09 · Il documento che scade".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniAllaScadenza = [30, 12, 5, 60, 2];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: stampare quanti giorni mancano alla scadenza es
  Metodo: userò un forEach
  Restituisce: stampera una frase finale es: Il documento 3 scade tra 5 giorni"

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

const EtichettaAllaScadenza = (Giorni) => Giorni.forEach((giorno, indice) => {
  console.log(`Il documento ${indice + 1} scade tra ${giorno} giorni`)
})

const QuantiInScadenza = (Giorni) => Giorni.filter((giorno) => giorno <= 7).length

const PrimoDocumentoInScadenza = giorniAllaScadenza.find((giorno) => giorno <= 7)


EtichettaAllaScadenza(giorniAllaScadenza)
console.log(QuantiInScadenza(giorniAllaScadenza))
console.log(PrimoDocumentoInScadenza)