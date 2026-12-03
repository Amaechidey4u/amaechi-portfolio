import { useState } from "react";
import styles from "./Contact.module.css";

import email from "../../assets/email-download-svgrepo-com.svg";
import whatsapp from "../../assets/whatsapp-svgrepo-com.svg";
import GITHUB from "../../assets/akar-icons--github-fill.svg";
import linkedin from "../../assets/linkedin-svgrepo-com.svg";
import IN from "../../assets/linkedin-svgrepo-com (1).svg";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState({
    type: "",
    message: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult({ type: "", message: "" });

    const form = event.target;
    const formData = new FormData(form);

    formData.append("access_key", "bfba8505-0148-439a-a300-39321f3648d6");

    formData.append("from_name", "Amaechi Paul Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });

        form.reset();
      } else {
        setResult({
          type: "error",
          message: data.message || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setResult({
        type: "error",
        message: "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.contactPage}>
      <section className={styles.contactWrapper}>
        <div className={styles.contactInfo}>
          <span className={styles.eyebrow}>GET IN TOUCH</span>

          <h1>Connect with me</h1>

          <p className={styles.intro}>
            Have a project in mind, or just want to connect? I'm always open to
            a conversation. Reach out using the form or any of the channels
            below.
          </p>

          <div className={styles.contactLinks}>
            <a
              href="mailto:paulamaechi.text.me@gmail.com"
              className={styles.contactCard}
            >
              <span className={styles.iconWrapper}>
                <img src={email} alt="Email" />
              </span>

              <span className={styles.contactText}>
                <span className={styles.contactTitle}>EMAIL</span>
                <span className={styles.contactValue}>
                  paulamaechi.text.me@gmail.com
                </span>
              </span>
            </a>

            <a
              href="https://github.com/Amaechidey4u"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <span className={styles.iconWrapper}>
                <img src={GITHUB} alt="GitHub" />
              </span>

              <span className={styles.contactText}>
                <span className={styles.contactTitle}>GITHUB</span>
                <span className={styles.contactValue}>
                  Visit my GitHub profile
                </span>
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/amaechi-paul-b772bb3a9/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <span className={styles.iconWrapper}>
                <img src={linkedin} alt="LinkedIn" />
              </span>

              <span className={styles.contactText}>
                <span className={styles.contactTitle}>LINKEDIN</span>
                <span className={styles.contactValue}>Amaechi Paul</span>
              </span>
            </a>

            <a
              href="https://wa.me/2348145696307"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactCard}
            >
              <span className={styles.iconWrapper}>
                <img src={whatsapp} alt="WhatsApp" />
              </span>

              <span className={styles.contactText}>
                <span className={styles.contactTitle}>WHATSAPP</span>
                <span className={styles.contactValue}>08145696307</span>
              </span>
            </a>
          </div>
        </div>

        <div className={styles.contactFormPanel}>
          <span className={styles.eyebrow}>START A CONVERSATION</span>

          <h2>Send me a message</h2>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name">NAME</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">EMAIL</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="subject">SUBJECT</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="What is this about?"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">MESSAGE</label>
              <textarea
                id="message"
                name="message"
                placeholder="Your message..."
                required
              />
            </div>

            {result.message && (
              <p
                className={
                  result.type === "success"
                    ? styles.successMessage
                    : styles.errorMessage
                }
                role="status"
              >
                {result.message}
              </p>
            )}

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
