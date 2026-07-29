import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function Typewriter({ text, speed, loopDelay }: { text: string; speed: number; loopDelay?: number }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    let timeout: ReturnType<typeof setTimeout>;

    const start = () => {
      i = 0;
      setDisplayed("");
      interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          if (loopDelay) timeout = setTimeout(start, loopDelay);
        }
      }, speed);
    };

    start();
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [text, speed, loopDelay]);

  return <span>{displayed}</span>;
}

export default function Hero() {

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: 80,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(58,158,70,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "8px 20px",
              borderRadius: 999,
            background: "rgba(58,158,70,0.08)",
            color: "#3A9E46",
            fontSize: "0.85rem",
            fontWeight: 600,
            marginBottom: 24,
            border: "1px solid rgba(58,158,70,0.2)",
            }}
          >
            Trusted by 200+ businesses worldwide
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut", delay: 0.15 }}
          style={{
            fontSize: "clamp(2.8rem, 7vw, 5rem)",
            fontWeight: 400,
            fontFamily: '"Lilita One", sans-serif',
            lineHeight: 1.15,
            marginBottom: 24,
            color: "#2a2a2a",

          }}
        >
          Transform Your{" "}
          <span style={{ background: "linear-gradient(135deg, #3A9E46, #5CD876)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Business
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
          style={{
            fontSize: "1.15rem",
            color: "#71776D",
            maxWidth: 600,
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}
        >
          <Typewriter text="We help startups and enterprises scale with data-driven strategies, operational excellence, and breakthrough innovation." speed={30} loopDelay={4000} />
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut", delay: 0.45 }}
          style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
        >
          <a href="#contact" className="btn-outline">
            Schedule a Consultation
          </a>
          <a href="#services" className="btn-outline">
            Explore Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut", delay: 0.6 }}
          style={{ marginTop: 80, display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}
        >
          {[
            { value: "200+", label: "Clients" },
            { value: "98%", label: "Satisfaction" },
            { value: "$2B+", label: "Revenue Generated" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#3A9E46" }}>{stat.value}</div>
              <div style={{ color: "#71776D", fontSize: "0.9rem" }}>{stat.label}</div>
            
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
