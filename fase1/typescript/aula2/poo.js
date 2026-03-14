var Pessoa = /** @class */ (function () {
    function Pessoa(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    Pessoa.prototype.saudacao = function () {
        console.log("Olá, meu nome é " + this.nome + " e tenho " + this.idade + " anos.");
    };
    return Pessoa;
}());
var alumo = new Pessoa("João", 25);
alumo.saudacao();
