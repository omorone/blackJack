import {getValueAs} from './getValueAs.js';

export const requestCard = (deck, tableP1, counterPlayer) =>{
    let requestRandomCard = deck.pop();
    let createNewCard = document.createElement('img');
    createNewCard.src = `assets/cartas/${requestRandomCard}.png`
    createNewCard.className = 'carta';
    createNewCard.dataset.value = 0;
    tableP1.appendChild(createNewCard);
    let getFirstChar = requestRandomCard[0];
    
    if(getFirstChar == 'A'){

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

        if(createNewCard.src.includes('A')){
            createNewCard.addEventListener('click', function(e){
                getValueAs(e, counterPlayer);
            });
        };
    }
    else if(getFirstChar == '1'|| getFirstChar == 'J' || getFirstChar == 'Q' || getFirstChar == 'K'){
        let currentValue = parseInt(counterPlayer.textContent);
        currentValue += 10;
        counterPlayer.textContent = currentValue;
    }
    else{
        let currentValue = parseInt(counterPlayer.textContent);
        currentValue += parseInt(getFirstChar);
        counterPlayer.textContent = currentValue;
    }
    
    if(parseInt(counterPlayer.textContent) > 20){
        Swal.fire({
            position: "center",
            icon: "error",
            title: "Oops! Over 21 means game over! 🚫🎰",
            showConfirmButton: false,
            timer: 2000
        });
        setTimeout(() => {
            window.location.reload();
            }, 2000);
    }
}