let monto = 1000000; // Declara e inicializa la variable 'monto' (el saldo disponible) con un valor de 1,000,000.
let retirar = 0; // Declara e inicializa la variable 'retirar' (el monto que se desea extraer) en 0.

while(monto > 0) // Inicia un bucle 'while'. 
{
    // Muestra una alerta con un mensaje de bienvenida y el saldo actual (monto).
    alert(`Bienvenido al cajero automatico, su saldo es: ${monto} pesos.`) 

    // Pide al usuario que ingrese la cantidad a retirar. 'parseInt' convierte la entrada de texto a un número entero.
    retirar = parseInt(prompt("Ingrese el monto a retirar: ")); 

    if(monto < retirar) // Inicia una condición: Compara si el saldo actual ('monto') es menor que la cantidad a retirar ('retirar').
    {
        alert("No tiene saldo disponible"); // Si el saldo es insuficiente, muestra una alerta.
        break; // ¡Instrucción clave! Sale INMEDIATAMENTE del bucle 'while', terminando la simulación.
    }
    else // Este bloque se ejecuta si el saldo ('monto') es suficiente (la condición 'if' fue falsa).
    {
        alert("Retiro con exito.") // Muestra una alerta de retiro exitoso.
        monto -= retirar; // Actualiza el saldo: resta la cantidad retirada de 'monto' (equivalente a 'monto = monto - retirar;').
    }

} 