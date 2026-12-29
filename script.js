// ===== CONFIGURAÇÃO DE CONTATO (único lugar para trocar) =====
// WhatsApp comercial do Rodrigo (DDI+DDD+número, só dígitos)
const WHATSAPP = "5511988559788";
const EMAIL = "sttippe@gmail.com";

// Supabase: caixa de pedidos do site (chave publicável, protegida por RLS)
const SUPABASE_URL = "https://fbltrgtrwvfqtqffdtac.supabase.co";
const SUPABASE_KEY = "sb_publishable_cmCwThXr47Y0shgnyBfqOw_-lWxfg0b";

// Animações ao rolar
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visivel"); observador.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// Contadores de autoridade
document.querySelectorAll("[data-contador]").forEach((el) => {
  const alvo = Number(el.dataset.contador);
  const obs = new IntersectionObserver((entradas) => {
    if (!entradas[0].isIntersecting) return;
    obs.disconnect();
    let atual = 0;
    const passo = Math.max(1, Math.round(alvo / 40));
    const timer = setInterval(() => {
      atual += passo;
      if (atual >= alvo) { atual = alvo; clearInterval(timer); }
      el.textContent = atual;
    }, 30);
  }, { threshold: 0.4 });
  obs.observe(el);
});

// Formulário de orçamento
const form = document.getElementById("form-orcamento");
const erro = document.getElementById("erro-form");

function coletarDados() {
  const dados = new FormData(form);
  const pegar = (campo) => (dados.get(campo) || "").trim();
  const valores = {
    nome: pegar("nome"), contato: pegar("contato"), tipo: pegar("tipo"),
    peca: pegar("peca"), material: pegar("material"),
    cavidades: pegar("cavidades"), prazo: pegar("prazo"),
    descricao: pegar("descricao"),
  };
  if (!valores.nome || !valores.tipo || !valores.peca || !valores.descricao) {
    erro.textContent = "Preencha nome, tipo de trabalho, peça/produto e descrição para enviar.";
    return null;
  }
  erro.textContent = "";
  return valores;
}

// Grava o pedido na caixa de entrada da ferramenta. Falha aqui nunca bloqueia o envio.
let ultimoPedidoGravado = "";
function registrarPedido(valores) {
  const chave = JSON.stringify(valores);
  if (chave === ultimoPedidoGravado) return; // WhatsApp + e-mail do mesmo formulário = 1 pedido
  ultimoPedidoGravado = chave;
  fetch(`${SUPABASE_URL}/rest/v1/pedidos`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      nome: valores.nome,
      contato: valores.contato || "",
      tipo: valores.tipo || null,
      peca: valores.peca || null,
      material: valores.material || null,
      cavidades: valores.cavidades || null,
      prazo: valores.prazo || null,
      descricao: valores.descricao || null,
    }),
    keepalive: true,
  }).catch(() => { ultimoPedidoGravado = ""; });
}

function montarMensagem() {
  const valores = coletarDados();
  if (!valores) return null;
  registrarPedido(valores);
  const { nome, contato, tipo, peca, material, cavidades, prazo, descricao } = valores;
  const linhas = [
    "Olá, STTIPPE ENGENHARIA! Gostaria de solicitar um orçamento.",
    "",
    `Nome/empresa: ${nome}`,
    `Tipo de trabalho: ${tipo}`,
    `Peça/produto: ${peca}`,
  ];
  if (contato) linhas.push(`Contato: ${contato}`);
  if (material) linhas.push(`Material: ${material}`);
  if (cavidades) linhas.push(`Nº de cavidades: ${cavidades}`);
  if (prazo) linhas.push(`Prazo desejado: ${prazo}`);
  linhas.push("", `Descrição: ${descricao}`);
  return linhas.join("\n");
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const mensagem = montarMensagem();
  if (!mensagem) return;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`, "_blank");
});

document.getElementById("btn-email").addEventListener("click", () => {
  const mensagem = montarMensagem();
  if (!mensagem) return;
  const assunto = encodeURIComponent("Solicitação de orçamento — STTIPPE ENGENHARIA");
  window.location.href = `mailto:${EMAIL}?subject=${assunto}&body=${encodeURIComponent(mensagem)}`;
});

// Botão WhatsApp da seção de contato (usa o número configurado no topo)
const btnWhatsappContato = document.getElementById("btn-whatsapp-contato");
if (btnWhatsappContato) {
  const texto = encodeURIComponent("Olá, Rodrigo! Vim pelo site da STTIPPE ENGENHARIA e gostaria de falar sobre um projeto.");
  btnWhatsappContato.href = `https://wa.me/${WHATSAPP}?text=${texto}`;
}
