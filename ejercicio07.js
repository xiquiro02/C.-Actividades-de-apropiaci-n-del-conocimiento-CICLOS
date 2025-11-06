let suma; // Declara la variable 'suma'. ¡ATENCIÓN! No se inicializa, por lo que su valor inicial es 'undefined'.

for(i = 1; i <= 100; i++) // Inicia un bucle 'for'. El contador 'i' va desde 1 hasta 100.
{
    // Suma el valor actual de 'i' a la variable 'suma'. 
    // Dado que 'suma' no fue inicializada (ej: let suma = 0;), la primera operación resultará en 'undefined + 1', 
    // lo que provocará que 'suma' se convierta en 'NaN' (Not a Number) para el resto del programa.
    suma += i; 

    // Inicia una estructura condicional 'if' para verificar una condición de interrupción.
    // La condición es: ¿'i' es mayor a 90 (i > 90) Y 'i' es un número par (i % 2 == 0)?
    if(i > 90 && i % 2 == 0) 
    {
        // Si la condición es verdadera, muestra una alerta indicando el motivo de la interrupción.
        alert(`No se puede continuar con la suma por que ${i} es mayor a 90 y es par`) 
        
        // ¡Instrucción clave! Sale INMEDIATAMENTE del bucle 'for' cuando se encuentra el primer número que cumple ambas condiciones.
        break; 
    }
} 