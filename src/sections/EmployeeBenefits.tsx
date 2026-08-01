"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Plane, TicketX, Building2, Clock } from "lucide-react";
import { Section, Reveal, Eyebrow } from "@/components/Section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

const BENEFITS = [
  {
    icon: Plane,
    label: "Cheap Flights",
    status: "Active",
    tone: "good" as const,
  },
  {
    icon: Building2,
    label: "Airport Access",
    status: "Active",
    tone: "good" as const,
  },
  {
    icon: BadgeCheck,
    label: "Corporate Adult Badge",
    status: "Active",
    tone: "good" as const,
  },
  {
    icon: Clock,
    label: "Sharing discounts with poor friends",
    status: "Pending",
    tone: "warn" as const,
  },
];

/** Employee benefits — three active, one permanently pending. */
export function EmployeeBenefits() {
  const [open, setOpen] = useState(false);

  return (
    <Section id="benefits">
      <div className="flex flex-col items-center text-center">
        <Eyebrow>corporate</Eyebrow>
        <Reveal>
          <h2 className="headline text-[clamp(1.9rem,5.5vw,3.4rem)]">
            Employee Benefits
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-4 text-sm text-white/40">
            Account: Anushka · Tier: annoyingly employed
          </p>
        </Reveal>

        <div className="glass mt-12 w-full max-w-xl divide-y divide-white/8 p-2 text-left">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <motion.div
                key={b.label}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 rounded-2xl px-4 py-4 transition-colors hover:bg-white/[0.04]"
              >
                <span
                  className={
                    b.tone === "good"
                      ? "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300"
                      : "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-300/20 bg-amber-300/[0.08] text-amber-300"
                  }
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1 text-[15px] text-white/85">
                  {b.label}
                </span>
                <span
                  className={
                    b.tone === "good"
                      ? "font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-300/80"
                      : "font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300/80"
                  }
                >
                  {b.status}
                </span>
              </motion.div>
            );
          })}
        </div>

        <Reveal delay={0.5} className="mt-10">
          <Button variant="glow" size="lg" onClick={() => setOpen(true)}>
            <Plane className="h-4 w-4" />
            Claim Discount
          </Button>
        </Reveal>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[min(92vw,27rem)] text-center">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 15 }}
            className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-rose-400/30 bg-rose-500/15 text-rose-200"
          >
            <TicketX className="h-7 w-7" />
          </motion.div>

          <DialogTitle className="mt-5 text-2xl font-semibold tracking-tight text-white">
            Access Denied.
          </DialogTitle>
          <DialogDescription className="mt-2 text-[15px] text-white/60">
            Employee still selfish.
          </DialogDescription>

          <p className="mt-4 font-mono text-[11px] leading-relaxed text-white/25">
            error 402 · payment required (in brownies)
          </p>
        </DialogContent>
      </Dialog>
    </Section>
  );
}
