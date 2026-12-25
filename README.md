# TeamPass — extensão de navegador

Extensão de navegador para acessar as credenciais de **qualquer servidor TeamPass** (da empresa ou o seu,
auto-hospedado) diretamente pela API REST, via HTTPS: busca, cópia de usuário/senha e preenchimento de formulários de login.

> Projeto independente e **não oficial**: não é afiliado aos autores do TeamPass. Ele só conversa com
> o servidor TeamPass que você configurar.

## Instalar no navegador (Edge, Chrome e Chromium)

A extensão pronta está na pasta [`dist/chromium`](dist/chromium). Não é preciso instalar Node nem rodar comandos.

1. Nesta página, clique em **Code → Download ZIP** e extraia em uma pasta que não será apagada.
2. Abra `edge://extensions` (Edge) ou `chrome://extensions` (Chrome e Chromium) e ative o **Modo de desenvolvedor**.
3. Clique em **Carregar sem pacote** (no Chrome, **Carregar sem compactação**) e escolha a pasta `dist/chromium`
   de dentro da pasta extraída, a que contém o `manifest.json`.
4. Clique no ícone do TeamPass, abra **Opções** e informe a URL do servidor e a chave de API.

## Instalar no Firefox

A extensão pronta está na pasta [`dist/firefox`](dist/firefox) (Firefox 140 ou mais recente).

1. Baixe e extraia o projeto como no passo 1 acima.
2. Abra `about:debugging#/runtime/this-firefox` e clique em **Carregar extensão temporária…**.
3. Escolha o arquivo `manifest.json` de dentro da pasta `dist/firefox`.

Carregada assim, a extensão **some ao fechar o Firefox**. Para instalar de forma permanente, o Firefox exige um
pacote assinado pela Mozilla: veja a seção 2.2 de [docs/INSTALACAO.md](docs/INSTALACAO.md).

## Instalar no Safari (Mac)

A extensão pronta está na pasta [`dist/safari`](dist/safari) (Safari 16.4 ou mais recente). **Ainda não foi testada em um Mac.**

1. Baixe e extraia o projeto como no passo 1 do Edge e Chrome.
2. No Safari, abra **Ajustes → Avançado** e ative os recursos para desenvolvedores web.
3. Em **Ajustes → Desenvolvedor**, clique em **Adicionar Extensão Temporária…** e escolha a pasta `dist/safari`.

Carregada assim, a extensão **some ao sair do Safari ou depois de 24 horas**. Para instalar de forma permanente, no
iPhone ou no iPad, veja a seção 5 de [docs/INSTALACAO.md](docs/INSTALACAO.md).

## Alterar o código

Edite em `src/`, nunca direto em `dist/`. Antes do commit, rode `npm run build` e inclua as pastas `dist/chromium`,
`dist/firefox` e `dist/safari` atualizadas. Não envie um build feito com `TEAMPASS_URL`, porque ele fica preso a um servidor.

## Versões

O que mudou em cada versão está no [CHANGELOG.md](CHANGELOG.md). Para lançar uma nova:

1. Rode `npm version 1.6.0 --no-git-tag-version`, trocando pelo número novo.
2. Descreva as mudanças no `CHANGELOG.md`.
3. Rode `npm test` e `npm run package`, faça o commit e envie para a `main`.
4. Crie a release `v1.6.0` no GitHub com os arquivos `chromium`, `firefox` e `safari` da pasta `releases/`.

Não troque os arquivos de uma versão já publicada: lance uma nova.

## Usar na empresa e em casa

A extensão funciona com **qualquer** TeamPass 3.x acessível por HTTPS. Basta informar nas Opções a URL do
servidor e a chave de API pessoal.

- Ela atende **um servidor por vez**. Para usar o TeamPass da empresa e o de casa no mesmo computador,
  instale a extensão em **perfis diferentes** do navegador (um por servidor). Cada perfil guarda a própria
  configuração e a própria sessão.
