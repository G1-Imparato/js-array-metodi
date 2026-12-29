// Bonus 2 · Lo scontrino con l'IVA
// La consegna è nel README, alla voce "Bonus 2 · Lo scontrino con l'IVA".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziSupermercato = [1.2, 3.5, 0.99, 12, 2.49];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: creo un array con i prezzi maggiorati del 22%
  Metodo: utilizzerò un map
  Restituisce: mi dara dei numeri

  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: creo una funzione per il totale
  Metodo: utilizzerò un reduce 
  Restituisce: mi darà la somma numerica
  
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: creo una funzione per stampare lo scontrino
  Metodo: utilizzerò un forEach
  Restituisce: mi darà una stringa
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"


//utilizzerò solamente funzioni generiche in questo blocco//

const PrezziMaggiorati = (ArrayPrezzi) => ArrayPrezzi.map((prezzo) => {
  return prezzo + (prezzo * 22) / 100;
});


const TotalePrezzi = (Prezzi) => Prezzi.reduce((prezzo, totaleprezzi) => {
  return totaleprezzi += prezzo
})


const StampaScotrino = (Prezzi, Totale) => {
  Prezzi.forEach((prezzo) => {
    console.log(`${prezzo.toFixed(2)}€ `)

  })
  console.log(`Totale: ${Totale} €`);
}



const PrezziConIva = PrezziMaggiorati(prezziSupermercato)
const TotalePrezziConIva = TotalePrezzi(PrezziConIva).toFixed(2)
StampaScotrino(PrezziConIva, TotalePrezziConIva)
