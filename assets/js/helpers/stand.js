import { revealCard, whoWin } from "./index.js";

        export const stand = (deck, tableC, countPlayer, countComp) => {

            revealCard('cardComputer', deck, countComp);

        while (parseInt(countComp.textContent) < 21 && deck.length > 0 ) {
            let requestCardC = deck.pop();
            let createNewCardC = document.createElement('img');
            createNewCardC.src = `assets/cartas/${requestCardC}.png`;
            createNewCardC.className = 'carta';
            tableC.appendChild(createNewCardC);

            let getFirstCharC = requestCardC[0];

            if(createNewCardC.src.includes('A') && countComp.textContent <= 10 ){
                let currentValueC = parseInt(countComp.textContent);
                currentValueC += 10;
                countComp.textContent = currentValueC; 
            }
            else if(createNewCardC.src.includes('A') && countComp.textContent > 10){
                let currentValueC = parseInt(countComp.textContent);
                currentValueC += 1;
                countComp.textContent = currentValueC;
            }
            else if(getFirstCharC == '1'|| getFirstCharC == 'J' || getFirstCharC == 'Q' || getFirstCharC == 'K'){
                let currentValueC = parseInt(countComp.textContent);
                currentValueC += 10;
                countComp.textContent = currentValueC;
            }
            else{
                let currentValueC = parseInt(countComp.textContent);
                currentValueC += parseInt(getFirstCharC) 
                countComp.textContent = currentValueC;
            }

            whoWin(countPlayer,countComp);
} 
    }