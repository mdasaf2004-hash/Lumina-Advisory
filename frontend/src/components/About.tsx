import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-80px" });

  return (
    <section id="about" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(58,158,70,0.03) 50%, transparent 100%)" }}>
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
            alignItems: "center",
          }}
        >
          <div>
            <h2 className="section-title">Who We Are</h2>
            <p className="section-subtitle" style={{ marginBottom: 24 }}>
              Lumina Advisory was founded by Asaf with a simple mission:
              make world-class strategic consulting accessible to businesses of all sizes to show the interviewer
            </p>
            <p style={{ color: "#71776D", lineHeight: 1.7, marginBottom: 32 }}>
              This isnt AI Generated
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["50+ Experts", "12 Countries", "10+ Years"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "6px 16px",
                    borderRadius: 999,
                    background: "rgba(58,158,70,0.08)",
                    border: "1px solid rgba(58,158,70,0.2)",
                    color: "#3A9E46",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
            }}
          >
            {[
              { value: "200+", label: "Projects Delivered" },
              { value: "98%", label: "Client Retention" },
              { value: "4.9/5", label: "Avg. Rating" },
              { value: "15+", label: "Industry Awards" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 0.1 }}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #BEBEBE",
                  borderRadius: 16,
                  padding: 28,
                  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#3A9E46", marginBottom: 4 }}>
                  {stat.value}
                </div>
                <div style={{ color: "#71776D", fontSize: "0.85rem" }}>{stat.label}</div>
                
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
