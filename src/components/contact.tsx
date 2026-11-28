import { useState, type FormEvent } from "react";

// Clé publique Web3Forms : elle est prévue pour être exposée côté client.
const WEB3FORMS_ACCESS_KEY = "3af5a57a-6822-4090-aad6-b7391e489df6";

type Status = "idle" | "sending" | "success" | "error";

const statusMessages: Record<Status, string> = {
  idle: "",
  sending: "",
  success: "Bien reçu ! Merci pour votre message, je vous recontacte au plus vite.",
  error: "Oups, l'envoi n'a pas fonctionné. Réessayez dans un moment ou écrivez-moi via LinkedIn.",
};

function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result = await response.json();

      if (!response.ok || !result.success) throw new Error(result.message);

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const isSending = status === "sending";

  return (
    <section id="contact">
      <div className="gradient">
        <form onSubmit={onSubmit}>
          <h2>Écrivez-moi !</h2>
          <p>Que vous souhaitiez collaborer ou simplement discuter d'une idée, n'hésitez pas à me contacter !</p>

          <div className="input-box">
            <label htmlFor="contact-name">Votre nom</label>
            <input
              id="contact-name"
              type="text"
              className="field"
              placeholder="Jean Dupont"
              name="name"
              autoComplete="name"
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="contact-email">Votre adresse mail</label>
            <input
              id="contact-email"
              type="email"
              className="field"
              placeholder="jean.dupont@gmail.com"
              name="email"
              autoComplete="email"
              required
            />
          </div>

          <div className="input-box">
            <label htmlFor="contact-message">Votre message</label>
            <textarea
              id="contact-message"
              name="message"
              className="field mess"
              placeholder="Bonjour Mathias, je souhaite te parler de…"
              required
            />
          </div>

          <input type="hidden" name="subject" value="Nouveau contact sur le site mathiasvacher.fr" />
          {/* Champ piège anti-spam de Web3Forms : invisible pour les humains. */}
          <input type="checkbox" name="botcheck" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

          <button className="bouton" type="submit" disabled={isSending}>
            {isSending ? "Envoi en cours…" : "Envoyer"}
          </button>

          <p className={`form-status ${status}`} role="status" aria-live="polite">
            {statusMessages[status]}
          </p>
        </form>
      </div>
    </section>
  );
}

export default Contact;
