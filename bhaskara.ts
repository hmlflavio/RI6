import Calculo from './calculo';

export default class Bhaskara extends Calculo {
    public calcular(a: number, b: number, c?: number): string {
        let valC = c || 0;
        let delta = (b * b) - (4 * a * valC);
        
        if (delta < 0) {
            return "Não existem raízes reais.";
        }
        
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        
        return `x1 = ${x1}, x2 = ${x2}`;
    }
}