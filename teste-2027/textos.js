// Todos os textos do teste (12 perguntas, 27/12/2026). Regras: sem gênero, sem travessão, o bloqueio é da mente.
// Mesma estrutura do teste RESET do direct: sim ou não por pilar e nenhum bloqueio principal.
// p = pilar. eco = como a resposta "sim" é lembrada na pergunta sobre 2027.
const T = {
  entrada: {
    titulo: "O que está segurando o seu consultório em 2027?",
    presente: "Um presente de Simone Carneiro,",
    para: "para terapeutas que querem crescer.",
    texto: "12 perguntas de sim ou não. No fim, você descobre se algum bloqueio da mente apareceu e em qual área.",
    botao: "Começar o teste"
  },
  sim: "Sim", nao: "Não",
  perguntas: [
    { p: "autovalor", q: "Você sente que precisa de mais uma formação antes de cobrar mais ou de se lançar?", eco: "Você sente que precisa de mais uma formação antes de dar o próximo passo." },
    { p: "visibilidade", q: "Você já gravou um vídeo sobre o seu trabalho e apagou antes de postar?", eco: "Você já gravou um vídeo e apagou antes de postar." },
    { p: "prosperidade", q: "Na hora de dizer o seu valor, você explica demais ou oferece desconto antes de pedirem?", eco: "Na hora do valor, você explica demais ou oferece desconto." },
    { p: "autovalor", q: "Quando elogiam o seu trabalho, você diminui o elogio ou muda de assunto?", eco: "Quando elogiam o seu trabalho, você diminui ou muda de assunto." },
    { p: "visibilidade", q: "Você deixa de falar do que faz com medo do que vão pensar?", eco: "Você deixa de falar do que faz com medo do que vão pensar." },
    { p: "prosperidade", q: "Quando o mês é bom, vem mais ansiedade do que alívio?", eco: "Quando o mês é bom, vem mais ansiedade do que alívio." },
    { p: "autovalor", q: "Você sente culpa depois de receber um valor alto?", eco: "Você sente culpa depois de receber um valor alto." },
    { p: "visibilidade", q: "Você acha que o seu jeito natural de falar não seria levado a sério?", eco: "Você acha que o seu jeito de falar não seria levado a sério." },
    { p: "prosperidade", q: "Você pensa que vai perder clientes se cobrar mais?", eco: "Você pensa que vai perder clientes se cobrar mais." },
    { p: "autovalor", q: "Você fica ajustando os detalhes e o projeto não sai do papel?", eco: "Você ajusta os detalhes e o projeto não sai do papel." },
    { p: "visibilidade", q: "Você fica em cima do muro quando um assunto da sua área divide opiniões?", eco: "Você fica em cima do muro quando um assunto divide opiniões." },
    { p: "prosperidade", q: "Você termina a conversa sem fazer uma oferta, mesmo quando a pessoa se interessa?", eco: "Você termina a conversa sem fazer uma oferta." }
  ],
  // As opções vêm dos pilares que apareceram. t = botão e WhatsApp; r = como aparece no resultado.
  desejo: {
    q: "O que você quer fazer de diferente em 2027?",
    ecoLivre: "Agora, uma pergunta sobre o próximo ano.",
    o: {
      autovalor: [
        { t: "Usar o que já sei, sem outro curso", r: "usar o que já sabe, sem outro curso" },
        { t: "Lançar o projeto que está parado", r: "lançar o projeto que está parado" },
        { t: "Reconhecer o valor do que faço", r: "reconhecer o valor do que faz" },
        { t: "Receber sem sentir culpa", r: "receber sem sentir culpa" }
      ],
      visibilidade: [
        { t: "Gravar e publicar sem apagar", r: "gravar e publicar sem apagar" },
        { t: "Falar do meu trabalho do meu jeito", r: "falar do seu trabalho do seu jeito" },
        { t: "Aparecer toda semana", r: "aparecer toda semana" },
        { t: "Dizer com clareza o que defendo", r: "dizer com clareza o que defende" }
      ],
      prosperidade: [
        { t: "Dizer o meu valor com calma", r: "dizer o seu valor com calma" },
        { t: "Oferecer sem medo de incomodar", r: "oferecer sem medo de incomodar" },
        { t: "Reajustar o meu preço", r: "reajustar o seu preço" },
        { t: "Aproveitar os meses bons com paz", r: "aproveitar os meses bons com paz" }
      ],
      livre: [
        { t: "Crescer sem voltar ao patamar antigo", r: "crescer sem voltar ao patamar antigo" },
        { t: "Crescer com mais tempo para mim", r: "crescer com mais tempo para você" },
        { t: "Alcançar mais pessoas", r: "alcançar mais pessoas" },
        { t: "Criar algo novo", r: "criar algo novo" }
      ]
    }
  },
  nome: { q: "Como você se chama?", texto: "O seu nome aparece no resultado. Esta página não guarda os seus dados.", campo: "Seu primeiro nome", botao: "Ver o meu resultado" },
  pilares: {
    autovalor: {
      nome: "Autovalor",
      texto: "Você pode ter muito preparo e, mesmo assim, sentir que ainda falta algo. Isso aparece de jeitos diferentes: em mais um curso, no ajuste que nunca termina, no elogio que incomoda ou na culpa ao receber. Por trás, costuma estar a mesma coisa: uma mente que aprendeu a desconfiar do próprio valor.",
      passo: "Escreva três mudanças que você já ajudou alguém a viver. Leia em voz alta e repare se surge a vontade de diminuir alguma delas."
    },
    visibilidade: {
      nome: "Visibilidade",
      texto: "Você tem o que dizer. Só que, para a sua mente, aparecer pode significar se expor ao julgamento. Ela protege você do jeito que aprendeu: com um vídeo apagado, uma opinião guardada, o medo do que vão pensar ou a dúvida sobre o seu jeito de falar. E parte do seu trabalho pode não chegar a quem precisa dele.",
      passo: "Grave um minuto contando por que você escolheu essa profissão. Assista uma vez só e envie para alguém de confiança antes de pensar em apagar."
    },
    prosperidade: {
      nome: "Prosperidade",
      texto: "Quando o assunto é dinheiro, a sua mente pode enxergar um risco: o de perder a pessoa ou de perder o que você conquistou. Isso aparece de jeitos diferentes: no preço explicado demais, no desconto antes da hora, na oferta que fica para depois, no medo de cobrar mais ou na ansiedade quando o mês é bom.",
      passo: "Diga o seu valor em voz alta, dez vezes, sem explicar nada depois. Repare se, em algum momento, surge a vontade de se justificar."
    }
  },
  resultado: {
    rotulo: "O seu resultado",
    tituloUm: "{nome}, o seu bloqueio está em:",
    tituloVarios: "{nome}, os seus bloqueios estão em:",
    tituloLeve: "{nome}, apareceram sinais mais leves em:",
    tituloLivre: "{nome}, nenhum bloqueio apareceu forte nestas perguntas.",
    textoLivre: "Às vezes, um bloqueio só aparece na hora H: ao dizer o preço, gravar um vídeo ou fazer um convite. Vale observar esses momentos.",
    varios: "Nenhum é o principal. Comece pelo que fizer mais sentido para você.",
    desejo: "Para 2027, você quer {desejo}. Esse caminho passa por aqui.",
    desejoLivre: "Para 2027, você quer {desejo}.",
    sinais: "{n} de 4 sinais",
    passo: "Para fazer esta semana",
    outros: "Os outros pilares",
    outrosLivre: "Os três pilares",
    fecho: "Não é falta de capacidade. É uma proteção que a sua mente aprendeu, e o que foi aprendido pode ser reconfigurado.",
    chamada: "Quer entender melhor o seu resultado? Me envie e a gente marca uma conversa de 45 minutos.",
    botao: "Enviar para a Simone no WhatsApp",
    refazer: "Refazer o teste",
    aviso: "Este teste é um convite à reflexão. Não é diagnóstico clínico."
  },
  zap: "Olá, Simone! Meu nome é {nome}. Fiz o seu teste e o resultado foi: {resultado}. Em 2027, eu quero {desejo}. Podemos marcar a conversa de 45 minutos?",
  zapForte: "bloqueio em {lista}", zapLeve: "sinais leves em {lista}", zapLivre: "nenhum bloqueio forte"
};
