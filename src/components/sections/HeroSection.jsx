
import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Users,
  Sparkles,
  MoveUpRight,
  MousePointer2,
} from "lucide-react";

import Button from "../ui/Button.jsx";
import { ROUTES } from "../../config/routes.js";

const stats = [38, 52, 44, 66, 58, 80, 72, 94];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-navy pb-24 pt-32 md:pb-32 md:pt-40">

      {/* BACKGROUND DECORATIONS */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-teal/20 blur-[120px]" />
        <div className="absolute -bottom-48 -left-32 h-[500px] w-[500px] rounded-full bg-orange/10 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="container relative mx-auto grid items-center gap-16 px-4 lg:grid-cols-2 lg:gap-12 lg:px-6">

        {/* LEFT CONTENT */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="relative z-10"
        >
          {/* EYEBROW */}
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-teal-200 sm:text-sm">
              <Sparkles size={15} className="text-orange" />
              Creative Digital Agency
            </span>
          </motion.div>

          {/* HEADING */}
          <motion.h1
            variants={fadeUp}
            className="mt-7 max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[68px]"
          >
            We Create Digital
            <span className="block">
              <span className="bg-gradient-to-r from-teal-300 via-teal to-orange bg-clip-text text-transparent">
                Experiences
              </span>
            </span>
            That Move Brands Forward.
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg"
          >
            From powerful brand identities to high-performing websites, we
            combine strategy, creativity, and technology to turn your ideas
            into meaningful digital experiences.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Button to={ROUTES.contact} size="lg">
              Let's Talk
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button to={ROUTES.services} variant="light" size="lg">
              Explore Services
              <MoveUpRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* TRUST INDICATORS */}
          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-7"
          >
            <div className="flex items-center gap-2 text-sm text-white/70">
              <CheckCircle2 size={18} className="text-teal" />
              Creative Solutions
            </div>

            <div className="flex items-center gap-2 text-sm text-white/70">
              <CheckCircle2 size={18} className="text-teal" />
              Strategy Driven
            </div>

            <div className="flex items-center gap-2 text-sm text-white/70">
              <CheckCircle2 size={18} className="text-teal" />
              Result Focused
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: shouldReduceMotion ? 0 : 35 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[540px] lg:max-w-none"
        >
          {/* MAIN DASHBOARD */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -10, 0] }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative rounded-[28px] border border-white/15 bg-white/[0.08] p-3 shadow-2xl backdrop-blur-xl sm:p-5"
          >
            {/* DASHBOARD HEADER */}
            <div className="rounded-t-2xl border-b border-white/10 bg-white/[0.04] px-4 py-4 sm:px-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-white/50">
                    AMAYRA STUDIOS
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Growth Overview
                  </h3>
                </div>

                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                </div>
              </div>
            </div>

            {/* ANALYTICS CARD */}
            <div className="rounded-b-2xl bg-white p-5 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-400">
                    Website Traffic
                  </p>

                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                    48,210
                  </h2>

                  <p className="mt-1 text-xs text-gray-400">
                    Performance overview
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-full bg-teal-50 px-3 py-2 text-sm font-bold text-teal-700">
                  <TrendingUp size={16} />
                  +32%
                </div>
              </div>

              {/* CHART */}
              <div className="mt-8">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400">
                    Monthly growth
                  </span>
                  <span className="text-xs font-semibold text-gray-400">
                    Jan - Aug
                  </span>
                </div>

                <div className="flex h-36 items-end gap-2 sm:gap-3">
                  {stats.map((height, index) => (
                    <motion.div
                      key={index}
                      initial={{ scaleY: shouldReduceMotion ? 1 : 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        duration: 0.8,
                        delay: shouldReduceMotion ? 0 : 0.7 + index * 0.1,
                        ease: "easeOut",
                      }}
                      style={{
                        height: `${height}%`,
                        transformOrigin: "bottom",
                      }}
                      className={`flex-1 rounded-t-lg ${
                        index === 7
                          ? "bg-orange"
                          : "bg-gradient-to-t from-teal to-teal/50"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* DASHBOARD FOOTER */}
              <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-teal" />
                  <span className="text-xs font-medium text-gray-500">
                    Digital Growth
                  </span>
                </div>

                <span className="text-xs font-semibold text-navy">
                  View insights
                </span>
              </div>
            </div>
          </motion.div>

          {/* FLOATING PROJECT CARD */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -12, 0] }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-7 -left-3 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl sm:-left-9"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal text-white">
              <CheckCircle2 size={23} />
            </div>

            <div>
              <p className="text-sm font-bold text-navy">
                Project launched
              </p>
              <p className="mt-1 text-xs text-gray-400">
                On time, on budget
              </p>
            </div>
          </motion.div>

          {/* FLOATING LEADS CARD */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, 10, 0] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-2 -top-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#14294b] p-4 shadow-2xl sm:-right-7"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange text-white">
              <Users size={22} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                1,280 new leads
              </p>
              <p className="mt-1 text-xs text-white/50">
                This quarter
              </p>
            </div>
          </motion.div>

          {/* SMALL DECORATIVE ELEMENT */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { rotate: [0, 12, 0], scale: [1, 1.1, 1] }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-3 bottom-16 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-orange backdrop-blur-lg sm:flex"
          >
            <MousePointer2 size={26} />
          </motion.div>
        </motion.div>
      </div>

      {/* BOTTOM DECORATIVE LINE */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-teal/50 to-transparent" />
    </section>
  );
}
