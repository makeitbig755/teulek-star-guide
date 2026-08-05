import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import myroIcon from "@/assets/myro-icon.png";

interface PageLayoutProps {
  title: string;
  lastUpdated?: string;
  children: ReactNode;
}

export const PageLayout = ({ title, lastUpdated, children }: PageLayoutProps) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <img
        src={heroBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/85 to-background" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <img src={myroIcon} alt="Myro" className="h-8 w-8 rounded-lg" />
          <span className="tracking-wide">Teulek Ventures</span>
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-2 font-heading text-3xl font-bold text-foreground sm:text-4xl"
        >
          {title}
        </motion.h1>
        {lastUpdated && (
          <p className="mb-8 text-sm text-muted-foreground">Last Updated: {lastUpdated}</p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-8 rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm sm:p-10"
        >
          {children}
        </motion.div>

        <footer className="mt-10 text-center text-xs text-muted-foreground/60">
          A product by Teulek Ventures LLP
        </footer>
      </div>
    </div>
  );
};

export const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section>
    <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">{title}</h2>
    <div className="space-y-2 text-sm leading-relaxed text-muted-foreground [&_a]:text-primary [&_a:hover]:underline [&_strong]:text-foreground [&_strong]:font-medium [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
      {children}
    </div>
  </section>
);
