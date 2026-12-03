# Segurança e privacidade

## Princípios

1. Só conteúdo profissional sanitizado é publicado.
2. Projetos corporativos são apresentados como estudos de caso anonimizados.
3. Nenhuma alegação sem evidência: métricas não validadas não são publicadas.
4. O site não tem backend, formulários, cookies, analytics ou credenciais.

## O que nunca é publicado

Dados de clientes; informações financeiras reais; credenciais, tokens, chaves, senhas e variáveis de ambiente;
URLs internas; identificadores de projetos corporativos; código-fonte proprietário; documentação interna;
informações contratuais; dados pessoais de terceiros; vulnerabilidades e incidentes; screenshots de ambientes
reais; telefone, endereço e documentos pessoais do autor.

## Dados pessoais publicados

| Dado | Publicado | Motivo |
|---|---|---|
| Nome | Sim | Identificação profissional |
| E-mail | Sim | Canal profissional já usado no perfil público do LinkedIn; removível em `src/data/site.ts` |
| GitHub | Sim | Conta pessoal do autor |
| LinkedIn | Não (V1.0) | URL do perfil não confirmada |
| Foto | Não (V1.0) | Autorização de publicação não estabelecida |
| Telefone, cidade, endereço | Não | Desnecessários |
| PDF do currículo | Não | Contém telefone e cidade; substituído por página HTML |

## Controles automatizados

`scripts/audit.mjs` roda localmente (`npm run audit`) e no CI antes do deploy. Varre `dist/` e todos os arquivos
rastreados pelo Git em busca de:

- tokens GitHub, chaves Google/AWS/OpenAI, chaves privadas, JWT, chaves Supabase, atribuições de segredos;
- telefone, cidade, CPF/CNPJ, caminhos locais;
- métricas não validadas e identificadores de repositórios privados/clientes.

Qualquer achado falha o pipeline e impede a publicação.

## Repositório

- `.gitignore` bloqueia `.env*`, chaves, `node_modules`, `dist`, artefatos de teste.
- Documentos internos (inventário de fontes, discovery) ficam fora do repositório.
- `npm audit` executado nas dependências (resultado em [QA_REPORT.md](QA_REPORT.md)).
- O workflow usa permissões mínimas (`contents: read`; `pages: write` e `id-token: write` só no job de deploy).

## Antes de cada publicação

1. `npm run verify` sem falhas.
2. Revisar o texto novo: há cliente, volume, número ou detalhe de ambiente? Se houver, anonimizar ou remover.
3. Demonstrações com dados fictícios sempre rotuladas.
