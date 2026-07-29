import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";

const services = [
  {
    title: "Strategy & Growth",
    desc: "Market analysis, competitive positioning, and scalable growth plans tailored to your industry.",
    icon: "📈",
  },
  {
    title: "Operations Optimization",
    desc: "Streamline workflows, reduce costs, and maximize efficiency with lean methodologies.",
    icon: "⚙️",
  },
  {
    title: "Digital Transformation",
    desc: "Leverage AI, automation, and modern tech stacks to future-proof your business.",
    icon: "💻",
  },
  {
    title: "Financial Advisory",
    desc: "Capital strategy, fundraising support, and financial modeling for sustainable growth.",
    icon: "💰",
  },
  {
    title: "Talent & Culture",
    desc: "Build high-performance teams and a culture that attracts and retains top talent.",
    icon: "👥",
  },
  {
    title: "M&A Advisory",
    desc: "End-to-end support for mergers, acquisitions, and strategic partnerships.",
    icon: "🤝",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut", delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#FFFFFF",
        border: "1px solid #BEBEBE",
        borderRadius: 16,
        padding: 32,
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        borderColor: hovered ? "#3A9E46" : "#BEBEBE",
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.15)" : "0 8px 32px rgba(0,0,0,0.1)",
        transition: "transform 0.15s, box-shadow 0.15s, border-color 0.15s",
        cursor: "default",
      }}
    >
      <div style={{ fontSize: "2rem", marginBottom: 16 }}>{service.icon}</div>
      <h3 style={{ fontSize: "1.2rem", fontWeight: 400, fontFamily: '"Lilita One", sans-serif', marginBottom: 12, color: "#2a2a2a" }}>
        {service.title}
      </h3>
      <p style={{ color: "#71776D", lineHeight: 1.6, fontSize: "0.95rem" }}>{service.desc}</p>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-80px" });

  return (
    <section id="services">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      style={{ marginBottom: 60 }}
        >
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle">
            Comprehensive consulting services designed to accelerate your business growth and operational maturity.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
