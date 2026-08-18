const { apresentacao } = require('./apresentacao');
 
test.todo("Deve retornar a mensagem de boas-vindas com o nome completo do usuário"), () => {
    const resultado = apresentarUsuario("João", "Pereira");
 
    expect(resultado).toBe("Olá, João Pereira! Bem-vindo(a) ao nosso site");
}
 
test.todo("Deve retornar a mensagem de boas-vindas com o nome completo do usuário e idade"), () => {
    const resultado = apresentarUsuario("João", "Pereira", 30);
 
    expect(resultado).toBe("Olá, João Pereira, 30 anos! Bem-vindo(a) ao nosso site");
}