- Em casa, o TeamPass precisa de um certificado HTTPS **válido** para o navegador. Pode ser Let's Encrypt
  ou uma CA própria instalada no sistema. Extensões não aceitam certificado autoassinado sem confiança.
- Para gerar um pacote já apontando para o seu servidor: `TEAMPASS_URL=https://teampass.minha-casa.net npm run package`.

Uma única base de código gera pacotes para:

| Navegador | Status | Pacote |
|---|---|---|
| Google Chrome | **obrigatório** | `dist/chromium/` · `releases/teampass-extension-chromium.zip` |
| Chromium | **obrigatório** | idem |
| Mozilla Firefox | **obrigatório** | `dist/firefox/` · `releases/teampass-extension-firefox.zip` |
| Microsoft Edge, Brave, Vivaldi, Opera | suportado (mesmo pacote Chromium) | idem Chromium |
| Safari 16.4 ou mais recente | pacote pronto, **ainda não testado em um Mac** | `dist/safari/` · `releases/teampass-extension-safari.zip` |

Funciona em qualquer sistema operacional onde esses navegadores rodam (Arch Linux, CachyOS,
Debian, Ubuntu, Fedora, Linux Mint, Windows, macOS). Não há executáveis externos, serviços
locais nem Native Messaging: toda a comunicação acontece **dentro do navegador** com o
servidor TeamPass.

## Requisitos de desenvolvimento

- Node.js 20 ou superior e npm (Arch/CachyOS: `sudo pacman -S nodejs npm`; Debian/Ubuntu:
  pacote `nodejs` do NodeSource; Fedora: `sudo dnf install nodejs`; Windows/macOS: instalador
  oficial em nodejs.org).
- Nenhuma outra ferramenta de sistema. O build, os ícones e os arquivos zip são gerados em
  JavaScript puro.

```bash
npm install
npm run build            # dist/chromium, dist/firefox e dist/safari
npm run build:chromium   # só dist/chromium
npm run build:firefox    # só dist/firefox
npm run build:safari     # só dist/safari
npm run package          # build + releases/*.zip (inclui o zip de código-fonte para o AMO)
npm run test             # testes unitários e de build (node:test)
npm run lint:firefox     # validação oficial da Mozilla (web-ext lint)
npm run sign:firefox     # assinatura no AMO (canal unlisted) — ver docs/INSTALACAO.md
```

### Build corporativo com servidor fixo

```bash
TEAMPASS_URL=https://teampass.exemplo.com.br npm run package
```

A URL vira o servidor padrão e entra em `host_permissions`. Assim o usuário não precisa
conceder acesso manualmente. `TEAMPASS_GECKO_ID` muda o ID da extensão no Firefox. No Windows
(PowerShell), defina com `$env:TEAMPASS_URL="https://..."` antes do comando.

## Funcionalidades

**Visual:** segue o visual novo do TeamPass 3.2 (cabeçalho azul, cartões arredondados), com claro/escuro automático, logo vetorial, ícones alinhados à grade de pixels e a fonte do sistema.

**Popup (ícone na barra do navegador)**
- **Este site:** credenciais do site da aba atual, com preencher, copiar usuário, copiar senha e copiar chave privada (quando o item tem uma).
- **Pastas:** árvore de pastas do TeamPass, incluindo subpastas, com a contagem de itens. Clique para ver os itens.
- **Busca** em todas as pastas por nome, usuário, URL, pasta ou descrição, sem diferenciar acentos.
- **Detalhes do item:** usuário, senha (oculta, com botão de revelar), URL, e-mail, pasta, campos personalizados (como a chave privada, também oculta) e descrição. Cada campo tem botão de copiar. Também há "Abrir no TeamPass".
- **Novo item / editar:** nome, pasta, usuário, senha (com gerador e medidor de força), URL, e-mail e descrição.
- **Gerador de senhas:** tamanho de 8 a 64; maiúsculas, minúsculas, números e símbolos; opção de evitar caracteres ambíguos. Usa `crypto.getRandomValues` sem viés e mostra a entropia estimada.

