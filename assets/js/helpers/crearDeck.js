/*
2C = Two of Clubs
2D = Two of Diamonds
2H = Two of Hearts
2S = Two of Spades
*/

let special = ['A', 'J', 'Q', 'K'];
let types = ['C', 'D', 'H', 'S'];
let deck = [];

export const crearDeck = () =>{

for(let i= 2; i < 11; i++){
    for(let type of types){
        deck.push(i + type );
    };
};

for(let type of types){
    for(let s of special){
        deck.push(s+type)
    }}

deck = _.shuffle(deck);

return deck;

};