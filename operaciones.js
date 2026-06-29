function sumar(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    document.getElementById("resultado").value = num1 + num2;
}

function restar(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    document.getElementById("resultado").value = num1 - num2;
}


function multiplicar(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    document.getElementById("resultado").value = num1 * num2;
}

function dividir(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);

    if(num2 === 0){
        alert("No se puede dividir por 0, elija otro número");
        return;
    }

    document.getElementById("resultado").value = num1 / num2;
}