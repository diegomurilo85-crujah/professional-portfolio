# Changelog

## [1.1.0] — 2026-12-03

### Adicionado
- Foto profissional (WebP, sem metadados) no cabeçalho, no hero, no currículo e na imagem de compartilhamento.
- Currículo em PDF para download (PT e EN), gerado a partir da página HTML, sem telefone ou endereço.
- Cargo "Analista de Dados" no hero, no currículo e nos dados estruturados.
- Experiência tributária na ROIT: cruzamento de documentos fiscais com EFD-Contribuições e EFD-ICMS/IPI,
  conciliações fiscais e regras de PIS, COFINS e ICMS.
- Suporte a LinkedIn no contato, rodapé, currículo e JSON-LD (exibido quando configurado).
- Testes: regressão de conteúdo removido, foto, download do PDF, LinkedIn, links externos; execução opcional em
  Firefox e WebKit.
- Scripts `npm run photo` e `npm run cv`.

### Alterado
- Estudo de caso "Automação Tributária, Contábil e Inteligência Artificial" reescrito, separando a atuação na ROIT
  da atuação na Planning.
- Estudo de caso de integração multiempresa: requisitos, controles implementados e limites da descrição separados;
  afirmações absolutas removidas.
- Seção de liderança reescrita com foco em condução de projetos.
- Texto "Sobre" atualizado para o período 2023–2026 na Planning.
- Documentação pública revisada.

### Removido
- Estudo de caso de laboratório técnico e respectivas rotas, componentes de etapas planejadas e itens de stack
  usados apenas nele.

## [1.0.0] — 2026-12-03

### Adicionado
- Site estático bilíngue (PT-BR/EN) em Astro + TypeScript + Tailwind CSS v4.
- Home com hero, trajetória, três pilares, sobre, projetos com filtros, liderança, stack, experiência, formação e contato.
- Estudos de caso com diagramas conceituais e demonstração de DRE com dados fictícios.
- Currículo em HTML imprimível (PT/EN) e página 404.
- SEO: metadados por página, Open Graph, hreflang, sitemap, robots, JSON-LD.
- Auditoria de confidencialidade, suíte Playwright + axe e CI/CD com GitHub Pages.
