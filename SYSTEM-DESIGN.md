# System Design — Análise de Perfis de IA e painéis

Documento para Joel passar a outro agente. O agente deve construir o projeto com este mesmo processo e criar este arquivo, `SYSTEM-DESIGN.md`, dentro do projeto, na raiz ou em `docs/SYSTEM-DESIGN.md`, mantendo todas as regras abaixo.

Fonte: código que roda no espaço Análise de Perfis de IA, reconstruído em 14/12/2026, com as correções de Joel até 30/12/2026.

Aviso honesto: o texto original do componente que Joel colou no chat não ficou guardado. Os valores abaixo são os exatos do código em uso. Não apresentar reconstrução como texto original.

## Regra principal

- Mesmo tema em todos os espaços e painéis de trabalho em comum.
- Fundo principal escuro. Não usar tema claro como fundo principal nos painéis.
- Todo botão é liquid metal, sem exceção: menu lateral, abas, filtros, ações, copiar, aprovar, reprovar, corrigir e botões pequenos.
- Card principal é spotlight glow escuro.
- Sem contadores ovais grandes no topo.
- Sem selo azul separado no topo. Selo do topo, se existir, é liquid metal preto e prata.
- Sem emoji na interface.
- Números tabulares.
- Se um botão ficar fora do metal, está errado.
- Única exceção ao botão liquid metal: card de post clicável, que segue o spotlight glow.

## Base técnica

- **Backend / Núcleo em Blood (`anomalyco/blood`):**
  - **API e servidor HTTP:** `pkg/http` (`@derive(http.Api)`, `http.Server`, `http.Client` e `http.Call.Loopback` para testes sem rede).
  - **Banco de dados local:** `pkg/sql` + `pkg/bsqlite` (`@derive(sql.Row)` e `sql.sqlite.Memory` em testes).
  - **Serialização:** `std.Json` (`@derive(std.Json)`).
  - **TLS e Criptografia (produção):** `pkg/crypto/awslc` + `pkg/tls/awslc` (ou proxy reverso como Caddy/nginx na frente); não usar `tls.Unaudited` / `crypto.Unaudited` em produção.
  - **Testes e serviços:** `provide { ... }` para trocar relógio, sistema de arquivos (`std.sys.MemFs`), HTTP e SQLite em memória.
- **Frontend / Painel (seguindo este System Design):**
  - React e TypeScript.
  - Tailwind para layout.
  - Recharts só para gráficos.
  - CSS puro para os efeitos. Sem shadcn. Sem pasta `components/ui`. Sem pacote visual novo. Sem imagem para simular metal ou brilho.
  - *(Alternativa 100% Blood para UI futura: `pkg/ui/web` compilado para WebAssembly, caso decidam não manter camada React).*
- Efeitos em `client/src/theme.css` (ou `src/theme.css`), com trechos de uso em `client/src/App.tsx` (ou `src/App.tsx`).
- Componentes: `LiquidButton` para todo botão e classe `.spotlight` para card.
- Fonte de títulos e números: Archivo.
- Fonte de texto: system-ui.
- Tokens base registrados no código: fundo `#fafaf8`, superfície `#ffffff`, tinta `#16181a`, cinza `#6b7280`, linha `#e3e5e0`, acento `#0b5563`.
- Correção de Joel em 30/12/2026 para painéis: não usar a base clara como fundo principal. Painel usa fundo escuro igual ao Análise de Perfis de IA como ele quer ver, cards escuros e botões liquid metal.

## Menu lateral

- Computador: menu lateral estreito, 176px, fixo.
- Só nome da aba. Sem texto explicativo, sem descrição longa, sem ícone decorativo.
- Ordem das abas no Análise de Perfis de IA: Métricas, Perfis, Comentários e público, Roteiros.
- Cada item do menu é um botão liquid metal baixo, texto à esquerda, largura toda do menu.
- Aba ligada: liquid metal invertido, miolo prateado claro de `#ffffff` para `#c9d1db`, texto preto, peso 700, giro da borda em 1,8s e brilho externo.
- Aba desligada: miolo preto de `#262626` para `#050505`, texto `#e8eaed`, peso 600, borda metálica girando em 5s.
- Contagem de novidade pode entrar no nome da aba, por exemplo `Perfis (3 novos)`, sem contador oval grande separado.
- Celular: barra fixa no topo, abas lado a lado, uma aba aberta por vez.
- No celular, texto do botão quebra de linha em vez de cortar.
- Menu lateral não pode ficar com botão comum enquanto o resto está em liquid metal. A correção de Joel foi aplicar em tudo, não só em uma seção.

