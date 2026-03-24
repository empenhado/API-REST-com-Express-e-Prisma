import express from "express";
const server = express();
server.use(express.json());

server.get("/", (request, response) => {
    return response.send("Página Inicial transex");
});
server.get("/products", (request, response) => {
    return response.send("Página de Produtos transex");
});
server.get("/about", (request, response) => {
    return response.send("Página Sobre t");
});

server.get("/users/:name", (request, response) => {
    const { name } = request.params;
    return response.send(`Olá ${name}, seja bem bem-vindo!`);
});

server.post("/users", (request, response) => {
    const { name, age, gender } = request.body;
    console.log(name, age, gender);
    return response.send(`Usuário criado.`);
});

server.listen(3000);