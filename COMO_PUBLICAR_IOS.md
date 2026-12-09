# Como publicar o Delícias com Chia na App Store

Ordem dos passos: segurança → servidor → GitHub → conta Apple → Codemagic → TestFlight → envio para revisão.
Não precisa de Mac.

---

## 0. Segurança (fazer primeiro)

1. **Chave da Anthropic:** estava escrita no código do servidor (já foi removida). Gere uma chave nova em console.anthropic.com → API Keys, apague a antiga e cole a nova no Render (Environment → `ANTHROPIC_API_KEY`).
2. **Token do GitHub:** o arquivo `chia-app/.git/config` tem um token `ghp_...` dentro do endereço do repositório. Revogue em github.com → Settings → Developer settings → Personal access tokens e use o GitHub Desktop (passo 2), que guarda o login com segurança.

---

## 1. Servidor (Render): conferência de quem comprou

O app pergunta ao servidor `dc-digital-agentes` se o e-mail comprou. A lista de compradoras fica numa aba **"Alunas"** do Google Sheets.

**Variáveis no Render (Environment):**

| Variável | O que colocar |
|---|---|
| `GOOGLE_SHEET_ID` | ID da planilha (o trecho do link entre `/d/` e `/edit`) |
| `GOOGLE_CREDENTIALS_PATH` | `/etc/secrets/service_account.json` |
| `ACESSO_WEBHOOK_TOKEN` | Uma senha longa inventada por você (ex.: `chia-8f3k29dk2l`) |
| `ALUNAS_EMAILS` | E-mails sempre liberados, separados por vírgula. Inclua o da conta de teste da Apple, ex.: `revisao.apple@seudominio.com` |

No Render → Secret Files, adicione `service_account.json` (credencial de conta de serviço do Google Cloud) e compartilhe a planilha com o e-mail dessa conta de serviço como Editor.

**Importar quem já comprou:** exporte as vendas aprovadas da Lastlink e da Hotmart e cole na aba "Alunas" com as colunas:
`Email | Nome | Plataforma | Data | Status` (Status = `ativo`). A Jéssica também pode digitar e-mails à mão.

**Webhooks (liberam novas compras sozinhos e bloqueiam reembolsos):**
- Lastlink → Integrações → Webhook:
  `https://dc-digital-agentes-g723.onrender.com/webhook/acesso/lastlink?token=SEU_TOKEN`
- Hotmart → Ferramentas → Webhooks (eventos: compra aprovada, reembolso, chargeback):
  `https://dc-digital-agentes-g723.onrender.com/webhook/acesso/hotmart?token=SEU_TOKEN`

Depois de configurar, faça uma compra de teste (ou use o botão de teste do webhook) e confira se o e-mail aparece na aba.

> O servidor gratuito do Render "dorme". A primeira conferência do dia pode levar até 1 minuto. O app avisa isso na tela.

---

## 2. Subir os arquivos para o GitHub

1. Instale o **GitHub Desktop** (desktop.github.com) e entre com a conta `nutrijessicarabelo`.
2. File → Add local repository → escolha a pasta `chia-app`.
3. Faça o commit e clique em **Push**.

Isso também atualiza o site `nutrijessicarabelo.github.io/chia-app` (nova versão do app + `privacidade.html`).
Quem já usava o app no navegador continua com acesso completo. Quem entrar pela primeira vez no navegador precisa estar na aba "Alunas".

**Antes do push:** abra `privacidade.html` e troque `[E-MAIL DE CONTATO DA JÉSSICA]` pelo e-mail real.

---

## 3. Conta de desenvolvedor da Apple (Jéssica)

1. A Jéssica entra em **developer.apple.com/programs** com o Apple ID dela (com verificação em dois fatores) e assina o programa: **US$ 99/ano**.
   - Pessoa física: aprovação em 1–2 dias.
   - Empresa: precisa de CNPJ e número D-U-N-S (grátis, alguns dias).