## Botões liquid metal

Classe: `.liquid-btn`. Componente: `LiquidButton`.

- Formato: cápsula, raio 999px.
- Altura mínima: 44px.
- Padding: `0.55rem 1.25rem`.
- Miolo: degradê preto de `#262626` para `#050505`.
- Texto: `#e8eaed`, peso 600.
- Borda: metálica prateada animada, degradê cônico, 1px, com máscara para aparecer só na borda.
- Cores da borda, nesta ordem: `#5b6470`, `#f9fafb`, `#8b95a3`, `#e8ecf1`, `#454d59`, `#f3f4f6`, `#7c8694`, `#ffffff`, voltando para `#5b6470`.
- Animação: giro completo da borda em 5 segundos, linear, infinito, sempre rodando.
- Implementação do giro: propriedade CSS `--angulo` registrada com `@property`, sintaxe `<angle>`, valor inicial `0deg`, animando até `360deg`.
- Sombra suave, com luz interna no topo.
- Mouse em cima: brilho sobe e giro acelera para 1,6s.
- Clique: botão afunda de leve, desce 1px, escala 0,98.
- Onda do clique: círculo branco nasce no ponto exato do clique, cresce e some em 0,6s. Elemento `.liquid-ripple`, fundo `rgba(255,255,255,0.55)`, sem receber toque.
- Ligado ou selecionado: metal invertido, miolo de `#ffffff` para `#c9d1db`, texto preto, peso 700, giro em 1,8s, brilho externo `0 0 18px rgba(255,255,255,0.35)`.
- Desabilitado: opacidade 0,55.
- Foco visível: contorno claro de 2px, afastamento de 2px.
- Movimento reduzido: `prefers-reduced-motion` desliga animação da borda e onda.
- Variantes: largura toda; menu lateral baixo com texto à esquerda; botão pequeno de reserva com altura mínima 36px e padding `0.35rem 0.9rem`; linha larga de lista com raio 26px e texto à esquerda para ranking; seletor de ordenação na mesma cápsula.
- Filtro ligado usa metal invertido. Filtro desligado usa metal preto.
- Aprovar, Reprovar e Corrigir também são liquid metal. Não usar verde, vermelho ou azul chapado para esses botões.

## Cards spotlight glow

Classe: `.spotlight`.

- Card escuro translúcido: `rgba(17,19,23,0.92)`.
- Blur de fundo: 8px.
- Borda: 1px `rgba(255,255,255,0.14)`.
- Raio: 14px.
- Sombra: `0 12px 32px rgba(0,0,0,0.22)`.
- Texto: `#f4f4f2`.
- Luz radial de 320px segue o mouse dentro do card: cor do brilho a 30% no centro, 10% em 42%, transparente em 68%.
- Borda acende perto do mouse: radial de 240px, cor do brilho a 95% no centro, 35% em 45%, transparente em 72%, só na borda de 1,5px, com máscara.
- Transição de opacidade: 0,35s.
- Só acende com mouse ou caneta em aparelho com hover. No celular, card escuro, limpo e legível, sem depender do efeito.
- Uma cor fixa por perfil, repetida no card do perfil, nos posts e na análise do mesmo perfil.
- Cores de brilho: azul `59 130 246`, roxo `168 85 247`, verde `34 197 94`, vermelho `239 68 68`, laranja `249 115 22`.
- Card de meta: brilho ciano `34 211 238`.
- Usar em card de perfil, card de post ou Reels, card de análise profunda, card de meta e card de proposta.
- Card de post inteiro clicável, prévia do post dentro do card, prévia não recebe toque.
- Foco visível na cor do brilho.
- Movimento reduzido desliga transição do brilho.

## Estrutura do Análise de Perfis de IA

### Aba Métricas

