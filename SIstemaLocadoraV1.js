console.log("--- Bem-Vindo(a) ao Sistema ---");
let prompt = require("prompt-sync")();
let senha = 1234;
let tentativasenha = 0;
while (tentativasenha < 3) {
  let login = parseFloat(prompt("Para continuar, digite a senha: "));

  if (login === senha) {
    console.log("Senha Correta! Acesso concedido.");
    break;
  } else {
    tentativasenha++;
    console.log(
      "Senha incorreta. Tentativas restantes: " + (3 - tentativasenha)
    );
  }
}
if (tentativasenha === 3) {
  console.log("Acesso não autorizado. Você excedeu o número de tentativas");
  process.exit();
} else {
  let filmes = [];
  let clientes = [];
  let filme;
  let cliente;
  let opcao;
  function cadastrarCliente() {
    let nomeCliente = prompt("digite o nome do cliente: ");
    if (nomeCliente != null && nomeCliente.trim() !== "") {
      clientes.push(nomeCliente.trim());

      console.log("Cliente cadastrado com sucesso!");
    } else {
      console.log("Nome desconhecido.");
    }
  }
  function excluirCliente() {
    let excluirCliente = prompt("Digite o nome do cliente: ");
    let posicao = clientes.indexOf(excluircliente);
    if (posicao !== -1) {
      clientes.splice(posicao, 1);

      console.log(clientes);
    } else {
      console.log("Cliente não encontrado.");
    }
  }
  function AdicionarFilme() {
    let nomeFilmes = prompt("Digite o nome do filme que deseja adicionar: ");
    if (nomeFilmes != null && nomeFilmes.trim() !== "") {
      filmes.push(nomeFilmes.trim());

      console.log("Filme adicionado com sucesso!");
    } else {
      console.log("Filme desconhecido.");
    }
  }
  function excluirFilme() {
    let excluirFilme = prompt("Digite o nome do Filme que deseja excluir: ");
    let posicao2 = filmes.indexOf(excluirFilme);

    if (posicao !== -1) {
      filmes.splice(posicao, 1);

      console.log(filmes);
    } else {
      console.log("Filme não encontrado.");
    }
  }
  function registro() {
    console.log("Clientes Cadastrados: \n");

    if (clientes.length > 0) {
      for (let i = 0; i < clientes.length; i++) {
        let statusFilmes = clientes[i].filme;
        clientes[i].filme;
        ("Não matriculado");
        console.log("- " + clientes[i].nome + " (Filme: " + statusFilmes + ")");
      }
    } else {
      console.log("Nenhum cliente cadastrado. \n");
    }
    console.log("Filmes Cadastrados: \n");
    if (filmes.length > 0) {
      for (let i = 0; i < filmes.length; i++) {
        console.log("- " + filmes[i]);
      }
    } else {
      console.log("Nenhum filme cadastrado.");
    }
  }
  function Adicionarclientefilme() {
    if (clientes.length === 0 || filmes.length === 0) {
      console.log(
        "É necessário ter cliente e filme cadastrados para realizar o cadastro."
      );
    } else {
      let nomeCadastro = prompt("Digite o nome do cliente para o cadastro: ");
      let clienteEncontrado = null;
      for (let i = 0; i < clientes.length; i++) {
        if (clientes[i].nome === nomeCadastro) {
          clienteEncontrado = clientes[i];
        }
      }
      if (!clienteEncontrado) {
        console.log("Cliente não encontrado.");
      }

      console.log("Filmes disponíveis: ");

      for (let i = 0; i < filmes.length; i++) {
        console.log(i + 1 + " - " + filmes[i]);
      }

      let filmeEscolhidoIndex =
        parseInt(prompt("Escolha o número do filme: ")) - 1;

      if (filmeEscolhidoIndex >= 0 && filmeEscolhidoIndex < filmes.length) {
        cliente.filme = filme[filmeIndex];

        console.log("Cliente: " + cliente.nome + "Contém filme: " + filme);
      } else {
        console.log("Filme inválido.");
      }
    }
  }
  do {
    opcao = prompt(
      "1 - CadastrarCliente\n" +
        "2 - excluirCliente\n" +
        "3 - AdicionarFilme\n" +
        "4 - excluirFilme\n" +
        "5 - Registro\n" +
        "6 - Adicionarclientefilme\n" +
        "7 - Saindo do sistema\n\n" +
        "Escolha uma opção\n"
    );

    switch (opcao) {
      case "1":
        cadastrarCliente();
        break;
      case "2":
        excluirCliente();
        break;

      case "3":
        AdicionarFilme();
        break;
      case "4":
        excluirFilme();

        break;

      case "5":
        registro();
        break;
      case "6":
        Adicionarclientefilme();

      case "7":
        console.log("Saindo do sistema...");
        break;
      default:
        console.log("Número não indentificado.");
    }
  } while (opcao !== "7");
}
