export const whoWin = (countPlayer, countComp) => {
    
    let parsCountPl = parseInt(countPlayer.textContent);
    let parsCountCo = parseInt(countComp.textContent);

    // Player busts (over 21)
    if(parsCountPl > 21){
        Swal.fire({
            position: "top-right",
            icon: "error",
            title: "You lost, nice try 🎰 💔",
            showConfirmButton: false,
            timer: 2500
        });
        
        setTimeout(() => {
            window.location.reload();
            }, 2500);

    }

     // Computer wins (higher score without busting)
    else if(parsCountCo > parsCountPl && parsCountCo <= 21){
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

    // Computer busts or player has higher score
    else if(parsCountCo > 21 || (parsCountPl > parsCountCo && parsCountPl <= 21)){
        Swal.fire({
            position: "top-right",
            icon: "success",
            title: "You won! The house always loses... sometimes! 🎉🎰",
            showConfirmButton: false,
            timer: 2500
        });
        confetti();
        setTimeout(() => {
            window.location.reload();
            }, 2500);
    }
   
 
    else if(parsCountPl === parsCountCo){
        Swal.fire({
            position: "center",
            icon: "info",
            title: "It's a tie! Push! 🤝",
            showConfirmButton: false,
            timer: 2000
        });
        setTimeout(() => {
            window.location.reload();
            }, 2000);
            
        }
};
