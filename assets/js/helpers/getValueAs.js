export const getValueAs = (e, counter) =>{
    Swal.fire({
        title: 'Choose the value of the Ace',
        input: 'select',
        inputOptions: {
            1: '1',
            11: '11',
        },
        showCancelButton: true,
    }).then((result) => {
        if(result.isConfirmed && result.value){
            // Obtener el valor actual del counter desde el DOM
            let currentCounter = parseInt(counter.textContent);
            
            // Restar el valor anterior del As
            currentCounter -= parseInt(e.target.dataset.value);
            
            // Actualizar el dataset con el nuevo valor
            e.target.dataset.value = parseInt(result.value);
            
            // Sumar el nuevo valor
            currentCounter += parseInt(result.value);
            
            // Actualizar el DOM
            counter.textContent = currentCounter;
        };
    });   
};