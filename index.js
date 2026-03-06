// EasterEgg: "Dance_Or_Die"
import * as readline from 'readline';
import Soma from './soma.js';
import Subtracao from './subtracao.js';
import Bhaskara from './bhaskara.js';

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== Calculadora CLI ===");
console.log("Instruções: Digita os teus números e a operação no final (separados por espaço).");
console.log("Exemplo de Soma: 10 5 Somar");
console.log("Exemplo de Bhaskara: 1 -3 2 Bhaskara");

leitor.question('\nQuais são os teus números e a operação desejada?\n> ', (valor) => {
    let instrucoes = valor.trim().split(' '); 
    let operacao = instrucoes[instrucoes.length - 1];
    
    let numero1 = Number(instrucoes[0]);
    let numero2 = Number(instrucoes[1]);
    let numero3 = instrucoes.length > 3 ? Number(instrucoes[2]) : null;

    let calculo;

    switch (operacao) {
        case 'Somar':
            calculo = new Soma();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Subtrair':
            calculo = new Subtracao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Bhaskara':
            calculo = new Bhaskara();
            console.log(`Resultado Bhaskara: ${calculo.calcular(numero1, numero2, numero3)}`);
            break;
        default:
            console.log(`Operação '${operacao}' não reconhecida ou ainda não implementada.`);
    }
    
    leitor.close();
});