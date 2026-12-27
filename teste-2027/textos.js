// Todos os textos do teste. nota: 0 = caminho livre, 3 = trava forte. Regras: sem gênero, sem travessão, a trava é da mente.
const T = {
  entrada: {
    titulo: "O que está segurando o seu consultório em 2027?",
    presente: "Um presente de Simone Carneiro,",
    para: "para terapeutas que querem crescer.",
    texto: "Seis perguntas rápidas. No fim, você descobre qual permissão a sua mente ainda não deu.",
    botao: "Começar o teste"
  },
  perguntas: {
    momento: { q: "Em que fase está o seu consultório?", o: {
      inicio: { t: "Estou dando os primeiros passos", r: "Você está dando os primeiros passos no consultório." },
      oscila: { t: "Um mês enche, no outro esvazia", r: "O seu consultório enche num mês e esvazia no outro." },
      teto: { t: "Estacionou no mesmo patamar", r: "O seu consultório estacionou no mesmo patamar." },
      cresce: { t: "Está crescendo e quero ir além", r: "O seu consultório está crescendo, e você quer ir além." }
    }},
    cobrar: { q: "Alguém pergunta: “Quanto custa?” O que acontece com você?", o: {
      acelera: { t: "O coração acelera e a voz muda", nota: 3 },
      desconto: { t: "Já falo o valor oferecendo desconto", nota: 3 },
      explica: { t: "Explico muito antes de dizer o valor", nota: 2 },
      calma: { t: "Digo o valor com calma e espero", nota: 0 }
    }},
    mostrar: { q: "Você decide gravar um vídeo sobre o seu trabalho. E aí?", o: {
      colegas: { t: "“O que os meus colegas vão pensar?”", nota: 3 },
      apaga: { t: "Gravo, assisto e apago", nota: 3 },
      tecnico: { t: "Falo da técnica e quase nada de mim", nota: 2 },
      publica: { t: "Gravo e publico", nota: 0 }
    }},
    oferecer: { q: "A pessoa gostou da conversa e diz: “Vou pensar.” E você?", o: {
      some: { t: "Digo “tudo bem” e não falo mais nisso", nota: 3 },
      remoi: { t: "Passo dias achando que errei em algo", nota: 3 },
      espera: { t: "Quero retomar, mas receio incomodar", nota: 2 },
      retoma: { t: "Pergunto o que ela precisa para decidir", nota: 0 }
    }},
    agir: { q: "Aquele projeto que você quer lançar está em que ponto?", o: {
      curso: { t: "Esperando eu fazer mais um curso", nota: 3 },
      ajuste: { t: "Quase lá, sempre falta um ajuste", nota: 3 },
      cabeca: { t: "Na minha cabeça, há bastante tempo", nota: 2 },
      rua: { t: "Já está no mundo, e melhoro no caminho", nota: 0 }
    }},
    origem: { q: "Qual destas frases você mais ouviu na infância?", o: {
      cobrar: { t: "“Quem ajuda de coração não cobra.”", r: "“Quem ajuda de coração não cobra.”" },
      mostrar: { t: "“Não fique se exibindo.”", r: "“Não fique se exibindo.”" },
      oferecer: { t: "“Não incomode os outros.”", r: "“Não incomode os outros.”" },
      agir: { t: "“Se for para fazer, faça perfeito.”", r: "“Se for para fazer, faça perfeito.”" },
      nenhuma: { t: "Nenhuma delas", r: "" }
    }}
  },
  nome: { q: "Como você se chama?", texto: "O seu nome aparece no resultado. Esta página não guarda os seus dados.", campo: "Seu primeiro nome", botao: "Ver o meu resultado" },
  permissoes: {
    cobrar: {
      nome: "Permissão para cobrar",
      texto: "Você sabe o que entrega. Mesmo assim, na hora de dizer o valor, a sua mente trata o preço como um risco: o de perder a pessoa ou de parecer alguém que só pensa em dinheiro. O aperto no peito e a pressa de dar desconto são sinais dessa proteção.",
      passo: "Diga o seu valor em voz alta, dez vezes, sem explicar nada depois. Repare em que momento surge a vontade de se justificar. É ali que a trava aparece.",
      curto: "Dizer o valor ainda pede esforço. Treine falar o número e ficar em silêncio.",
      livre: "Você diz o seu valor com calma."
    },
    mostrar: {
      nome: "Permissão para se mostrar",
      texto: "Você tem o que dizer. Só que aparecer, para a sua mente, é se expor ao julgamento. Então ela protege você do jeito que aprendeu: adia, apaga, esconde você atrás da técnica. Quem precisa da sua ajuda acaba sem saber que você existe.",
      passo: "Grave um minuto contando por que você escolheu essa profissão. Assista uma vez só e envie para alguém de confiança antes de pensar em apagar.",
      curto: "Aparecer ainda custa. Comece contando uma história sua, e não uma técnica.",
      livre: "Você se mostra sem pedir licença."
    },
    oferecer: {
      nome: "Permissão para oferecer",
      texto: "Você cuida bem de quem chega. Quando a pessoa hesita, a sua mente entende como rejeição e recua para não incomodar. Só que “vou pensar” muitas vezes é dúvida, e uma mensagem sua pode ajudar a pessoa a decidir.",
      passo: "Escolha alguém que disse “vou pensar” e mande uma mensagem: “Lembrei da nossa conversa. Ficou alguma dúvida que eu possa esclarecer?”",
      curto: "O “vou pensar” ainda faz você recuar. Retomar a conversa também é cuidado.",
      livre: "Você retoma a conversa com naturalidade."
    },
    agir: {
      nome: "Permissão para agir sem perfeição",
      texto: "Você tem capacidade e bagagem. O que segura é a ideia de que ainda falta algo: mais um curso, mais um ajuste. A sua mente usa a perfeição como proteção, porque o que não foi lançado também não pode ser criticado.",
      passo: "Escolha a menor versão do seu projeto, aquela que cabe em uma semana. Marque a data e conte para uma pessoa.",
      curto: "Ainda existe um “falta só um ajuste”. Lance a menor versão primeiro.",
      livre: "Você age e melhora no caminho."
    }
  },
  resultado: {
    rotulo: "O seu resultado",
    titulo: "{nome}, esta é a permissão que a sua mente ainda não deu:",
    tituloLivre: "{nome}, a sua mente já deu permissão.",
    textoLivre: "Pelas suas respostas, você cobra, se mostra, oferece e age com segurança. A próxima permissão é a de sustentar o crescimento, sem voltar ao patamar antigo quando tudo começa a dar certo.",
    origem: "Isso pode ter começado cedo. Você cresceu ouvindo {frase} A mente guarda essas frases como regra, mesmo quando a vida já mudou.",
    passo: "Para fazer esta semana",
    outras: "As outras permissões",
    outrasLivre: "As suas permissões",
    fecho: "Não é falta de capacidade. É uma proteção que a sua mente aprendeu, e o que foi aprendido pode ser reconfigurado.",
    chamada: "Quer entender melhor o seu resultado? Me envie e a gente marca uma conversa de 45 minutos.",
    botao: "Enviar para a Simone no WhatsApp",
    refazer: "Refazer o teste",
    aviso: "Este teste é um convite à reflexão. Não é diagnóstico clínico."
  },
  zap: "Olá, Simone! Meu nome é {nome}. Fiz o seu teste e o resultado foi: {permissao}. Quero marcar a conversa de 45 minutos.",
  zapLivre: "permissão para sustentar o crescimento"
};
