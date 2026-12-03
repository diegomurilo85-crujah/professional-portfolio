# Segurança e privacidade

## Princípios

1. Só conteúdo profissional sanitizado é publicado.
2. Projetos corporativos são apresentados como estudos de caso anonimizados.
3. Nenhuma alegação sem evidência: métricas não validadas não são publicadas.
4. Afirmações de segurança descrevem requisitos e controles, sem garantias absolutas.
5. O site não tem backend, formulários, cookies, analytics ou credenciais.

## O que nunca é publicado

Dados de clientes; informações financeiras reais; credenciais, tokens, chaves, senhas e variáveis de ambiente;
URLs internas; identificadores de projetos corporativos; código-fonte proprietário; documentação interna;
informações contratuais; dados pessoais de terceiros; vulnerabilidades e incidentes; screenshots de ambientes reais;
telefone, endereço e documentos pessoais do autor.

## Dados pessoais publicados

| Dado | Publicado | Observação |
|---|---|---|
| Nome | Sim | Identificação profissional |
| Foto profissional | Sim | WebP redimensionado, sem metadados (EXIF/ICC/XMP); o original não é versionado |
| E-mail | Sim | Canal profissional; configurável em `src/data/site.ts` |
| GitHub | Sim | Conta pessoal do autor |
| LinkedIn | Quando configurado | Campo `linkedin` em `src/data/site.ts`; vazio = link oculto |
| Currículo em PDF | Sim | Gerado a partir da página HTML: sem telefone, endereço ou documentos |
| Telefone, cidade, endereço | Não | Desnecessários |

## Controles automatizados

`scripts/audit.mjs` roda localmente (`npm run audit`) e no CI antes do deploy. Varre `dist/` e todos os arquivos
rastreados pelo Git em busca de:

- tokens GitHub, chaves Google/AWS/OpenAI, chaves privadas, JWT, chaves Supabase, atribuições de segredos;
- telefone, cidade, CPF/CNPJ, caminhos locais;
- métricas não validadas, identificadores privados e conteúdo removido em versões anteriores.

Qualquer achado falha o pipeline e impede a publicação. O script de geração do PDF também aborta se encontrar
telefone ou cidade na página, e a suíte de testes verifica o conteúdo do PDF publicado.

## Repositório

- `.gitignore` bloqueia `.env*`, chaves, `node_modules`, `dist` e artefatos de teste.
- `npm audit` executado nas dependências (resultado em [QA_REPORT.md](QA_REPORT.md)).
- O workflow usa permissões mínimas (`contents: read`; `pages: write` e `id-token: write` só no job de deploy).
- O histórico Git é preservado (sem reescrita); conteúdo removido de versões anteriores permanece no histórico.

## Antes de cada publicação

1. `git add` dos arquivos e, depois, `npm run verify` sem falhas (a auditoria considera os arquivos rastreados).
2. Revisar o texto novo: há cliente, volume, número ou detalhe de ambiente? Se houver, anonimizar ou remover.
3. Demonstrações com dados fictícios sempre rotuladas.
