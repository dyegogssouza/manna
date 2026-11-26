"use client";

import { useEffect, useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [origem, setOrigem] = useState<string | null>(null);

  // Guarda de onde a pessoa veio: mannachat.app/?ref=tiktok-video3
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref) setOrigem(ref);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: f.get("nome"),
          whatsapp: f.get("whatsapp"),
          email: f.get("email"),
          dificuldade: f.get("dificuldade"),
          consentimento: f.get("consentimento") === "on",
          site: f.get("site"),
          origem,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Algo deu errado.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo deu errado.");
      setStatus("error");
    }
  }

  if (status === "done") {
    const link = `${window.location.origin}/?ref=indicacao`;
    const msg = encodeURIComponent(
      `Vou começar 2027 lendo a Bíblia com o Manna Chat: 5 minutos por dia, com explicação e alguém pra tirar dúvidas. Os 100 primeiros pagam preço de fundador. Bora junto? ${link}`
    );
    return (
      <div className="card done">
        <h3>Você está na lista! 🙏</h3>
        <p>
          Seu lugar na lista está garantido. Vamos avisar você no dia da abertura, no fim de dezembro. Enquanto isso, quem você conhece também está tentando manter a leitura da Bíblia?
        </p>
        <a className="btn btn-whats" href={`https://wa.me/?text=${msg}`} target="_blank" rel="noopener">
          Convidar alguém pelo WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <label>
        Seu nome
        <input name="nome" type="text" autoComplete="given-name" placeholder="Como podemos te chamar?" />
      </label>
      <label>
        WhatsApp
        <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(61) 90000-0000" />
      </label>
      <label>
        <span>E-mail <span className="muted">(se preferir)</span></span>
        <input name="email" type="email" autoComplete="email" placeholder="voce@email.com" />
      </label>
      <label>
        <span>Qual sua maior dificuldade com a Bíblia hoje? <span className="muted">(opcional)</span></span>
        <textarea name="dificuldade" rows={3} placeholder="Ex.: não consigo manter a leitura, não entendo o Antigo Testamento..." />
      </label>
      <input name="site" type="text" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label className="check">
        <input name="consentimento" type="checkbox" required />
        <span>
          Aceito receber avisos do Manna Chat e concordo com o uso dos meus dados para isso. Posso sair quando
          quiser.
        </span>
      </label>
      {status === "error" && <p className="error">{error}</p>}
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Enviando..." : "Quero meu lugar de fundador"}
      </button>
    </form>
  );
}
