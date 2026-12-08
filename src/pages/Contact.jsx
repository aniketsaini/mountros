import { useState } from 'react';
import { SITE } from '../config/site';
import { sendContactMessage } from '../services/api';
import Seo from '../components/Seo';
import './Contact.css';

const EMPTY_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await sendContactMessage(form);
    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Questions about a Mountros perfume, an order or a gift? Write to us and we will be glad to help."
        path="/contact"
      />

      <header className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>We would love to hear from you</h1>
          <p className="lead">Questions about a scent, an order or a gift? Send us a note.</p>
        </div>
      </header>

      <section className="container section contact">
        <div className="contact__details">
          <h2>Get in touch</h2>
          <dl>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Follow</dt>
              <dd>
                <a href={SITE.social.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
                {' · '}
                <a href={SITE.social.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <label>
            <span>Your name</span>
            <input name="name" required autoComplete="name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            <span>Email address</span>
            <input name="email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" rows="5" required value={form.message} onChange={handleChange} />
          </label>
          <button className="btn btn--burgundy">Send message</button>
          {sent && (
            <p className="contact__sent" role="status">
              Thank you. Your message has been noted and we will reply soon.
            </p>
          )}
        </form>
      </section>
    </>
  );
}
