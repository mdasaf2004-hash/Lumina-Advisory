import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setForm({ name: "", email: "", company: "", message: "" });
    }, 800);
  };

  return (
    <section id="contact" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(58,158,70,0.03) 50%, transparent 100%)" }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 60,
            alignItems: "start",
          }}
        >
          <div>
            <h2 className="section-title">Let&apos;s Talk</h2>
            <p className="section-subtitle" style={{ marginBottom: 32 }}>
              Ready to transform your business? Fill out the form and our team will get back to you within 24 hours.
            </p>
            <div style={{ color: "#71776D", lineHeight: 2 }}>
              <div>📧 hello@mdasaf2004@gmail.com</div>
              <div>📞 +91 8882653477 </div>
              <div>📍 Delhi</div>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <input
              placeholder="Your Name *"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="Email Address *"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={inputStyle}
            />
            <input
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              style={inputStyle}
            />
            <textarea
              placeholder="Tell us about your project *"
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
            />
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Send Message"}
            </button>
            {status === "success" && (
              <p style={{ color: "#3A9E46", fontWeight: 600 }}>Thank you! We will be in touch soon.</p>
            )}
            {status === "error" && (
              <p style={{ color: "#f87171" }}>Something went wrong. Please try again.</p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "14px 16px",
  borderRadius: 8,
  border: "1px solid #BEBEBE",
  background: "#F1F1F1",
  color: "#2a2a2a",
  fontSize: "1rem",
  outline: "none",
  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  transition: "border-color 0.2s, box-shadow 0.2s",
};
