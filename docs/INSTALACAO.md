# Instalação e distribuição

## Instalação rápida por comandos (Edge, Chrome e Chromium)

Os comandos baixam o pacote pronto da página de Releases e extraem em uma pasta fixa. Não é
preciso ter Node. Como o repositório é privado, o download usa o GitHub CLI (`gh`) com uma
conta que tenha acesso a ele.

Se você já tem o arquivo `teampass-extension-chromium.zip`, pule o `gh` e use só o comando de
extrair, trocando o caminho do ZIP.

### Windows (PowerShell)

1. Instale o GitHub CLI e entre na sua conta (só na primeira vez). Depois de instalar, feche e
   abra o PowerShell antes do `gh auth login`:

```powershell
winget install --id GitHub.cli
```

```powershell
gh auth login
```

2. Baixe e extraia a extensão:

```powershell
gh release download -R LuanNether/teampass-extension -p teampass-extension-chromium.zip -D "$env:TEMP" --clobber
```

```powershell
Expand-Archive -Path "$env:TEMP\teampass-extension-chromium.zip" -DestinationPath "$env:USERPROFILE\teampass-extensao" -Force
```

A extensão fica em `C:\Users\<seu-usuário>\teampass-extensao`.

### Linux

1. Instale o GitHub CLI e o `unzip` (só na primeira vez), conforme a distribuição:

```bash
# Debian, Ubuntu e Mint
sudo apt update && sudo apt install -y gh unzip

# Fedora
sudo dnf install -y gh unzip

# Arch e CachyOS
sudo pacman -S --needed github-cli unzip
```

2. Entre na sua conta (só na primeira vez):

```bash
gh auth login
```

3. Baixe e extraia a extensão:

```bash
gh release download -R LuanNether/teampass-extension -p teampass-extension-chromium.zip -D /tmp --clobber
unzip -o /tmp/teampass-extension-chromium.zip -d "$HOME/teampass-extensao"
```

A extensão fica em `~/teampass-extensao`.

### Carregar no navegador (Windows e Linux)

O navegador não permite fazer esta parte por comando:

1. Abra `edge://extensions` (Edge) ou `chrome://extensions` (Chrome e Chromium).
2. Ative o **Modo de desenvolvedor**.
3. Clique em **Carregar sem pacote** (no Chrome, **Carregar sem compactação**) e escolha a
   pasta `teampass-extensao`. Não apague nem mova essa pasta depois.
