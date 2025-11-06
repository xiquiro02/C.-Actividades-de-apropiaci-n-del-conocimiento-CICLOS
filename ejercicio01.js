let multiplos; // Declara una variable llamada 'multiplos'.

for(let i = 1; i <= 20; i++) // Inicia un bucle 'for'
{
    if(i % 3 == 0) // Se compara si solo son multiplos.
    {
        multiplos = i; // si es verdadera
        alert(multiplos) // Muestra el valor de 'multiplos'
    }
}