- Métricas somente do perfil próprio, `@iainfinito`. Nunca métrica dos perfis base nesta aba.
- Números reais com selo.
- Grade de números grandes.
- Tabela dos posts próprios.
- Card de meta com acelerador SVG de 0 a 100: vermelho, laranja, amarelo, ciano, verde. Ponteiro branco. Marcas 0, 25, 50, 75, 100. Simulação rotulada. Botão para voltar ao número real.
- Editar meta e cenário sintético.
- Gráfico de barras real azul-ciano contra sintético laranja, selo `DADOS SINTÉTICOS` sempre visível.
- Real e sintético nunca misturados.
- Sem seção de ganchos nesta aba.
- Rótulos calculados dos dados, para não vencerem: exemplo, total de visualizações somadas dos posts listados e período até a data da coleta.

### Aba Perfis

- Novidades dos perfis base no topo: selo Novo verde, selo Atualizou ciano, botões Analisar e gerar ideia, Marcar visto, Marcar tudo como visto, Coletar agora.
- Resumo em números grandes.
- Cards spotlight de perfil: foto redonda 64px, arroba, nome, selo, publicações, seguidores, seguindo, posts x Reels, engajamento médio, botão Ver posts e Reels.
- Engajamento médio: curtidas mais comentários, dividido por seguidores.
- Adicionar perfil: campo único. Colar link completo ou só arroba, com ou sem `@`. Buscar sozinho foto, nome, números, últimos 6 posts e Reels e análise profunda de 3. Sem preencher na mão. Se falhar, erro na tela e texto mantido.
- Ranking de melhores posts por engajamento, botões largos numerados em liquid metal, raio 26px.
- Grade de posts e Reels: filtro Todos, Posts, Reels com contagem. Ordenação por data ou engajamento. 2 colunas no celular, até 4 no computador.
- Detalhe do post no topo do bloco: post original incorporado dentro do aplicativo, leitura, gancho, título, roteiro, gerar, refazer, editar, copiar, apagar com confirmação, Gerar prompt para o Caju.
- Clicar no ranking, comentário ou novidade rola até o bloco filtrado, com post aberto.

### Aba Comentários e público

- Totais: comentários abertos, lidos, temas.
- Leitura por perfil e por post: palavra-código, pedido de link, pergunta, objeção, elogio, divulgação.
- Temas, pedidos e dores.
- Cruzamento entre perfis.
- Cada tema gera roteiro original, mantendo a essência, sem copiar.

### Aba Roteiros

- Análise profunda por post: gancho, o que foi dito ou mostrado, estrutura, papel da descrição, como replicar sem copiar, ideia original pronta.
- Botões: Copiar análise e ideia, Editar análise refazendo na hora, Editar à mão, Apagar com confirmação, Gerar prompt para o Caju.
- Bloco de ideia reutilizado em tema e cruzamento: gerar, copiar, editar, apagar, prompt.

## Componentes de apoio

- Avatar com foto guardada e iniciais de reserva.
- Copiar em 3 caminhos: automático, método antigo de seleção e caixa com texto selecionado para copiar à mão. Sem erro morto em vermelho no lugar do texto. Copiar tem que funcionar no aparelho de Joel primeiro, porque copiar o prompt para trazer ao chat é a ponte para gerar.
- Gerar prompt para o Caju: pergunta Carrossel ou Reels, prompt editável e copiável, sem copiar origem, sem inventar preço, serviço, endereço ou telefone, perguntando o brief que faltar, mostrar para aprovar antes de publicar.
- Post incorporado: iframe do Instagram a partir do link salvo, formato `https://www.instagram.com/p/ID/embed/` ou `/reel/ID/embed/`, preguiçoso, cabe na tela, sem estouro horizontal, aviso se demorar, botão pequeno de reserva para abrir fora.
- Prévia reduzida no card monta só perto da tela.
- Post original visível dentro do espaço, sem mandar Joel para fora.

## Painéis com o mesmo tema

Vale para Painel de Aprovação IA Infinito, Painel de Propostas 99Freelas e painel novo de trabalho em comum.

