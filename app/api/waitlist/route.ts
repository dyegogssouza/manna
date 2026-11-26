import { NextResponse } from "next/server";

type Body = {
  nome?: string;
  email?: string;
  whatsapp?: string;
  dificuldade?: string;
  origem?: string;
  consentimento?: boolean;
  site?: string; // campo-armadilha contra robôs (fica escondido no formulário)
};

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) || null : null;

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Dados inválidos." }, { status: 400 });
  }

  // Robô preencheu o campo escondido: finge sucesso e não grava.
  if (body.site) return NextResponse.json({ ok: true });

  const nome = clean(body.nome, 80);
  const email = clean(body.email, 120)?.toLowerCase() ?? null;
  const digits = (clean(body.whatsapp, 30) ?? "").replace(/\D/g, "");
  const whatsapp = digits.length >= 10 ? digits : null;
  const dificuldade = clean(body.dificuldade, 500);
  const origem = clean(body.origem, 60);

  if (!email && !whatsapp) {
    return NextResponse.json(
      { ok: false, error: "Informe seu WhatsApp ou e-mail para avisarmos você." },
      { status: 400 }
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Esse e-mail parece incompleto." }, { status: 400 });
  }
  if (!body.consentimento) {
    return NextResponse.json(
      { ok: false, error: "Marque a caixa de consentimento para continuar." },
      { status: 400 }
    );
  }

  const url = process.env.SUPABASE_URL;
  // Chave pública (publishable). O banco só permite INSERIR na lista com ela (regra de RLS);
  // ninguém consegue ler a lista com essa chave.
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const row = { nome, email, whatsapp, dificuldade, origem, consentimento: true };

  // Sem Supabase configurado ainda: registra no log da Vercel para não perder o teste.
  if (!url || !key) {
    console.log("[waitlist] Supabase não configurado. Cadastro recebido:", JSON.stringify(row));
    return NextResponse.json({ ok: true, stored: false });
  }

  const headers: Record<string, string> = {
    apikey: key,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  // Chaves antigas (JWT) também vão no Authorization; as novas (sb_publishable_) só no apikey.
  if (!key.startsWith("sb_")) headers.Authorization = `Bearer ${key}`;

  const res = await fetch(`${url}/rest/v1/waitlist`, {
    method: "POST",
    headers,
    body: JSON.stringify(row),
  });

  // 409 = já estava na lista (e-mail ou WhatsApp repetido): tratamos como sucesso.
  if (res.ok || res.status === 409) {
    return NextResponse.json({ ok: true, stored: true });
  }

  console.error("[waitlist] Erro no Supabase:", res.status, await res.text());
  return NextResponse.json(
    { ok: false, error: "Não conseguimos salvar agora. Tente de novo em instantes." },
    { status: 500 }
  );
}
