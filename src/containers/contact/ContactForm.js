import React, {useState} from "react";

const endpoint = process.env.REACT_APP_CONTACT_FORM_ENDPOINT;

export default function ContactForm({email}) {
  const [status, setStatus] = useState("");

  async function submitMessage(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!endpoint) {
      const subject = encodeURIComponent(
        "Portfolio message from " + data.get("name")
      );
      const body = encodeURIComponent(
        data.get("message") + "\n\nReply to: " + data.get("email")
      );
      window.location.href =
        "mailto:" + email + "?subject=" + subject + "&body=" + body;
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {Accept: "application/json"},
        body: data
      });
      if (!response.ok) throw new Error("Message delivery failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className="contact-form"
      onSubmit={submitMessage}
      aria-label="Send a message"
    >
      <div className="contact-field">
        <label htmlFor="contact-name">Full name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          placeholder="Your name"
          required
          maxLength={100}
        />
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Email address</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
        />
      </div>
      <div className="contact-field contact-field-wide">
        <label htmlFor="contact-message">Your message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="What would you like to talk about?"
          required
          maxLength={2000}
        />
      </div>
      <p>I'll never share your data with anyone else. Pinky promise!</p>
      <button
        type="submit"
        className="main-button"
        disabled={status === "sending"}
      >
        {endpoint
          ? status === "sending"
            ? "Sending…"
            : "Send message"
          : "Open email draft"}
      </button>
      {!endpoint && <p>Review and send your message in your email app.</p>}
      <div role="status">
        {status === "sent" && "Your message was sent."}
        {status === "error" &&
          "Your message couldn’t be sent. Please try again or use the email link above."}
      </div>
    </form>
  );
}
