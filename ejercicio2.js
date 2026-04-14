let numero;
let resultadoFor = 0;
for(numero=1, numero<=5; numero++){
    resultadoFor += numero;

}
console.log("Resultado de For:",resultadoFor);

numero =1;
let resultadoWhile= 0;
while(numero <=5){
    resultadoWhile += numero;
    numero++;
}
console.log("Resultado While:",resultadoWhile);

numero=1;
let resultadoDoWhile=0;
do {
    resultadoDoWhile += numero;
    numero++;
} while (numero <= 5);
console.log("Resultado Do While:", resultadoDoWhile);