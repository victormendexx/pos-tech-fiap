class Animal {
  private especie: string;

  constructor(especie: string) {
    this.especie = especie;
  }

  getEspecie(): string {
    return this.especie;
  }

  fazerSom() {
    console.log("O animal faz um som.");
  }
}

class Cachorro extends Animal {
  fazerSom() {
    console.log("O cachorro late: Au Au!");
  }
}

class Gato extends Animal {
  fazerSom() {
    console.log("O gato mia: Miau!");
  }
}

const meuCachorro = new Cachorro("Canis lupus familiaris");
const meuGato = new Gato("Felis catus");
meuCachorro.fazerSom();
meuGato.fazerSom();
console.log("A espécie do cachorro é: " + meuCachorro.getEspecie());
