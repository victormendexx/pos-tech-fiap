class Pessoa {
  nome: string;
  idade: number;

  constructor(nome: string, idade: number) {
    this.nome = nome;
    this.idade = idade;
  }

  saudacao() {
    console.log(
      "Olá, meu nome é " + this.nome + " e tenho " + this.idade + " anos."
    );
  }
}

const alumo = new Pessoa("João", 25);
alumo.saudacao();