- Fundo principal preto ou escuro, igual ao Análise de Perfis de IA.
- Cards escuros spotlight.
- Todo botão liquid metal, incluindo filtro de status, Aprovar, Reprovar e Corrigir.
- Filtro ativo: prata claro com texto preto.
- Sem contadores ovais grandes no topo. Contagem entra no filtro ou em texto simples.
- Sem selo azul separado no topo. Selo do topo é liquid metal preto e prata.
- Título claro, texto de apoio cinza claro, leitura fácil no celular e no notebook.
- Preservar dados, posts, propostas, aprovados, pendentes e ações ao trocar o tema.
- Não publicar, enviar ou alterar dado externo só por trocar o tema.

## CSS de referência

```css
:root {
  --fundo: #fafaf8;
  --superficie: #ffffff;
  --tinta: #16181a;
  --cinza: #6b7280;
  --linha: #e3e5e0;
  --acento: #0b5563;
  --fonte-titulo: Archivo, system-ui, sans-serif;
  --fonte-texto: system-ui, sans-serif;
}

.spotlight {
  position: relative;
  background: rgba(17, 19, 23, 0.92);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
  color: #f4f4f2;
  overflow: hidden;
}
.spotlight::before {
  content: "";
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(var(--glow) / 0.30) 0%, rgb(var(--glow) / 0.10) 42%, transparent 68%);
  opacity: 0;
  transition: opacity 0.35s;
  pointer-events: none;
}
.spotlight::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 14px;
  padding: 1.5px;
  background: radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--glow) / 0.95) 0%, rgb(var(--glow) / 0.35) 45%, transparent 72%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.35s;
  pointer-events: none;
}
@media (hover: hover) and (pointer: fine) {
  .spotlight:hover::before,
  .spotlight:hover::after { opacity: 1; }
}
.glow-azul { --glow: 59 130 246; }
.glow-roxo { --glow: 168 85 247; }
.glow-verde { --glow: 34 197 94; }
.glow-vermelho { --glow: 239 68 68; }
.glow-laranja { --glow: 249 115 22; }
.glow-ciano { --glow: 34 211 238; }

.liquid-btn {
  position: relative;
  border-radius: 999px;
  min-height: 44px;
  padding: 0.55rem 1.25rem;
  background: linear-gradient(#262626, #050505);
  color: #e8eaed;
  font-weight: 600;
  border: 1px solid transparent;
  white-space: normal;
  cursor: pointer;
}
.liquid-btn::before {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: 999px;
  padding: 1px;
  background: conic-gradient(from var(--angulo, 0deg), #5b6470, #f9fafb, #8b95a3, #e8ecf1, #454d59, #f3f4f6, #7c8694, #ffffff, #5b6470);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: liquid-giro 5s linear infinite;
  pointer-events: none;
}
@property --angulo {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}
@keyframes liquid-giro {
  to { --angulo: 360deg; }
}
.liquid-btn:hover::before { animation-duration: 1.6s; }
.liquid-btn:active { transform: translateY(1px) scale(0.98); }
.liquid-ripple {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.55);
  transform: translate(-50%, -50%) scale(0);
  animation: liquid-onda 0.6s ease-out forwards;
  pointer-events: none;
}
@keyframes liquid-onda {
  to { transform: translate(-50%, -50%) scale(1); opacity: 0; }
}
.liquid-btn.ativo {
  background: linear-gradient(#ffffff, #c9d1db);
  color: #000;
  font-weight: 700;
  box-shadow: 0 0 18px rgba(255, 255, 255, 0.35);
}
.liquid-btn.ativo::before { animation-duration: 1.8s; }
.liquid-btn:disabled { opacity: 0.55; }
.liquid-btn:focus-visible {
  outline: 2px solid #e8eaed;
  outline-offset: 2px;
}
.liquid-btn.largura-toda { width: 100%; }
.liquid-btn.menu-lateral { text-align: left; justify-content: flex-start; }
.liquid-btn.pequeno { min-height: 36px; padding: 0.35rem 0.9rem; }
.liquid-btn.linha-lista { border-radius: 26px; text-align: left; width: 100%; }
@media (prefers-reduced-motion: reduce) {
  .liquid-btn::before, .liquid-ripple { animation: none; }
  .spotlight::before, .spotlight::after { transition: none; }
}
```