2. Ela pode te adicionar como membro em App Store Connect → Usuários e Acesso (função **Admin** ou **App Manager**), para você fazer o resto.
3. Em **App Store Connect → Apps → +  → Novo app**:
   - Plataforma: iOS · Nome: **Delícias com Chia** · Idioma: Português (Brasil)
   - ID do pacote (Bundle ID): `com.nutrijessicarabelo.deliciascomchia` (se não aparecer na lista, registre em developer.apple.com → Identifiers)
   - SKU: `deliciascomchia`
4. Abra o app criado → Informações do app → copie o **Apple ID** (número). Cole em `codemagic.yaml` no lugar de `0000000000` e faça push de novo.
5. **Chave de API** (para o Codemagic enviar o app): Usuários e Acesso → Integrações → App Store Connect API → **+**, acesso **App Manager**. Baixe o arquivo `.p8` (só dá para baixar uma vez) e anote o **Issuer ID** e o **Key ID**.

---

## 4. Codemagic (compila no Mac da nuvem)

1. Crie conta em **codemagic.io** entrando com o GitHub e adicione o repositório `chia-app`.
2. Teams → Integrations → **Developer Portal** → Connect: dê o nome exato **`Chave App Store`**, preencha Issuer ID, Key ID e envie o `.p8`.
3. No app, escolha "codemagic.yaml" como configuração e clique em **Start new build** (workflow `ios-app-store`).
4. Em ~15–25 min o app é enviado ao TestFlight. Os certificados são criados automaticamente.

O plano gratuito do Codemagic tem 500 minutos de Mac por mês, suficiente para várias compilações.

---

## 5. Testar no iPhone (TestFlight)

1. Instale o app **TestFlight** no iPhone.
2. App Store Connect → seu app → TestFlight → adicione seu e-mail como testador interno.
3. Teste: login com e-mail comprador (completo) e com e-mail qualquer (versão gratuita), abrir PDFs, lembrete diário, contador de calorias.

---

## 6. Página na App Store e envio para revisão

**Textos sugeridos**
- **Subtítulo:** Receitas, protocolo e treinos
- **Palavras-chave:** chia,receitas,emagrecer,dieta,saudável,protocolo,cardápio,fit,sem glúten,nutricionista
- **Categoria:** Saúde e fitness (secundária: Comida e bebida)
- **URL da política de privacidade:** `https://nutrijessicarabelo.github.io/chia-app/privacidade.html`
- **Classificação etária:** responda o questionário; deve ficar 4+ (ou 12+ se marcar conteúdo médico/tratamento informativo).

**Capturas de tela:** obrigatório o tamanho de iPhone 6,9" (1320 × 2868) ou 6,5" (1284 × 2778). Tire no iPhone pelo TestFlight (no mínimo 3: Início, Receitas, Protocolo).

**Privacidade do app (questionário "Coleta de dados"):**
- E-mail → Funcionalidade do app · vinculado à identidade · sem rastreamento
- Fotos → Funcionalidade do app · não vinculado · sem rastreamento
- Peso/cintura: **não** marcar (ficam só no aparelho)

**Informações para a revisão (campo "Notas"):**
> O app oferece uma versão gratuita (receitas 1–4, dias 1–3 do protocolo, treinos e registro de progresso) para qualquer e-mail. O conteúdo completo é liberado para alunas que compraram o programa Delícias com Chia fora do app; não há venda nem link de compra dentro do app. Para testar o conteúdo completo, use o e-mail: revisao.apple@seudominio.com (não precisa de senha).

Use o mesmo e-mail que você colocou em `ALUNAS_EMAILS`.

Selecione a compilação que chegou do Codemagic → **Enviar para revisão**. A análise costuma levar 1–3 dias.

---

## Se a Apple recusar

- **Regra 3.1.1 (compra fora da loja):** é o risco principal, porque o conteúdo pago foi comprado fora. Respostas possíveis: argumentar que é um app de leitura (e-books) com conteúdo comprado em outro lugar e sem indicação de compra; ou adicionar compra pela própria Apple (In-App Purchase, comissão de 15%).
- **Regra 4.2 (funcionalidade mínima):** destaque na resposta os recursos do app: lembrete diário, registro de progresso, contador de calorias por foto, treinos.

Copie a mensagem da recusa e me mande que eu ajudo a responder ou ajustar.
