import { useState } from "react";
import "./ComingSoonPage.css";

const formAction = import.meta.env.VITE_GOOGLE_FORM_ACTION;
const emailEntry = import.meta.env.VITE_GOOGLE_FORM_EMAIL_ENTRY;

function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (status === "loading") {
      return;
    }

    if (!formAction || !emailEntry) {
      setStatus("error");
      setMessage("Email signup is not configured yet.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      await fetch(formAction, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          [emailEntry]: email.trim(),
        }).toString(),
      });

      setStatus("success");
      setMessage("Thanks! We will notify you at launch.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to connect. Please try again.");
    }
  };

  return (
    <main className="coming-soon-page">
      <div className="coming-soon-overlay" />

      <div className="coming-soon-content container-fluid px-3">
        <div className="hero-stack mx-auto">
          <div className="logo-wrap anim-seq anim-seq-1">
            <img
              src="/images/favicon.png"
              alt="Collector Car Corner"
              className="logo-img"
              width={120}
              height={120}
            />
          </div>

          <header className="hero-text text-center">
            <h1 className="hero-title mb-0 anim-seq anim-seq-2">
              <span className="hero-title-accent">Launching</span>
              <span className="hero-title-light"> Soon</span>
            </h1>
            <p className="hero-tagline mb-0 anim-seq anim-seq-3">
              The Ultimate Destination for Collector Cars
            </p>
          </header>

          <div className="car-wrap anim-seq anim-seq-4">
            <img
              src="/images/banner-car.png"
              alt="Classic collector car"
              className="car-img img-fluid"
            />
          </div>

          <section className="subscribe-section text-center anim-seq anim-seq-5">
            <p className="subscribe-label mb-2">Stay in the Loop</p>
            <form
              className="subscribe-form mx-auto"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="subscribe-field">
                <input
                  type="email"
                  className="form-control subscribe-input"
                  placeholder="Input Email Address Here..."
                  aria-label="Email address"
                  name="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  disabled={status === "loading"}
                  required
                />
                <button
                  type="submit"
                  className="btn subscribe-btn"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Saving..." : "Notify Me"}
                </button>
              </div>
            </form>
            {message ? (
              <p
                className={`subscribe-feedback mb-0 mt-2 subscribe-feedback--${status}`}
                role="status"
                aria-live="polite"
              >
                {message}
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}

export default ComingSoonPage;
