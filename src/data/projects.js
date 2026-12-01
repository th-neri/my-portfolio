// EXEMPLOS: substitua pelos seus projetos reais (de 3 a 5 funciona melhor).
//
// Campos:
//   title        nome do projeto
//   description  o problema que resolve e o que você fez, em linguagem simples
//   stack        tecnologias usadas
//   demo         link do projeto no ar (ou null, se não tiver)
//   code         link do repositório no GitHub (ou null)
//   image        captura de tela em /public/projects, por exemplo "/projects/agenda.png"
//                (ou null para mostrar um bloco colorido com o título)

export const projects = [
  {
    title: "Agenda online para clínicas",
    description:
      "Os pacientes marcam horário pelo site e a recepção acompanha tudo em um painel. Inclui login, calendário e envio de lembretes por e-mail.",
    stack: ["Django", "React", "Tailwind CSS"],
    code: "https://github.com/seu-usuario/agenda-clinicas",
    image: null,
  },
  {
    title: "Painel de vendas",
    description:
      "Reúne pedidos e faturamento do mês em gráficos simples, para o dono do negócio entender os números sem abrir planilha.",
    stack: ["React", "Tailwind CSS", "API REST"],
    code: "https://github.com/seu-usuario/painel-vendas",
    image: null,
  },
  {
    title: "Loja virtual",
    description:
      "Catálogo de produtos, carrinho e área administrativa para cadastrar e editar itens. Funciona bem no celular.",
    stack: ["Python", "Django", "JavaScript"],
    code: "https://github.com/seu-usuario/loja-virtual",
    image: null,
  },
];
