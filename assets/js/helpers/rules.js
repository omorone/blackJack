export const rules = () =>{
    console.log('rules');
    Swal.fire({
        title: "<strong>How to Not Lose Your Shirt: <u>Blackjack</u></strong>",
        icon: "info",
        html: `
            <ol> 
            <li>Shoot for 21 points. Get close, but don't go over!</li>
            <li>That Ace card? It's a shapeshifter - counts as 1 OR 11 (you pick!)</li>
            <li>Cross the 21-point line and boom 💣 - instant loss. The machine does a victory dance.</li>
            <li>Rage quit? Never! Just hit "New Game" and give it another shot. Play forever if you want!</li>
            <li>Face cards (Jack, Queen, King) = 10 points each</li>
        </ol>
        `,
        showCloseButton: true,
        focusConfirm: false,
        confirmButtonText: `
            <i class="fa fa-thumbs-up"></i> Great!
        `,
        confirmButtonAriaLabel: "Thumbs up, great!",
        });
}