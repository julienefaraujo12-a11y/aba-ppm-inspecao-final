# QualyBundy — anotações para continuar o trabalho

Leia este arquivo no começo de cada conversa nova sobre o QualyBundy.

## Regras (sempre valem)

- Responder **só em português**, até nas frases curtas de andamento.
- O app fica no **Google Apps Script**, sempre na **mesma implantação**. Para publicar: Implantar → Gerenciar implantações → ✏️ Editar → **Nova versão** → Implantar. **Nunca criar uma implantação nova.**
- Publicar de preferência na **troca de turno**. Quem está usando só vê a versão nova quando recarrega a página.
- Nunca perder dados, nunca apagar código original, manter os códigos completos com os **zeros à esquerda**.
- Excluir algo exige **PIN e motivo**, e fica registrado na auditoria.
- O mobile **não é** o desktop encolhido: tem tela e navegação próprias.
- Manter o crédito **"Criado por Juliene Freitas – Assistente de Qualidade"** e o azul atual.
- **Mostrar a prévia primeiro** e só mandar os arquivos finais depois de "pode mandar". "calma" ou "pera" quer dizer parar.
- **"Tudo tem que estar batendo"**: os totais precisam ser iguais em todas as telas.
- Não pedir para rodar `qbEficSalvar` no editor. Scripts de correção avulsos (+ → Script → Executar) podem.
- Este repositório é **público**: não salvar e-mail, tópico do ntfy, token do Turso, senhas nem os códigos completos do app.

## Arquivos do Apps Script (a Juliene cola cada um no lugar certo)

| No Apps Script | Arquivo que vai lá |
|---|---|
| Index | Index.html (versão desktop) |
| IndexMobile | IndexMobile.html (abre com `?mobile=1`) |
| Código | Código.gs |
| QualyBundy_Turso | `apps-script/QualyBundy_Turso_DESLIGADO.gs` (deste repositório) |

- Os códigos são grandes (Index e IndexMobile têm cerca de 780 mil caracteres cada) e **não ficam aqui**. Quando for mexer, pedir para ela colar o arquivo atual daquela mudança.
- O `doGet` entrega o Index, ou o IndexMobile quando o link tem `?mobile=1`. O site chama o servidor pela função `chamarGoogle`.
- Todos os arquivos `.gs` dividem o mesmo espaço de nomes: uma função declarada depois substitui outra com o mesmo nome.
- No fim dos HTML há vários blocos `<script>` de "remendo" que usam `setInterval` ou `MutationObserver` para ajustar a tela. É ali que costumam aparecer brigas entre trechos.
- As caixas de diálogo próprias (`qbConfirmar`, `qbAviso`, `qbPrompt`) devolvem Promise, então precisam de `await` dentro de uma função `async`.

## O que já foi feito (dezembro de 2026)

- **Turso desligado.** Ele deixava o painel instável. O arquivo QualyBundy_Turso foi trocado pela versão DESLIGADO deste repositório. As gravações sempre foram para o Google, então nenhum dado se perdeu.
- **Tela branca no celular.** A causa era `await` dentro de funções sem `async`. Ficaram `async` o `qbPlanoRevisao` (só no mobile, com `await` onde ele é chamado) e o `qbRecAmMudar` (nos dois arquivos).
- **Menu piscando nos dois.** O bloco `QB_MENU_UNICO` colocava os botões "Lançar" a cada 3 segundos e o `QB_MENU_SEM_LANCAR` tirava. Correção: `function lancar(...){return;`.
- **Bloco da tela inicial piscando (só no mobile).** Tirada a linha que apagava `qb-pn-home` a cada 4 segundos. No desktop essa linha fica, porque lá o bloco é desligado de propósito.
- **Mês anterior rápido no Painel.** Bloco `QB_MES_RAPIDO` no fim dos dois HTML. Meses e anos fechados ficam guardados no navegador (IndexedDB): aparecem na hora e logo depois são conferidos com a planilha, atualizando sozinhos se algo mudou. O mês atual vem sempre da planilha. O servidor já tinha cache (CacheService), mas ele é descartado a cada gravação, porque a chave usa o `QB_ESTADO`.
- Antes disso: os Paretos foram melhorados, informações repetidas saíram do Início, o Relatório ficou só para relatório e lançamento, entraram as abas por família (Serpentina, Condensador, Tubo da Calha e Geral) com o período "de/até" opcional, e entrou o arredondamento que não passa de 100% para o quadro.

## Cuidados ao mexer (também com outras IAs, como o Muse)

1. `await` só pode estar dentro de uma função `async`. Se não estiver, o script inteiro para e a tela fica branca.
2. Não colocar dois `setInterval` que fazem coisas opostas, como um que adiciona e outro que remove.
3. Antes de publicar, testar pelo link de **Implantar → Implantações de teste**, que não afeta quem está usando.
4. Se a tela ficar estranha: abrir o link no computador, apertar F12, ir na aba Console e mandar print do que estiver em vermelho.
