var Bioquimico = /** @class */ (function () {
    function Bioquimico(nome) {
        this.nome = nome;
    }
    Bioquimico.prototype.calcularMassaMolar = function (formula) {
        // Implementação simplificada para demonstração
        var massaMolar = {
            H: 1.008,
            C: 12.01,
            O: 16.0,
            N: 14.01,
        };
        var massaTotal = 0;
        var elementos = formula.match(/[A-Z][a-z]?\d*/g);
        if (elementos) {
            for (var _i = 0, elementos_1 = elementos; _i < elementos_1.length; _i++) {
                var elemento = elementos_1[_i];
                var match = elemento.match(/([A-Z][a-z]?)(\d*)/);
                if (match) {
                    var simbolo = match[1];
                    var quantidade = parseInt(match[2]) || 1;
                    massaTotal += (massaMolar[simbolo] || 0) * quantidade;
                }
            }
        }
        return massaTotal;
    };
    return Bioquimico;
}());
var bioquimico = new Bioquimico("Dr. Smith");
console.log("Massa molar da \u00E1gua (H2O): ".concat(bioquimico.calcularMassaMolar("H2O"), " g/mol"));
