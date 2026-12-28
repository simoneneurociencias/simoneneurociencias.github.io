// Textos do teste da caixa (27/12/2026). 7 perguntas: momento, sonho, preço e frase vêm do teste de referência;
// aparecer, opiniao e mesbom são da Simone, ligadas às permissões da mentoria (se mostrar, se posicionar, ser autêntica, merecer, sustentar).
// Resultados: escritos para os 3 segredos. Regras: sem gênero, sem travessão, o bloqueio é da mente, sem promessa.
// O diagnóstico só diz o bloqueio: nada de conselho ou "o que fazer" (Simone, 27/12).
// pilar = segredo em que a resposta aparece. Sem pilar = a resposta não mostra bloqueio.
const T = {
  // tela inicial: texto igual ao do teste de referência (pedido da Simone, 27/12); só sai o número de perguntas
  entrada: {
    titulo: "A sua carreira terapêutica vai prosperar em 2027?",
    presente: "Um presente de Simone Carneiro,",
    para: "para quem já atende ou quer começar.",
    texto: "Responda ao teste e descubra o que pode estar segurando a sua carreira.",
    fim: "No fim, vem o diagnóstico com o seu nome.", // some em tela baixa, como no original
    botao: "Fazer o teste"
  },
  perguntas: {
    momento: "Como está o seu trabalho como terapeuta hoje?",
    sonho: "Daqui a um ano, o que você mais quer?",
    aparecer: "O que mais acontece quando você pensa em aparecer nas redes para falar do seu trabalho?",
    preco: "O que mais acontece na hora de falar o preço?",
    opiniao: "O que mais acontece quando você quer dar a sua opinião sobre um assunto da sua área?",
    mesbom: "O que mais acontece quando você tem um mês muito bom?",
    mente: "Qual destas frases mais passa pela sua cabeça?"
  },
  // para quem está começando (preço: ainda não atende; mês bom: não atende ou tem poucos clientes)
  perguntasZero: {
    preco: "O que você sente quando pensa em cobrar?",
    mesbom: "O que você sente quando imagina um mês muito bom?"
  },
  o: {
    momento: {
      zero: { t: "Ainda não comecei a atender", r: "Hoje você ainda não começou a atender." },
      comecando: { t: "Comecei e tenho poucos clientes", r: "Hoje você tem poucos clientes." },
      irregular: { t: "Tenho meses bons e meses fracos", r: "Hoje você tem meses bons e meses fracos." },
      cheia: { t: "A agenda é cheia e sobra pouco tempo", r: "Hoje a sua agenda é cheia e sobra pouco tempo." },
      crescer: { t: "Vai bem, e eu quero crescer", r: "Hoje o seu trabalho vai bem, e você quer crescer." }
    },
    sonho: {
      tempo: { t: "Mais tempo para a minha família", r: "você quer mais tempo para a sua família" },
      viver: { t: "Viver bem só da terapia", r: "você quer viver bem só da terapia" },
      ajudar: { t: "Ajudar muito mais pessoas", r: "você quer ajudar muito mais pessoas" },
      reconhecido: { t: "Ter o meu trabalho reconhecido", r: "você quer ter o seu trabalho reconhecido" }
    },
    aparecer: {
      adio: { t: "Deixo para depois", pilar: "visibilidade", r: "Você deixa para depois a hora de aparecer. Pode ser que a mente leia a exposição como risco e faça você adiar." },
      apago: { t: "Começo, mas apago antes de postar", pilar: "visibilidade", r: "Você começa, mas apaga antes de postar. Pode ser a mente tentando evitar o julgamento antes que ele aconteça." },
      medo: { t: "Tenho medo do que vão pensar", pilar: "visibilidade", r: "Você tem medo do que vão pensar. Pode ser que a mente trate a opinião dos outros como ameaça." },
      semvender: { fora: ["zero"], t: "Falo de tudo, menos do que eu vendo", pilar: "visibilidade", r: "Você fala de tudo, menos do que vende. Pode ser que a mente aceite ensinar, mas recue na hora de mostrar o seu trabalho." },
      bem: { t: "Apareço e falo com tranquilidade" }
    },
    preco: {
      graca: { t: "Ainda atendo de graça", pilar: "prosperidade", r: "Você ainda atende de graça. Pode ser que a mente veja risco em cobrar e vá deixando esse passo para depois." },
      caro: { t: "A pessoa acha caro ou some", pilar: "prosperidade", r: "Na hora do preço, a pessoa acha caro ou some. Quando a mente espera um não, você pode recuar antes da resposta." },
      desconto: { t: "Dou desconto para fechar", pilar: "prosperidade", r: "Você dá desconto para fechar. Pode ser a mente tentando evitar o não antes que ele aconteça." },
      medo: { t: "Tenho medo de cobrar mais", pilar: "prosperidade", r: "Você tem medo de cobrar mais. Pode ser que a mente leia um preço maior como risco de perder a pessoa." },
      barato: { t: "Cobro pouco", pilar: "prosperidade", r: "Você cobra pouco. Pode ser que a sua mente só ache seguro cobrar até certo valor." },
      valor: { t: "Acho que o meu trabalho não vale tanto", pilar: "autovalor", r: "Você acha que o seu trabalho não vale tanto. Pode ser que a mente ainda não reconheça o valor do que você já entrega." },
      bem: { t: "Mostro o valor e a pessoa entende o preço" },
      zmedo: { zero: 1, t: "Medo de a pessoa achar caro", pilar: "prosperidade", r: "Você sente medo de a pessoa achar caro. Pode ser a mente se protegendo de um não que ainda nem aconteceu." },
      zvalor: { zero: 1, t: "Dúvida se o meu trabalho vale o preço", pilar: "autovalor", r: "Você sente dúvida se o seu trabalho vale o preço. Pode ser que a mente ainda não reconheça o valor do que você tem para oferecer." },
      zquanto: { zero: 1, t: "Não sei quanto cobrar" },
      zbem: { zero: 1, t: "Tranquilidade. Já sei o meu preço" }
    },
    opiniao: {
      guardo: { t: "Guardo para mim", pilar: "visibilidade", r: "Você guarda a sua opinião. Pode ser que a mente ache mais seguro ficar em silêncio do que se posicionar." },
      metade: { t: "Falo pela metade, para não desagradar", pilar: "visibilidade", r: "Você fala pela metade, para não desagradar. Pode ser a mente protegendo você da rejeição." },
      outros: { t: "Falo como outros profissionais falam", pilar: "visibilidade", r: "Você fala como outros profissionais falam. Pode ser que a mente ainda não ache seguro mostrar o seu jeito." },
      bem: { t: "Falo o que penso, do meu jeito" }
    },
    mesbom: {
      cair: { t: "Fico com medo de cair no mês seguinte", pilar: "prosperidade", r: "Quando o mês é muito bom, vem o medo de cair. Pode ser que a mente ainda não reconheça esse crescimento como seguro." },
      culpa: { t: "Sinto culpa por receber bem", pilar: "autovalor", r: "Você sente culpa por receber bem. Pode ser que a mente ainda peça justificativa para você receber." },
      relaxo: { t: "Relaxo e paro de divulgar", pilar: "prosperidade", r: "Quando o mês é muito bom, você para de divulgar. Pode ser a mente levando você de volta ao nível que ela já conhece." },
      bem: { t: "Comemoro e sigo no mesmo ritmo" },
      zmanter: { zero: 1, t: "Medo de não conseguir manter", pilar: "prosperidade", r: "Ao imaginar um mês muito bom, vem o medo de não manter. Pode ser que a mente ainda não reconheça esse crescimento como seguro." },
      zculpa: { zero: 1, t: "Culpa por receber bem", pilar: "autovalor", r: "Ao imaginar um mês muito bom, vem a culpa por receber bem. Pode ser que a mente ainda peça justificativa para você receber." },
      zdemais: { zero: 1, t: "Parece bom demais para mim", pilar: "autovalor", r: "Um mês muito bom parece bom demais para você. Pode ser que a mente ainda não reconheça que você merece." },
      zbem: { zero: 1, t: "Só alegria" }
    },
    mente: {
      pronto: { t: "“Ainda não tenho segurança para vender.”", pilar: "autovalor", r: "“Ainda não tenho segurança para vender.” Quando essa frase aparece, a mente pode estar pedindo mais uma prova antes de deixar você agir." },
      ajudar: { t: "“Dinheiro e ajudar o outro não combinam.”", pilar: "prosperidade", r: "“Dinheiro e ajudar o outro não combinam.” Enquanto a mente separa os dois, receber pelo seu trabalho pode vir com culpa." },
      chato: { t: "“Se eu insistir, vou incomodar.”", pilar: "prosperidade", r: "“Se eu insistir, vou incomodar.” Com essa frase, a mente pode fazer você encerrar a conversa antes de oferecer o seu trabalho." },
      rejeita: { t: "“Se a pessoa diz não, é a mim que ela rejeita.”", pilar: "autovalor", r: "“Se a pessoa diz não, é a mim que ela rejeita.” Quando a mente mistura o seu valor com a resposta do outro, cada não pode pesar mais do que deveria." },
      sozinho: { t: "“Se o meu trabalho for bom, o cliente vem sozinho.”", pilar: "visibilidade", r: "“Se o meu trabalho for bom, o cliente vem sozinho.” Essa frase parece confiança, mas pode ser a mente evitando que você apareça." },
      nenhuma: { t: "Nenhuma. Tenho confiança no meu trabalho" }
    }
  },
  nome: { q: "Qual é o seu nome?", texto: "É para colocar no seu diagnóstico.", campo: "O seu primeiro nome", botao: "Ver o meu diagnóstico" },
  pilares: {
    visibilidade: { nome: "Visibilidade", bom: "Nenhum bloqueio apareceu aqui." },
    autovalor: { nome: "Autovalor", bom: "Nenhum bloqueio apareceu aqui." },
    prosperidade: { nome: "Prosperidade", bom: "Nenhum bloqueio apareceu aqui." }
  },
  resultado: {
    rotulo: "O seu diagnóstico",
    // abertura ditada pela Simone (27/12): primeiro o positivo, depois o bloqueio, e logo o resultado
    titulo: "{nome}, a sua carreira terapêutica pode prosperar em 2027.",
    um: "Mas as suas respostas mostram um bloqueio emocional que pode estar segurando o seu crescimento.",
    varios: "Mas as suas respostas mostram bloqueios emocionais que podem estar segurando o seu crescimento.",
    nenhum: "Nenhum bloqueio apareceu nas suas respostas.",
    ordem: ["Comece por aqui", "Depois", "Depois"],
    bom: "Você já tem um bom caminho",
    livre: "Não ter aparecido bloqueio é um bom sinal. Mesmo assim, um bloqueio pode aparecer quando a gente tenta subir um degrau.",
    fecho: "<b>{nome}, quer entender o que mantém esse bloqueio, sem investir alto e sem precisar de mais uma formação?</b> Existe um caminho rápido para aprender sobre isso de forma profunda e já começar a desbloquear.",
    fechos: "<b>{nome}, quer entender o que mantém esses bloqueios, sem investir alto e sem precisar de mais uma formação?</b> Existe um caminho rápido para aprender sobre isso de forma profunda e já começar a desbloquear.",
    fechoLivre: "<b>{nome}, quer entender como um bloqueio funciona, sem investir alto e sem precisar de mais uma formação?</b> Existe um caminho rápido para aprender sobre isso de forma profunda.",
    botao: "Eu quero o caminho"
  },
  convite: {
    // réplica da Hero da página do webinário: logo, assinatura, foto e data (sem preço, como lá)
    kicker: "Webinário",
    assinatura: "com Simone Carneiro",
    credencial: "Neurocientista e mentora de terapeutas<br><b>25 anos transformando vidas</b>",
    data: "<b>6 de março</b> <i>|</i> 13h às 17h · Online e ao vivo",
    texto: "{nome}, em 4 horas ao vivo você vai:",
    itens: [
      "Descobrir o que mantém você <b>invisível</b>, mesmo entregando resultado.",
      "Entender o que bloqueia você na hora de dizer o seu <b>preço</b>.",
      "Ver o que faz você <b>recuar</b> quando a agenda enche e a renda sobe.",
      "Viver a primeira experiência prática de desbloqueio usando o <b>Método RE:SET</b>.",
      "Sair sabendo por que o padrão se repete e o que é preciso para <b>mudar</b>."
    ],
    preco: "R$ 47",
    precoTx: "à vista, ou 12x de R$ 5,22 no cartão",
    presRot: "Bônus liberado<br>até <b>20 de fevereiro</b>",
    presAlt: "Minicurso Consultório Inteligente no WhatsApp: 16 mensagens prontas em PDF e vídeo-tutorial passo a passo.",
    presente: "Para quem se inscreve no webinário até essa data.",
    botao: "Quero minha vaga e o bônus",
    botaoSem: "Garantir o meu lugar",
    detalhes: "Ver todos os detalhes do webinário",
    duvida: "Tirar uma dúvida no WhatsApp",
    zap: "Oi, Simone! Aqui é {nome}. Fiz o teste da caixa e tenho uma dúvida sobre o webinário Os 3 Segredos.",
    acabou: "{nome}, o webinário de 6 de março já aconteceu.",
    acabouTexto: "Me acompanha no Instagram @sicarneironeurociencia para saber do próximo.",
    refazer: "Refazer o teste"
  }
};
