# Manna Chat — landing + lista de espera

Primeira peça do Manna Chat: página de apresentação com lista de espera, instalável como app (PWA).
Next.js 16 (App Router) + Supabase. Sem dependências além do Next/React.

## Rodar no seu computador

```bash
npm install
npm run dev
# abra http://localhost:3000
```

Sem o Supabase configurado, os cadastros aparecem só no terminal (ou no log da Vercel) — bom para testar.

## Subir na Vercel (sem domínio próprio)

**Opção A — pelo GitHub (recomendado):**
1. Crie um repositório no GitHub e envie esta pasta (`git init`, `git add .`, `git commit -m "landing"`, `git push`).
2. Em vercel.com → Add New → Project → importe o repositório → Deploy.
3. O site fica em `https://<nome-do-projeto>.vercel.app`. Dê ao projeto o nome `mannachat` para tentar pegar `mannachat.vercel.app`.

**Opção B — pela linha de comando:**
```bash
npx vercel        # primeira vez: faz login e cria o projeto
npx vercel --prod # publica em produção
```

## Ligar o Supabase (antes de divulgar o link)

1. Crie um projeto grátis em supabase.com (região São Paulo).
2. SQL Editor → New query → cole o conteúdo de `supabase/schema.sql` → Run.
3. Project Settings → API: copie a **Project URL** e a **publishable key**.
4. Na Vercel: Project → Settings → Environment Variables:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_PUBLISHABLE_KEY` = chave publishable (sb_publishable_...)
   - `NEXT_PUBLIC_SITE_URL` = o endereço do site (ex.: `https://mannachat.vercel.app`)
5. Deployments → Redeploy.

Para rodar local com o banco, copie `.env.example` para `.env.local` e preencha.

## Saber de onde vem cada cadastro

Use `?ref=` nos links que você divulgar:

- `https://mannachat.vercel.app/?ref=tiktok-video1`
- `https://mannachat.vercel.app/?ref=igreja`
- `https://mannachat.vercel.app/?ref=amigo-joao`

No Supabase: `select origem, count(*) from waitlist group by origem order by 2 desc;`

Quem se cadastra recebe um botão para convidar amigos pelo WhatsApp (chega com `?ref=indicacao`).

## Quando comprar o domínio

Vercel → Project → Settings → Domains → adicione `mannachat.app` e `mannachat.com.br` e siga as instruções de DNS.
Depois atualize `NEXT_PUBLIC_SITE_URL`.

## Próximos passos (Fase 1 do planejamento)

- Login (Supabase Auth), leitor da Bíblia (Bíblia Livre, CC BY 4.0, com crédito)
- Chat "Pergunte à Bíblia" com busca de versículos (pgvector)
- Service worker + Web Push para o devocional diário
