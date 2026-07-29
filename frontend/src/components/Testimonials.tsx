import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO, TechFlow Inc.",
    quote:
      "Lumina Advisory transformed our go-to-market strategy. Within six months, we saw a 40% increase in qualified leads and a 25% reduction in customer acquisition cost.",
  },
  {
    name: "James Mitchell",
    role: "Founder, GreenLeaf Ventures",
    quote:
      "The operational audit they conducted was eye-opening. They identified inefficiencies we had been overlooking for years and helped us save over $2M annually.",
  },
  {
    name: "Dr. Amara Okafor",
    role: "COO, MedCore Health",
    quote:
      "Working with Lumina Advisory was a game-changer for our digital transformation. Their team's expertise in healthcare technology is unmatched.",
  },
];

function TestimonialCard({ t, index }: { t: typeof testimonials[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut", delay: index * 0.1 }}
      style={{
        background: "#FFFFFF",
        border: "1px solid #BEBEBE",
        borderRadius: 16,
        padding: 32,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        position: "relative",
      }}
    >
      <div style={{ fontSize: "3rem", color: "rgba(58,158,70,0.15)", marginBottom: 8, lineHeight: 1 }}>
        &ldquo;
      </div>
      <p style={{ color: "#71776D", lineHeight: 1.7, marginBottom: 24, fontStyle: "italic" }}>
        {t.quote}
      </p>
      <div>
        <div style={{ fontWeight: 600, color: "#2a2a2a" }}>{t.name}</div>
        <div style={{ color: "#71776D", fontSize: "0.85rem" }}>{t.role}</div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-80px" });

  return (
    <section id="testimonials">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ marginBottom: 60 }}
        >
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">
            Real results from real partnerships. Here is what our clients have to say about working with us.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 24,
          }}
        >
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
