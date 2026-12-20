# Cesto Cheio

Repositório único do produto (app de receitas para air fryer):
- `/` funil (LP direta) e `/q` (quiz + VSL)
- `/app` app entregue ao cliente (login pelo e-mail da compra)
- `/k/…` artes do checkout

Fontes em `src/`. Build: `cd src && npm i && node make.js` (gera funil e app e instala o script de UTMs e o pixel da UTMify em todas as páginas). `node make.js --seed` gera também o conteúdo para carregar no Supabase (tabela `cc_conteudo`).

Configuração (links de checkout, VSL, pixel, versão do cache): `src/config.json`. Ao mexer no app, suba `v`.

Conteúdo: `src/c/*.js` (220 receitas, bônus do Completo e extras).
