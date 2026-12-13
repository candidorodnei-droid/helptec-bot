const 【entity-express¦canonical_name=express】 = require('【entity-express¦canonical_name=express】');
const 【entity-axios¦canonical_name=axios】 = require('【entity-axios¦canonical_name=axios】');
const app = 【entity-express¦canonical_name=express】();
app.use(【entity-express¦canonical_name=express】.json());

const TOKEN = process.env.TOKEN || process.env.WHATSAPP_TOKEN;
const PHONE_ID = process.env.PHONE_ID || process.env.PHONE;
const VERIFY = process.env.VERIFY || process.env.VERIFY_TOKEN || "helptec123";

const historico = {};

app.get('/', (req, res) => {
  res.send('Bot Helptec na nuvem rodando');
});

app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === VERIFY) {
    res.send(req.query['hub.challenge']);
  } else res.sendStatus(403);
});

app.post('/webhook', async (req, res) => {
  try {
    const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (msg) {
      const de = msg.from;
      const texto = msg.text?.body || "";
      const t = texto.toLowerCase();
      if (!historico[de]) historico[de] = 0;
      historico[de]++;
      let resposta = "";
      if (t.includes("preço") || t.includes("preco") || t.includes("valor") || t.includes("quanto") || t.includes("custa") || t.includes("orçamento") || t.includes("orcamento")) {
        resposta = "Aqui na Helptec a gente não passa preço sem avaliar o equipamento no escritório. Me fala qual o modelo e o defeito que eu já deixo seu agendamento encaminhado. Atendemos das 9h às 14h com agendamento prévio. Site: helptecinformatica.com.br";
      } else if (t.includes("impressora")) {
        resposta = "A gente não trabalha com impressora, só PC e notebook. Mas se for PC ou notebook eu te ajudo agora! Me fala o modelo e o defeito?";
      } else if (t.includes("horario") || t.includes("horário") || t.includes("abre") || t.includes("fecha") || t.includes("agendar") || t.includes("agendamento") || t.includes("marcar")) {
        resposta = "Atendemos das 9h às 14h, só com agendamento prévio. Me fala seu nome, se é PC ou notebook, o modelo e o defeito que eu já deixo encaminhado. Site: helptecinformatica.com.br";
      } else if (t.includes("oi") || t.includes("ola") || t.includes("olá") || t.includes("bom dia") || t.includes("boa tarde") || t.includes("boa noite") || t.includes("tudo bem")) {
        if (historico[de] === 1) {
          resposta = "Olá! Aqui é a assistente da Helptec Informática. O que você precisa? É PC ou notebook? Qual o defeito?";
        } else {
          resposta = "Oi de novo! Me conta o que tá acontecendo com seu PC ou notebook? Qual o modelo e o defeito?";
        }
      } else {
        if (historico[de] <= 1) {
          resposta = "Entendi! Me fala se é PC ou notebook, o modelo e qual o defeito que eu já te ajudo. Atendemos das 9h às 14h com agendamento.";
        } else if (historico[de] === 2) {
          resposta = "Desculpa, acho que não consegui te ajudar por aqui. Me deixa seu nome e o que você precisa que o técnico te chama no horário de atendimento, das 9h às 14h. Ou se preferir, vê no site helptecinformatica.com.br";
        } else {
          resposta = "Já anotei aqui pra você, o técnico vai te chamar no horário de atendimento, das 9h às 14h. Obrigado pela paciência! Qualquer coisa, site: helptecinformatica.com.br";
        }
      }
      await axios.post(`https://graph.facebook.com/v21.0/${PHONE_ID}/messages`, {
        messaging_product: "whatsapp",
        to: de,
        text: { body: resposta }
      }, { headers: { Authorization: `Bearer ${TOKEN}` } });
    }
  } catch(e) { console.log("ERRO:", e.response?.data || e.message); }
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Bot Helptec rodando - sem repetir"));
