import {crearDeck, requestCard, revealCard, 
  dealer, stand, rules,} from './helpers/index.js'

//start functions of dealer
const dealerFunctions = dealer()
//end functions of dealer

const tableP1 = document.getElementById('jugador-cartas');

const tableC = document.getElementById('computer-cartas');

let counterPlayer = document.getElementById('countPlayer');

let countComputer = document.getElementById('countComputer');

const deck = crearDeck(); 

//First card of the machine
document.addEventListener('DOMContentLoaded', function(){
    revealCard('card2Computer', deck, countComputer);    
});

 document.addEventListener('click', function(e) {
  if (e.target.id === 'cardPlayer' || e.target.id === 'card2Player' ) 
    {
    revealCard(e.target.id, deck, counterPlayer);
  if (!e.target.src.includes('A')) {
      e.target.style.pointerEvents = 'none';
    }};
  });

document.getElementById('requestCard').addEventListener('click', function(){
    requestCard(deck, tableP1, counterPlayer);
});

document.getElementById('newGameBtn').addEventListener('click', function(){
    dealerFunctions.newGame();
});

document.getElementById('standBtn').addEventListener('click', function(){
  stand(deck, tableC, counterPlayer,countComputer);
});

document.getElementById('rulesBtn').addEventListener('click', function(){
  rules();
})