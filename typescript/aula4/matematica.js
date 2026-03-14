var MatematicaBasica;
(function (MatematicaBasica) {
    function somar(a, b) {
        return a + b;
    }
    MatematicaBasica.somar = somar;
    function subtrair(a, b) {
        return a - b;
    }
    MatematicaBasica.subtrair = subtrair;
})(MatematicaBasica || (MatematicaBasica = {}));
var MatematicaAvancada;
(function (MatematicaAvancada) {
    function exponenciar(base, expoente) {
        return Math.pow(base, expoente);
    }
    MatematicaAvancada.exponenciar = exponenciar;
})(MatematicaAvancada || (MatematicaAvancada = {}));
console.log(MatematicaBasica.somar(5, 3)); // Output: 8
console.log(MatematicaBasica.subtrair(5, 3)); // Output: 2
console.log(MatematicaAvancada.exponenciar(2, 3)); // Output: 8
