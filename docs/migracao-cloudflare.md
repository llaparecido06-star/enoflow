# EnoFlow fora do Lovable (feito em 10/12/2026)

## Como está
- Site: https://enoflow.lucasla925.workers.dev (Cloudflare Worker `enoflow`, config em `wrangler.jsonc`).
- Banco, funções e storage: Supabase `qdtspduihayzwkvozjgb` (São Paulo, plano grátis, organização IbHub).
- Login dos admins é próprio (`session-auth` + `admin_users`), assinado com o segredo `JWT_SIGNING_SECRET`. O segredo é novo: quem estava logado no Lovable precisa entrar de novo.
- IA: OpenAI, segredo `OPENAI_API_KEY` nas Edge Functions. Texto com `gpt-6-luna`; imagem de vinho com `gpt-image-2` (`generate-wine-image`).
- Imagens: bucket público `wine-images`, copiado do Lovable (59 arquivos). Os endereços no banco já apontam para o projeto novo.
- Backup: tarefa do Windows "Backup EnoFlow", domingo 20h30, em `C:\Users\lucas\Backups\EnoFlow`. Falha deixa um `FALHOU.txt` na pasta.
- Dados trocados em definitivo: não restaurar o backup do Lovable (`enoflow_lovable_2026-12-10.backup`) por cima do banco novo.

## Como mudar o app
- Site: `npm run build` e `npx wrangler deploy` (ainda manual, até ligar o GitHub ao Worker).
- Funções: `npx supabase functions deploy <nome> --project-ref qdtspduihayzwkvozjgb --use-api`. `config.toml` define quais funções não verificam JWT.
- Banco: migrations em `supabase/migrations/`. O histórico de migrations do Lovable não foi levado; aplicar mudanças novas pelo painel ou pelo MCP do Supabase, não com `supabase db push`.
- Windows: manter o clone em caminho curto (`C:\dev\enoflow`) e `core.longpaths=true`, porque os nomes das migrations são longos.

## Pendente
- Testar no site: login de admin, check-in, emissão de voucher e geração de imagem de vinho.
- Ligar a publicação automática do GitHub no Worker.
- Não apagar nada no Lovable até o fim do plano pago.
