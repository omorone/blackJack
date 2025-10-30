export const dealer = () =>{
    
const newGame = () => {
    Swal.fire({
        title: "Time to shuffle up and deal with your choices! 🎲",
        showDenyButton: true,
        showCancelButton: true,
         confirmButtonText: "Yes",
        denyButtonText: `No`
        }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
             window.location.reload();
        }; 
});

};

return{
    newGame,
}};