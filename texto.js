function criarNome(nome, sobrenome) {
    if(!!idade) {
        return `${nome} ${sobrenome}, ${idade} anos`;
    } else {
        return `${nome} ${sobrenome}`;
    }
    return `${nome} ${sobrenome}`;
}
 
function mensagemBoasVindas(nomeCompleto) {
    return `Olá, ${nomeCompleto}! Bem-vindo(a) ao nosso site.`;
}
 
function aparesentarUsuarioComIdade(nome, sobrenome, idade) {
    const nomeCompleto = criarNome(nome, sobrenome, idade);
    return mensagemBoasVindas(nomeCompleto);
}
 
function mensagemDespedida(nomeCompleto) {
    return `Até logo, ${nomeCompleto}! Esperamos vê-lo(a) novamente em breve.`;
}
 
module.exports = {
    criarNome,
    mensagemBoasVindas,
    aparesentarUsuarioComIdade,
    mensagemDespedida
};