// src/components/Contact.jsx
import React, { useState } from "react";
import { data } from "../data/portfolioData";
import "./styles/Contact.css";

const FORM_ENDPOINT = "https://formspree.io/f/xvgdpvrn";

const Contact = () => {
  const { email, phone, location } = data.personal ?? {};
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    _gotcha: "" // honeypot
  });
  const [status, setStatus] = useState({ loading: false, ok: null, msg: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ loading: false, ok: false, msg: "Please fill all fields." });
      return;
    }

    // honeypot check
    if (form._gotcha) {
      setStatus({ loading: false, ok: false, msg: "Spam detected." });
      return;
    }

    setStatus({ loading: true, ok: null, msg: "Sending..." });

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message
        })
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ loading: false, ok: true, msg: "✅ Message sent — thank you!" });
        setForm({ name: "", email: "", message: "", _gotcha: "" });
      } else {
        const errMsg = data?.error || (data?.errors?.map((x) => x?.message).join(", ") || "Failed to send");
        setStatus({ loading: false, ok: false, msg: `❌ ${errMsg}` });
      }
    } catch (err) {
      console.error("Form submit error:", err);
      setStatus({ loading: false, ok: false, msg: "❌ Network error. Try again later." });
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>💌 Get In Touch</h2>

      <p className="contact-intro">
        I'm currently seeking Cloud/Full Stack/UX roles for 2025. Feel free to connect for opportunities or just to chat about the MERN stack and GenAI!
      </p>

      <div className="contact-details">
        <div className="contact-item">
          <p>Email</p>
          <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div className="contact-item">
          <p>Phone</p>
          <a href={`tel:${(phone || "").replace(/\s/g, "")}`}>{phone}</a>
        </div>
        <div className="contact-item">
          <p>Location</p>
          <span>{location}</span>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot (hidden) */}
        <input
          type="text"
          name="_gotcha"
          value={form._gotcha}
          onChange={handleChange}
          autoComplete="off"
          style={{ display: "none" }}
          tabIndex="-1"
        />

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your Message"
          rows="5"
          required
        />

        <div className="contact-actions">
          <button type="submit" className="cta-button primary" disabled={status.loading}>
            {status.loading ? "Sending…" : "Send Message"}
          </button>
        </div>

        {status.msg && (
          <p
            className={`contact-status ${status.ok ? "success" : status.ok === false ? "error" : ""}`}
            role="status"
          >
            {status.msg}
          </p>
        )}
      </form>
    </section>
  );
};

export default Contact;
