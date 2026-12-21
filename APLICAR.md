# Aplicar: landing page atualizada, Élcio Serviços On e páginas legais

## O que muda

### Dados atualizados conforme o app e o painel

- **Teste grátis:** de 15 para **30 dias** no Plano Pro, mais a promoção **+1 mês grátis ao bater 100 vendas pelo app** no teste (o PDV não conta).
- **Preço do Plano Pro:** R$ 59,90 por mês, na página de distribuidores e na página do criador.
- **Créditos:** explicados como são hoje: cada crédito vale um pedido, 3 pedidos grátis no cadastro, pacotes de pedidos e 1 pedido de emergência por mês.
- **Pagamento na entrega** (Pix, dinheiro ou cartão), **entrega urgente**, **pedido agendado**, avaliações, verificação em duas etapas e o estoque que bloqueia venda sem saldo.
- O topo deixou de prometer "15 até 30 minutos" e passou a destacar o pagamento na entrega.
- "Como funciona" dizia "quatro passos" com três passos: corrigido.
- O telefone do rodapé estava com um dígito a mais: corrigido para (99) 99645-2760.

### Élcio Serviços On (igual ao Catálogos Online)

- **Página Sobre o criador (`/sobre`):**
  - Duas seções novas: **"O RottaCarga+ é um produto Élcio Serviços On"**, com botões para o WhatsApp e o site, e **"Cobranças e pagamentos"**.
  - A seção de cobranças explica a fatura (`ELCIO SERVICOS ON`), as formas de pagamento, o teste grátis, o cancelamento, a proteção do cartão e um aviso contra golpes.
  - O texto passou a dizer que você é **formado** no curso técnico.
- **Rodapé:** "Desenvolvido por Élcio Serviços On", com link para o site e para a seção de cobranças.
- **Página de distribuidores:** informa que a assinatura é cobrada em nome de Élcio Serviços On.

### Privacidade, Termos e LGPD

- Três páginas novas no site, no mesmo visual da landing:
  - `/termos`: Termos de Uso;
  - `/privacidade`: Política de Privacidade;
  - `/lgpd`: os seus direitos e como exercê-los.
- Os endereços `/terms`, `/privacy-policy` e `/politica-de-privacidade` também levam às páginas certas.
- O controlador dos dados aparece como **Élcio Reis (Élcio Serviços On), Caxias - MA**, sem CNPJ, porque ainda não há MEI.
- **Aviso de cookies (LGPD):** na primeira visita, o visitante aceita ou recusa os cookies do Google Analytics e do Google Ads. Ele pode mudar a escolha pelo link **Preferências de cookies**, no rodapé.

### Desempenho

- As fotos estavam muito pesadas e foram reduzidas, mantendo os mesmos nomes de arquivo:

  | Arquivo              | Antes  | Depois |
  | -------------------- | ------ | ------ |
  | `senac-logo.png`     | 24 MB  | 216 KB |
  | `foto-elcio.JPG`     | 2,8 MB | 157 KB |
  | `foto-professor.png` | 1,9 MB | 293 KB |

  Isso deixa a página bem mais rápida, o que ajuda também na qualidade dos anúncios do Google Ads.

### Onde mudar os dados depois

O arquivo **`src/config/site.js`** concentra contato, promoção, preço, links do painel e a versão dos documentos legais. Por exemplo, se o master mudar os dias de teste, altere `diasTeste` ali, e o site inteiro acompanha.

## Arquivos

- **Novos:**
  - `src/config/site.js`
  - `src/components/CookieBanner.jsx`
  - `src/pages/legal/LegalPage.jsx`
  - `src/pages/legal/Termos.jsx`
  - `src/pages/legal/Privacidade.jsx`
  - `src/pages/legal/Lgpd.jsx`
- **Alterados:**
  - `src/App.jsx`
  - em `src/components/`: `Navbar.jsx`, `Footer.jsx`, `Hero.jsx`, `Features.jsx`, `HowItWorks.jsx`, `Profiles.jsx`, `Novidades.jsx` e `AboutCTA.jsx`
  - em `src/pages/`: `Sobre.jsx` e `Distribuidores.jsx`
  - em `src/data/`: `faqs.jsx` e `steps.jsx`
  - as três imagens da tabela acima, em `src/assets/img/`

## Passos

### 1. Copiar os arquivos

Extraia o zip na raiz do projeto da landing, substituindo os arquivos.

### 2. Consentimento de cookies no `index.html` (obrigatório)

No `index.html`, cole o bloco abaixo **antes** da linha que carrega o `gtag.js` (`<script async src="https://www.googletagmanager.com/gtag/js?id=...">`):

```html
<script>
  // Consentimento padrão negado até o visitante aceitar (LGPD).
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
  });
</script>
```

Se já existir um `function gtag(){...}` mais abaixo no arquivo, pode deixá-lo como está.

Com isso, o Google só grava cookies depois do "Aceitar". O Google Ads continua estimando as conversões de quem recusar, pelo modo de consentimento.

### 3. Testar no computador

```powershell
npm install
npm run dev
```

Confira:

1. O aviso de cookies aparece na primeira visita. Depois de aceitar ou recusar, ele some e volta pelo link **Preferências de cookies** do rodapé.
2. As páginas `/termos`, `/privacidade` e `/lgpd` abrem com o topo escuro, e os links do rodapé funcionam.
3. A página `/sobre` mostra as seções **Élcio Serviços On** e **Cobranças e pagamentos**.
4. A página `/distribuidores` mostra os 30 dias, a faixa laranja da promoção das 100 vendas e o preço de R$ 59,90.
5. Os botões de WhatsApp abrem a conversa com o número (99) 99645-2760.

Depois, rode `npm run build`, que deve terminar sem erros.

### 4. Commits

```powershell
git add src/config/site.js src/data/faqs.jsx src/data/steps.jsx src/components/Hero.jsx src/components/Features.jsx src/components/HowItWorks.jsx src/components/Profiles.jsx src/components/Novidades.jsx src/pages/Distribuidores.jsx
git commit -m "feat(landing): atualizar dados conforme as novidades do app e do painel"

git add src/pages/Sobre.jsx src/components/AboutCTA.jsx src/components/Footer.jsx
git commit -m "feat(sobre): referenciar Elcio Servicos On e explicar as cobrancas"

git add src/pages/legal src/components/CookieBanner.jsx src/components/Navbar.jsx src/App.jsx index.html
git commit -m "feat(legal): adicionar termos, privacidade, lgpd e aviso de cookies"

git add src/assets/img/senac-logo.png src/assets/img/foto-elcio.JPG src/assets/img/foto-professor.png
git commit -m "perf(imagens): reduzir o peso das fotos da landing"

git push
```

## Depois de publicar

1. **Google Play Console:** se quiser, troque o link da Política de Privacidade do app para `https://SEU-DOMINIO/privacidade`. O link do painel (`/privacy-policy`) continua valendo.
2. **Master no app:** confira se **Teste grátis** está com **30 dias** e com o bônus de **100 vendas** ligado, para bater com o site.
3. **Stripe:** em **Configurações › Detalhes públicos da empresa**, deixe o nome comercial `Élcio Serviços On` e o descritor da fatura `ELCIO SERVICOS ON`, como no Catálogos Online. A página de cobranças informa esse nome.
4. **Painel web:** as páginas legais do painel continuam lá. Se quiser o mesmo texto nos dois lugares, me peça para atualizar as páginas `/terms`, `/privacy-policy` e `/lgpd` do painel.