4. Siga a [primeira configuração](#3-primeira-configuração-todos-os-navegadores).

**Atualizar:** repita os comandos de baixar e extrair e clique em ↻ no cartão da extensão.

### Gerar o pacote a partir do código

Alternativa para desenvolvimento, com Git e Node 20 ou mais recente. Os comandos são os mesmos
no Windows e no Linux (se o PowerShell bloquear o `npm`, use `npm.cmd`):

```bash
gh repo clone LuanNether/teampass-extension
cd teampass-extension
npm ci
npm run build:chromium
```

Depois, carregue a pasta `dist/chromium/` no navegador. Para o Firefox, veja a seção 2.

## Pacotes gerados pelo projeto

Gere os pacotes com `npm run package`. Saídas:

- `dist/chromium/`, `dist/firefox/` e `dist/safari/`: pastas descompactadas, para carregamento manual.
- `releases/teampass-extension-chromium.zip`: Chrome Web Store, Edge Add-ons ou distribuição interna.
- `releases/teampass-extension-firefox.zip`: envio ao addons.mozilla.org (AMO) para assinatura.
- `releases/teampass-extension-safari.zip`: empacotador do Safari (seção 5).
- `releases/teampass-extension-source.zip`: código-fonte exigido pelo AMO na revisão.

## 1. Google Chrome e Chromium: carregamento manual

1. Abra `chrome://extensions` (no Chromium, o mesmo endereço).
2. Ative **Modo do desenvolvedor** (canto superior direito).
3. Clique em **Carregar sem compactação** e selecione a pasta `dist/chromium/`.
4. Fixe o ícone na barra e abra **Opções** para informar a URL do TeamPass e a chave de API.
5. Ao salvar, o navegador pede permissão de acesso ao servidor. Aceite.

Observações:
- A extensão carregada assim continua instalada após reiniciar. O Chrome pode mostrar um
  aviso sobre extensões em modo de desenvolvedor.
- Para atualizar, rode `npm run build:chromium` e clique em ↻ no cartão da extensão.
- O Chrome no Windows e no macOS **não instala `.crx` de fora da Chrome Web Store** em máquinas
  não gerenciadas. Use o carregamento manual, a Web Store (pode ser *não listada* ou *privada*
  ao domínio Google Workspace) ou a política corporativa (seção 4).

### Edge, Brave, Vivaldi e Opera

O mesmo pacote `dist/chromium/` funciona:

- Edge: `edge://extensions` → **Modo de desenvolvedor** → **Carregar sem pacote**.
- Brave: `brave://extensions` → **Modo do desenvolvedor** → **Carregar sem compactação**.
- Publicação: o zip Chromium pode ser enviado ao Partner Center do Edge Add-ons.

## 2. Firefox

### 2.1 Teste temporário (desenvolvimento)

1. Abra `about:debugging#/runtime/this-firefox`.
2. **Carregar extensão temporária…** → selecione `dist/firefox/manifest.json`.
3. A extensão some ao fechar o Firefox. É o fluxo normal de desenvolvimento.

Alternativa: `npx web-ext run --source-dir dist/firefox` abre um perfil limpo com a extensão.

### 2.2 Assinatura obrigatória

O Firefox de versão **Release** e **Beta** (incluindo o pacote `firefox` do Arch, CachyOS,
Debian, Ubuntu, Fedora e Mint, além de Windows e macOS) **só instala de forma permanente
extensões assinadas pela Mozilla**. Isso vale também para distribuição interna. Há duas opções:

- **Unlisted (recomendado para uso interno):** a Mozilla assina, mas a extensão não aparece
  no catálogo público. Você recebe um `.xpi` para distribuir.
  1. Crie uma conta de desenvolvedor em addons.mozilla.org e gere as credenciais de API
     (Ferramentas → Gerenciar chaves de API).
  2. Rode:
     ```bash
     export WEB_EXT_API_KEY=user:xxxx:yyy
     export WEB_EXT_API_SECRET=zzzz
     npm run sign:firefox
     ```
     O `.xpi` assinado é salvo em `releases/`.
  3. Como o código é empacotado pelo esbuild, o AMO pode pedir o código-fonte. Envie
     `releases/teampass-extension-source.zip`. Para reproduzir: `npm ci && npm run build:firefox`.
- **Listed:** publicação pública no AMO, com revisão. Não é indicado para uma ferramenta interna.

O ID da extensão (`browser_specific_settings.gecko.id`, padrão
`teampass-browser-extension@selfhosted`) **não pode mudar** entre versões assinadas.

Firefox **Developer Edition**, **Nightly** e **ESR** aceitam `.xpi` sem assinatura se
`xpinstall.signatures.required = false` estiver em `about:config` (no ESR, também por
política). Só use isso em ambientes de teste.

Versão mínima: Firefox 140 (ESR 140 ou mais recente).

## 3. Primeira configuração (todos os navegadores)

1. Clique no ícone → **Opções**.
2. Informe a **URL do TeamPass** (HTTPS), a **Chave de API** e, se quiser, o usuário padrão
   e o tempo de bloqueio.
3. **Salvar e conceder acesso**: aceite o pedido de permissão para o domínio do TeamPass.
4. No popup, entre com usuário e senha do TeamPass.

## 4. Distribuição corporativa

### Chrome / Chromium / Edge (políticas)

Opção A, recomendada: publique na Chrome Web Store como **privada** (Google Workspace) ou
**não listada** e force a instalação:

```json
{
  "ExtensionInstallForcelist": ["<ID-da-extensão>;https://clients2.google.com/service/update2/crx"]
}
```

Opção B, auto-hospedada: empacote `dist/chromium` como `.crx` (`chrome --pack-extension`) e
hospede o `.crx` com um `updates.xml`. A política aponta para essa URL. No Windows e no macOS,
isso só funciona em máquinas gerenciadas (domínio AD, MDM ou Chrome Enterprise Core).

Onde ficam as políticas:
- Linux (Chrome): `/etc/opt/chrome/policies/managed/teampass.json`
- Linux (Chromium): `/etc/chromium/policies/managed/teampass.json`
- Windows: GPO / `HKLM\Software\Policies\Google\Chrome` (Edge: `...\Microsoft\Edge`)
- macOS: perfil de configuração (`com.google.Chrome`)

Configuração gerenciada da extensão (lida via `storage.managed`, campos bloqueados nas opções):

```json
{
  "3rdparty": {
    "extensions": {
      "<ID-da-extensão>": {
        "serverUrl": "https://teampass.exemplo.com.br",
        "apiKey": "CHAVE",
        "autoLockMinutes": 15
      }
    }
  }
}
```

No Windows, o equivalente fica em
`HKLM\Software\Policies\Google\Chrome\3rdparty\extensions\<ID>\policy`.

### Firefox (policies.json)

Distribua o `.xpi` **assinado** (unlisted) em um servidor HTTPS interno e crie `policies.json`:

- Linux: `/etc/firefox/policies/policies.json`
- Windows: `C:\Program Files\Mozilla Firefox\distribution\policies.json` (ou GPO com os modelos ADMX da Mozilla)
- macOS: `/Applications/Firefox.app/Contents/Resources/distribution/policies.json` (ou perfil MDM)

```json
{
  "policies": {
    "ExtensionSettings": {
      "teampass-browser-extension@selfhosted": {
        "installation_mode": "force_installed",
        "install_url": "https://intranet.exemplo.com.br/extensoes/teampass-extension.xpi"
      }
    },
    "3rdparty": {
      "Extensions": {
        "teampass-browser-extension@selfhosted": {
          "serverUrl": "https://teampass.exemplo.com.br",
          "apiKey": "CHAVE",
          "autoLockMinutes": 15
        }
      }
    }
  }
}
```

### Permissão de acesso ao servidor em implantações gerenciadas

Uma URL configurada por política **não concede** permissão de rede automaticamente. Em
implantações em massa, gere o pacote com o servidor fixo:

```bash
TEAMPASS_URL=https://teampass.exemplo.com.br npm run package
```

Assim o domínio entra em `host_permissions` e é concedido na instalação, nos dois navegadores.

## 5. Safari (macOS, iPhone e iPad)

Versão mínima: Safari 16.4. O pacote ainda **não foi testado em um Mac**: siga o checklist de
[COMPATIBILIDADE.md](COMPATIBILIDADE.md) antes de distribuir. Os nomes dos menus podem variar
conforme a versão do Safari.

### 5.1 Teste temporário no Mac (sem Xcode)

1. Em **Ajustes → Avançado**, ative os recursos para desenvolvedores web.
2. Em **Ajustes → Desenvolvedor**, clique em **Adicionar Extensão Temporária…** e escolha a
   pasta `dist/safari/` ou o arquivo `teampass-extension-safari.zip`.
3. O Safari remove a extensão ao ser encerrado ou depois de 24 horas.

### 5.2 Aplicativo com o Xcode (Mac)

No Safari, uma extensão instalada de forma permanente faz parte de um aplicativo. Troque
`com.exemplo.teampass` por um identificador da sua empresa:

```bash
npm run build:safari
xcrun safari-web-extension-packager dist/safari --app-name "TeamPass" \
  --bundle-identifier com.exemplo.teampass --project-location "$HOME/teampass-safari"
```

Em versões antigas do Xcode, o comando se chama `safari-web-extension-converter`. No Xcode,
clique em **Run** e ative a extensão em **Ajustes → Extensões** do Safari. Sem uma conta de
desenvolvedor da Apple, é preciso marcar **Permitir extensões não assinadas** (Ajustes →
Desenvolvedor) toda vez que o Safari for aberto.

### 5.3 Distribuir para a equipe

É preciso participar do Apple Developer Program (pago). O App Store Connect tem um empacotador
on-line que **não exige Mac nem Xcode**:

1. Em [App Store Connect](https://appstoreconnect.apple.com), crie o registro do aplicativo.
2. Em **Users and Access → Xcode Cloud → Safari Web Extension Packager**, envie
   `releases/teampass-extension-safari.zip` (gerado por `npm run package`).
3. Distribua pelo TestFlight ou pela App Store, para Mac, iPhone e iPad.

### Limitações no Safari

- Não há configuração por política (`storage.managed`). Para fixar o servidor, use `TEAMPASS_URL`.
- A área de transferência não é limpa automaticamente depois de copiar uma senha.
