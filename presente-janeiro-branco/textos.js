// Textos do presente do Janeiro Branco. Sem gênero, sem travessão, sem diagnóstico, sem promessa.
// carta = trecho que entra na carta. suave = trecho usado no caminho delicado (luto ou momento muito difícil).
const T = {
  capa: { titulo: "Uma pausa para você.", tituloNome: "{nome}, uma pausa para você.", texto: "Antes de continuar no ritmo de sempre, que tal reservar alguns minutos para se ouvir?", assina: "com carinho", botao: "Quero fazer essa pausa", nota: "São só 3 minutinhos, e suas respostas são privadas." },
  combinado: {
    titulo: "Este momento é seu.",
    texto: "São 6 perguntas para olhar para si, uns 3 minutinhos. Responda com calma, do jeito que você está hoje. A cada resposta, um desenho cresce na tela. No fim, tem uma carta para você.",
    sigilo: "Suas respostas são privadas: ficam só neste aparelho. Ninguém recebe, nem eu.",
    botao: "Vamos começar"
  },
  perguntas: [
    { id: "momento", q: "Como você chega a este janeiro?", o: {
      leve: { t: "Com leveza", carta: "Você chegou a este janeiro com leveza. Que bom. Leveza também merece ser notada." },
      cansaco: { t: "Com cansaço", carta: "Você chegou a este janeiro com cansaço. O ano virou no calendário, mas o cansaço não obedece ao calendário." },
      automatico: { t: "No automático", carta: "Você chegou a este janeiro no automático. Os dias foram passando, e quase não houve tempo de perguntar como você estava." },
      esperanca: { t: "Com esperança e um pouco de medo", carta: "Você chegou a este janeiro com esperança e um pouco de medo. Os dois cabem na mesma página." },
      luto: { t: "Com saudade de quem perdi", delicado: "luto", carta: "Você chegou a este janeiro com saudade de quem perdeu. Saudade não tem prazo, e você não precisa ter pressa." },
      dificil: { t: "Num momento muito difícil", delicado: "dificil", carta: "Você chegou a este janeiro num momento muito difícil. Mesmo assim, reservou uns minutos para olhar para si." }
    }},
    { id: "noite", q: "Quando o dia termina e tudo fica quieto, o que a sua mente faz?", o: {
      repassa: { t: "Repassa o que deu errado", carta: "Quando tudo fica quieto, a sua mente repassa o que deu errado. O que deu certo quase nunca entra nessa lista." },
      amanha: { t: "Já começa a viver o amanhã", carta: "Quando tudo fica quieto, a sua mente já começa a viver o amanhã. A noite fica curta para quem vive dois dias de uma vez." },
      cobra: { t: "Cobra o que eu não fiz", carta: "Quando tudo fica quieto, a sua mente cobra o que ficou por fazer. É muita cobrança para o fim de um dia." },
      descansa: { t: "Descansa", carta: "Quando tudo fica quieto, a sua mente descansa. É um bom lugar para voltar sempre que precisar." },
      outra: { t: "Não sei dizer", carta: "Você ainda não sabe dizer o que a sua mente faz quando tudo fica quieto. Tudo bem não ter essa resposta hoje." }
    }},
    { id: "guardo", q: "O que você mais guarda sem contar para ninguém?", o: {
      preocupacao: { t: "Preocupação", carta: "Você costuma guardar preocupação em silêncio.", passo: "Escreva num papel a preocupação que mais volta. Só uma. Deixe o papel fora do quarto esta noite." },
      tristeza: { t: "Tristeza", carta: "Você costuma guardar tristeza em silêncio.", passo: "Escolha uma pessoa de confiança e mande só isto: “Hoje eu queria um pouco da sua companhia.”" },
      raiva: { t: "Raiva", carta: "Você costuma guardar raiva em silêncio.", passo: "Termine esta frase num papel, sem mostrar a ninguém: “O que me incomodou de verdade foi...”" },
      cansaco: { t: "Cansaço", carta: "Você costuma guardar cansaço em silêncio.", passo: "Escolha uma tarefa de hoje que pode esperar até amanhã. Deixe esperar." },
      nada: { t: "Quase nada. Eu costumo conversar", carta: "Você quase não guarda nada, porque costuma conversar.", passo: "Mande uma mensagem para quem costuma ouvir você: “É bom ter você por perto.”" },
      outra: { t: "Prefiro não dizer", carta: "Você preferiu não dizer o que guarda. Esse limite também é cuidado.", passo: "Separe cinco minutos hoje sem tela e sem tarefa. Só para você." }
    }},
    { id: "resposta", q: "Quando perguntam se está tudo bem, o que você responde?", o: {
      bem: { t: "“Tudo bem”, mesmo sem estar", carta: "Às vezes, você responde “tudo bem” mesmo sem estar." },
      assunto: { t: "Mudo de assunto", carta: "Às vezes, quando perguntam como você está, você muda de assunto." },
      poucos: { t: "Só conto para poucas pessoas", carta: "Quando perguntam, você conta a verdade para poucas pessoas. Ter com quem falar já é muito." },
      verdade: { t: "Falo como estou", carta: "Quando perguntam, você fala como está. Isso pede coragem." },
      ninguem: { t: "Quase ninguém pergunta", carta: "Quase ninguém pergunta se você está bem. Hoje, esta página perguntou." }
    }},
    { id: "lugar", q: "Na lista de quem você cuida, em que lugar você aparece?", o: {
      ultimo: { t: "Por último", carta: "E, na lista de quem você cuida, o seu nome aparece por último." },
      sobra: { t: "Quando sobra tempo", carta: "E, na lista de quem você cuida, o seu nome só aparece quando sobra tempo." },
      corpo: { t: "Quando o corpo reclama", carta: "E, na lista de quem você cuida, o seu nome só aparece quando o corpo reclama." },
      primeiros: { t: "Entre os primeiros", carta: "E, na lista de quem você cuida, o seu nome já está entre os primeiros. Conserve esse lugar." },
      esqueci: { t: "Esqueci de me colocar na lista", carta: "E, na lista de quem você cuida, faltou o seu nome. Ainda dá para escrever." }
    }},
    { id: "pagina", q: "Se a próxima página fosse só sua, o que viria primeiro?", o: {
      descanso: { t: "Descanso", carta: "Na sua próxima página, você colocou descanso em primeiro lugar.", frase: "Eu posso descansar antes de chegar ao limite." },
      paz: { t: "Paz", carta: "Na sua próxima página, você colocou paz em primeiro lugar.", frase: "A minha paz também importa." },
      coragem: { t: "Coragem", carta: "Na sua próxima página, você colocou coragem em primeiro lugar.", frase: "Eu posso ir com medo, um passo de cada vez." },
      alegria: { t: "Alegria", carta: "Na sua próxima página, você colocou alegria em primeiro lugar.", frase: "Eu abro espaço para o que me faz bem." },
      recomeco: { t: "Um recomeço", carta: "Na sua próxima página, você colocou um recomeço em primeiro lugar.", frase: "Eu posso recomeçar quantas vezes precisar." }
    }}
  ],
  acolhe: {
    luto: { titulo: "Sinto muito pela sua perda.", texto: "Você pode seguir no seu ritmo, ou parar por aqui. A carta continua sua." },
    dificil: { titulo: "Que bom que você está aqui.", texto: "Você não precisa dar conta de tudo hoje. Pode seguir no seu ritmo, ou parar por aqui." },
    segue: "Quero continuar", para: "Prefiro parar por hoje"
  },
  cvv: "", // a Simone pediu sem o telefone do CVV (27/12). Para voltar: "Se a dor apertar, ligue 188 (CVV). A ligação é gratuita e atende 24 horas."
  parar: { titulo: "Tudo bem parar por aqui.", texto: "Esta página espera por você. Se puder, fique hoje perto de alguém de confiança.", volta: "Voltar para a carta" },
  nome: { q: "Que nome eu escrevo na sua carta?", campo: "O seu primeiro nome", botao: "Ler a minha carta", pula: "Prefiro não dizer" },
  carta: {
    ola: "{nome},", olaSem: "Oi,",
    fecho2: "Não existe resposta certa aqui. Esta é só a página de hoje.",
    fecho2suave: "Você não precisa resolver nada hoje.",
    fecho3: "Uma página em branco não pede perfeição. Pede só a primeira linha, e você já começou.",
    fecho3suave: "A página em branco pode esperar. Ela continua sua amanhã, e depois também.",
    segue: "Continuar", ultimo: "Ver o meu passo de hoje"
  },
  passo: { rotulo: "Um passo pequeno para hoje", botao: "Ver a minha frase" },
  frase: { rotulo: "A sua frase para 2027", salvar: "Guardar a imagem", botao: "Continuar", segura: "Toque e segure na imagem para salvar.", envia: "Compartilhar", fecha: "Fechar" },
  convite: {
    titulo: "Se quiser conversar, estou por aqui. Pode contar comigo.",
    texto: "São {min} minutos pelo WhatsApp, sem custo e sem compromisso, para você contar o que apareceu na sua página.",
    suave: "Se e quando você quiser, podemos conversar por {min} minutos pelo WhatsApp, sem custo. Não precisa ser hoje.",
    previa: "A mensagem já vai pronta:",
    zap: "Oi, {dono}! Aqui é {nome}. Abri a carta do Janeiro Branco e gostaria de conversar.",
    zapSem: "Oi, {dono}! Abri a carta do Janeiro Branco e gostaria de conversar.",
    botao: "Quero conversar", refazer: "Abrir de novo",
    envie: "Envie este convite para alguém especial",
    envieTexto: "Fiz uma pausa e lembrei de você. São 6 perguntas para olhar para si e, no final, tem uma carta. Leva só 3 minutinhos."
  },
  acabou: { titulo: "Esta carta foi de janeiro.", texto: "Que bom que você veio. Se quiser conversar, o meu WhatsApp continua aberto.", botao: "Chamar no WhatsApp", zap: "Oi, {dono}! Abri a carta do Janeiro Branco e gostaria de conversar." }
};
