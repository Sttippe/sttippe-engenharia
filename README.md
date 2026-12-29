# STTIPPE ENGENHARIA — Site institucional

Site institucional premium da STTIPPE ENGENHARIA, ferramentaria especializada em moldes de sopro, injeção e PET, desenvolvimento de produtos/embalagens plásticas e projetos industriais. HTML, CSS e JavaScript puros, sem build, pronto para GitHub Pages.

## Seções

- Hero dark premium azul-marinho/verde com visual de molde feito em CSS (sem imagens externas)
- Números de autoridade com contador animado
- Serviços: sopro, injeção, PET, modificação/manutenção, desenvolvimento de produtos, try out
- Processo em 5 etapas: briefing, projeto 3D, construção, try out, entrega
- Expertise técnica e sobre o engenheiro (Rodrigo Sttippe, 37 anos de experiência)
- Formulário de solicitação de orçamento que monta a mensagem e abre WhatsApp ou e-mail
- FAQ

## Como rodar

Abra o `index.html` no navegador ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publicar no GitHub Pages

1. Suba esta pasta para um repositório no GitHub
2. Settings → Pages → Branch `main` → Save

## Placeholders para trocar antes de divulgar

- **WhatsApp comercial**: em `script.js`, constante `WHATSAPP = "5511988559788"` — número comercial real do Rodrigo
- **E-mail**: `sttippe@gmail.com` aparece no `script.js` e no rodapé do `index.html` — e-mail real do Rodrigo
- **Endereço**: não exibido de propósito; adicionar apenas com endereço comercial confirmado
- **Fotos reais**: o visual do molde é CSS; fotos reais da ferramentaria e de moldes podem substituir/complementar quando houver autorização

## Stack

HTML5 · CSS3 (gradientes, glassmorphism, animações com IntersectionObserver) · JavaScript puro (validação, montagem de mensagem, contadores)

## Solicitação de orçamento

O formulário "Solicitar orçamento" tem duas saídas para o cliente: **Enviar pelo WhatsApp** (ação principal, mensagem formatada para o número comercial do Rodrigo) e **Enviar por e-mail** (`sttippe@gmail.com`). A ferramenta interna de orçamentos não é exposta ao cliente no site. A seção **Contato** traz Rodrigo Sttippe, Diadema/SP e Grande São Paulo, e-mail, LinkedIn e botão de WhatsApp — o número fica em um único lugar: constante `WHATSAPP` no topo do `script.js`.

## Caixa de pedidos (Supabase)

Além de WhatsApp/e-mail, cada envio do formulário grava o pedido na tabela `pedidos` do Supabase (constantes `SUPABASE_URL`/`SUPABASE_KEY` no topo do `script.js`, chave publicável protegida por RLS: visitante só insere, não lê). Se a gravação falhar, o envio por WhatsApp/e-mail acontece normalmente. O Rodrigo lê os pedidos na ferramenta de orçamentos, botão **Pedidos do site**, com login.
