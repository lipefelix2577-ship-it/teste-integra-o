const {criarNome, MensagemBoasVindas} = require('./texto');
 
function apresentarUsuario(nome, sobrenome){
    const nomeCompleto = criarNome(nome, sobrenome);
 
    return MensagemBoasVindas(nomeCompleto)
 
}
 
module.exports = {
    apresentarUsuario
};