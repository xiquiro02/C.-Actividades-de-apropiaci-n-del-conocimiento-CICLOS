let numeros; // Declara la variable 'numeros'.

for(let i = 1; i <= 10; i++) // Inicia un bucle 'for'.
{
    // Muestra una ventana 'prompt' pidiendo al usuario que ingrese un número.
    // El mensaje usa la variable 'i' para indicar el número de intento (ej: "Ingresa un número 1: ").
    numeros = prompt(`Ingresa un número ${i}: `) 

    if (numeros > 50) // Inicia la estructura condicional 'if'. Compara si el valor ingresado en 'numeros' es mayor a 50.
    {
        // Si la condición es verdadera, muestra una alerta al usuario indicando el resultado y el número ingresado.
        alert(`El número es mayor a 50: ${numeros}`); 
    }
    
}