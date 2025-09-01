


const btnEnviar = document.getElementById('btnEnviar');
btnEnviar.addEventListener('click', (e) => {
    e.preventDefault();    
    
    let txtNombre = document.getElementById('txtNombre').value;

    let lblErrorNombre = document.getElementById('lblErrorNombre');
    lblErrorNombre.innerText = "";
    
    let lblErrorApellido = document.getElementById('lblErrorApellido');    
    lblErrorApellido.innerText = "";

    let lblErrorEmail = document.getElementById('lblErrorEmail');
    lblErrorEmail.innerText = "";

    if(txtNombre === ""){
        lblErrorNombre.innerText = "El nombre es obligatorio";
        lblErrorNombre.style.color = "red";
        lblErrorNombre.style.fontWeight = "bold";
        return;
    }
    let txtApellido = document.getElementById('txtApellido').value;

    if(txtApellido === ""){
        lblErrorApellido.innerText = "El apellido es obligatorio";
        lblErrorApellido.style.color = "red";
        lblErrorApellido.style.fontWeight = "bold";
        return;
    }

    let txtEmail = document.getElementById('txtEmail').value;
    if(txtEmail === "" || !txtEmail.includes("@")){
        lblErrorEmail.innerText = "El email es obligatorio y debe tener un formato válido";
        lblErrorEmail.style.color = "red";
        lblErrorEmail.style.fontWeight = "bold";
        return;
    }
    console.log("Datos guardados exitosamente");

});


// console.log(typeof(txtNombre));
// const saludar = (nombre = "Visita") => {
//     console.log(`Hola ${nombre}`);
// }

// saludar("Nicolas")
// saludar()