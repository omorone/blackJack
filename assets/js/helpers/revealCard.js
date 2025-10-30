import {getValueAs} from './getValueAs.js';

export const revealCard = (cardId, deck, counter) => {
    let randomCard = deck.pop();
    let imgCard = document.getElementById(cardId);
    imgCard.src = `assets/cartas/${randomCard}.png`;

    imgCard.dataset.value = 0;
    
    let getFirstChar = randomCard[0];
    let currentValue = parseInt(counter.textContent);

    if(getFirstChar == '1' || getFirstChar == 'J' || getFirstChar == 'Q' || getFirstChar == 'K'){
        //let currentValue = parseInt(counter.textContent);
        currentValue += 10;
        counter.textContent = currentValue;

        
    }
    else if(getFirstChar == 'A'){    
        
        Swal.fire({
        title: "Lucky you! An Ace appeared! ♠️",
        text: "Tap the card to pick: 1 or 11 points?.",
        imageUrl: "assets/aceImage.jpeg",
        imageWidth: 400,
        imageHeight: 200,
        imageAlt: "Custom image",
        showConfirmButton: false,
        timer: 1500,
        });

        //let currentValue = parseInt(counter.textContent);
        currentValue += 0;
        counter.textContent = currentValue;

        imgCard.addEventListener('click', function(e){
            getValueAs(e, counter);
            e.stopPropagation();
        })
    }
    else{
        let currentValue = parseInt(counter.textContent);
        currentValue += parseInt(getFirstChar);
        counter.textContent = currentValue;
    }

    if(counter.textContent > 21){
            
        Swal.fire({
            position: "top-right",
            icon: "error",
            title: "You lost, nice try 🎰 💔",
            showConfirmButton: false,
            timer: 2000
        });

        setTimeout(() => {
            window.location.reload();
            }, 2000);

        }
}