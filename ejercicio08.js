let nombre; // Declara la variable 'nombre'. Almacenará el nombre ingresado por el usuario.
let edad;   // Declara la variable 'edad'. Almacenará la edad ingresada por el usuario.

for(i = 1; i <= 5; i++) // Inicia un bucle 'for' que se ejecutará 5 veces, simulando el procesamiento de 5 personas.
{
    nombre = prompt("Ingrese su nombre: "); // Muestra un 'prompt' pidiendo el nombre y guarda la respuesta en 'nombre'.
    
    // Muestra un 'prompt' pidiendo la edad. 'parseInt' convierte la entrada a un número entero y la guarda en 'edad'.
    edad = parseInt(prompt("Ingrese su edad:"));

    if(edad >= 18) // Inicia la estructura condicional 'if'. Comprueba si la edad ingresada es mayor o igual a 18.
    {
        // Si la condición es VERDADERA, muestra una alerta con el nombre y la edad de la persona.
        alert(`Nombre: ${nombre}, Edad: ${edad}`) 
    }
    // Si la condición es FALSA (la edad es menor a 18), no ocurre nada visible, y el bucle pasa a la siguiente iteración.
} 