**Integração com páginas (opcional, nas Opções), como no KeePassXC**
- Ícone dentro dos campos de usuário e senha. Ao clicar, abre a lista de credenciais do site; escolher uma preenche os campos.
- "Gerar senha forte" em formulários de cadastro ou troca de senha, preenchendo a nova senha e a confirmação.
- Ao enviar um login, a extensão oferece **salvar no TeamPass** (escolhendo nome e pasta) ou, se o usuário já existe com outra senha, **atualizar a senha**.
- Proteções:
  - a interface fica em Shadow DOM fechado e só responde a cliques reais;
  - a página só recebe credenciais do próprio domínio;
  - a senha capturada fica só na memória da sessão por até 3 minutos.

**Sessão e segurança**
- O login no TeamPass usa usuário, senha e a **chave de API pessoal** do usuário. A senha do usuário nunca é gravada.
- O token fica só em `storage.session` (memória). Ele é apagado ao fechar o navegador, por bloqueio manual, por inatividade (configurável) ou quando o token expira.
- **Manter conectado até fechar o navegador** (opcional, nas Opções): sem bloqueio por inatividade. A senha é pedida uma vez por sessão do navegador e, quando o token do TeamPass vence, a extensão entra de novo sozinha. A senha fica só na memória do navegador (`storage.session`, nunca em disco) e é apagada ao fechar o navegador ou clicar em Bloquear.
- Por que a senha é necessária: no TeamPass 3.1 o `/authorize` exige usuário, senha e chave de API. A senha decifra a chave privada do usuário, sem a qual o TeamPass não descriptografa os itens. A chave de API sozinha não basta.
- Configuração por política corporativa (`storage.managed`) no Chrome e no Firefox.

### Compatibilidade com versões do TeamPass

| Recurso | 3.1.4.x | 3.1.7+ / 3.2.x |
|---|---|---|
| Login, pastas, listar, ver, copiar, preencher | ✅ | ✅ |
| Criar item (popup e barra "Salvar") | ✅ | ✅ |
| Atualizar item ou senha | ❌ a API não tem essa ação; a extensão avisa e oferece "Abrir no TeamPass" | ✅ |
| Busca do site pelo servidor (`findByUrl`) | ❌ filtro local pelo domínio (automático) | ✅ |

As permissões de cada ação (criar, ler, atualizar) são definidas no TeamPass para a chave de API do usuário.

## Estrutura

```
src/
  manifest.mjs          gerador de manifest por navegador (fonte única)
  background/index.js   sessão, mensagens, preenchimento (SW no Chromium, event page no Firefox e no Safari)
  background/teampass.js cliente da API REST do TeamPass (testável no Node)
  popup/  options/      interface (idêntica nos navegadores)
  content/index.js      integração com páginas (ícone nos campos, menu, salvar/atualizar)
  inject/fill.js        função injetada na página para preencher o login (botão do popup)
  shared/               polyfill, URLs, configurações, mensagens
  static/               CSS compartilhado e schema de política do Chromium
scripts/                build.mjs, package.mjs, icons.mjs
test/                   testes (node --test)
docs/                   INSTALACAO.md, COMPATIBILIDADE.md
```

Veja [docs/INSTALACAO.md](docs/INSTALACAO.md) e [docs/COMPATIBILIDADE.md](docs/COMPATIBILIDADE.md).

## Requisitos no servidor TeamPass

- TeamPass 3.x com a API habilitada (Administração → API).
- No TeamPass 3.1, cada usuário tem a **própria chave de API**. Ela fica no perfil do usuário e precisa estar habilitada, com as permissões de leitura e criação (e de atualização, a partir da 3.1.7).
- Certificado HTTPS válido e confiável para o navegador. Extensões não podem ignorar erros
  de certificado.
- Se o servidor não tiver `item/findByUrl`, a extensão lista as pastas acessíveis e filtra
  localmente.
