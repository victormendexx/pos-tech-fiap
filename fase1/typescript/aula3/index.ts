interface Quimico {
  nome: string;
  calcularMassaMolar(formula: string): number;
}

class Bioquimico implements Quimico {
  nome: string;

  constructor(nome: string) {
    this.nome = nome;
  }

  calcularMassaMolar(formula: string): number {
    // Implementação simplificada para demonstração
    const massaMolar = {
      H: 1.008,
      C: 12.01,
      O: 16.0,
      N: 14.01,
    };

    let massaTotal = 0;
    const elementos = formula.match(/[A-Z][a-z]?\d*/g);

    if (elementos) {
      for (const elemento of elementos) {
        const match = elemento.match(/([A-Z][a-z]?)(\d*)/);
        if (match) {
          const simbolo = match[1];
          const quantidade = parseInt(match[2]) || 1;
          massaTotal += (massaMolar[simbolo] || 0) * quantidade;
        }
      }
    }

    return massaTotal;
  }
}

let bioquimico = new Bioquimico("Dr. Smith");
console.log(
  `Massa molar da água (H2O): ${bioquimico.calcularMassaMolar("H2O")} g/mol`
);
