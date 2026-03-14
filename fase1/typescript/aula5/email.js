var ServicoEmail = /** @class */ (function () {
    function ServicoEmail() {
    }
    ServicoEmail.prototype.enviarEmail = function (mensagem) {
        console.log("Enviando email: ".concat(mensagem));
    };
    return ServicoEmail;
}());
var UsuarioService = /** @class */ (function () {
    function UsuarioService(servicoEmail) {
        this.servicoEmail = servicoEmail;
    }
    UsuarioService.prototype.registrarUsuario = function (usuario) {
        console.log("Registrando usu\u00E1rio: ".concat(usuario.nome));
        this.servicoEmail.enviarEmail("Bem-vindo, ".concat(usuario.nome, "!"));
    };
    return UsuarioService;
}());
var servicoEmail = new ServicoEmail();
var usuarioService = new UsuarioService(servicoEmail);
var usuario = { nome: "João" };
usuarioService.registrarUsuario(usuario);
