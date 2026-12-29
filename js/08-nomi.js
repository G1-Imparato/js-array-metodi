// Traccia 08 · Nomi da 3 a 5 lettere
// La consegna è nel README, alla voce "08 · Nomi da 3 a 5 lettere".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const nomiIscritti = ['Al', 'Ugo', 'Marta', 'Federico', 'Lia', 'Giovanni', 'Elena', 'Bo', `Bellatrix`, `Mia`];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: creare un array con solo i nomi con 3/5 lettere
  Metodo: uso un filter su nomiIscritti
  Restituisce: mi darà un array con i nomi filtarti

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
/*
const NomiPerIlBadge = nomiIscritti.filter((nome) => nome.length >= 3 && nome.length <= 5)
console.log(NomiPerIlBadge)
*/

const NomiPerIlBadge = (Nomi) => Nomi.filter((nome) => nome.length >= 3 && nome.length <= 5)
console.log(NomiPerIlBadge(nomiIscritti))