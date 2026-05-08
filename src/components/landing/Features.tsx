import { motion } from "framer-motion";
import { Brain, Workflow, ShieldCheck, MessagesSquare, LineChart, Plug } from "lucide-react";

const features = [
  { icon: Brain, title: "Multi-agent reasoning", desc: "Specialised agents collaborate to plan, research and execute complex work end-to-end." },
  { icon: Workflow, title: "Visual workflows", desc: "Compose agents, tools and data into reusable pipelines — no code required." },
  { icon: MessagesSquare, title: "Realtime copilots", desc: "Inline assistance across docs, chat and calls with full conversational memory." },
  { icon: LineChart, title: "Insights that compound", desc: "Lumen learns from every interaction to surface what matters before you ask." },
  { icon: Plug, title: "100+ integrations", desc: "Drop-in connectors for Slack, Notion, Salesforce, GitHub, Postgres and more." },
  { icon: ShieldCheck, title: "Enterprise-grade security", desc: "SOC 2, GDPR, SSO, role-based access and zero data retention by default." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Platform</div>
          <h2 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
            Everything you need to <span className="text-gradient">ship with AI</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            One opinionated stack for building, deploying and scaling AI experiences your team will actually trust.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative glass rounded-2xl p-6 hover:bg-white/[0.07] transition"
            >
              <div className="size-11 grid place-items-center rounded-xl bg-gradient-brand/10 ring-1 ring-white/10 mb-4">
                <f.icon className="size-5 text-foreground" />
              </div>
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none"
                   style={{ boxShadow: "0 0 0 1px oklch(0.72 0.18 295 / 0.4), 0 20px 60px -20px oklch(0.72 0.18 295 / 0.4)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
