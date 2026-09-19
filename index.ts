import * as readline from 'readline';
import Soma from './soma';
import Subtracao from './subtracao';
import Divisao from './divisao';
import Potenciacao from './potenciacao';
import Radiciacao from './radiciacao';
import Bhaskara from './bhaskara';

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== Calculadora CLI ===");
console.log("Instruções: Digite os seus números e a operação no final (separados por espaço).");
console.log("Exemplo de Soma: 10 5 Somar");
console.log("Exemplo de Potenciação: 2 3 Potencia");
console.log("Exemplo de Bhaskara: 1 -3 2 Bhaskara");

leitor.question('\nQuais são os seus números e a operação desejada?\n> ', (valor: string) => {
    let instrucoes = valor.trim().split(' '); 
    let operacao = instrucoes[instrucoes.length - 1];
    
    let numero1 = Number(instrucoes[0]);
    let numero2 = Number(instrucoes[1]);
    let numero3 = instrucoes.length > 3 ? Number(instrucoes[2]) : undefined;

    let calculo: any;

    switch (operacao) {
        case 'Somar':
            calculo = new Soma();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Subtrair':
            calculo = new Subtracao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Dividir':
            calculo = new Divisao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Potencia':
            calculo = new Potenciacao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Raiz':
            calculo = new Radiciacao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}`);
            break;
        case 'Bhaskara':
            calculo = new Bhaskara();
            console.log(`Resultado Bhaskara: ${calculo.calcular(numero1, numero2, numero3)}`);
            break;
        default:
            console.log(`Operação '${operacao}' não reconhecida ou informada incorretamente.`);
    }
    
    leitor.close();
});