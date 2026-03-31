import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TOTAL_WEEKS } from "@/data/curriculum";
import { Link } from "@tanstack/react-router";
import confetti from "canvas-confetti";
import { Award, CheckCircle2, Copy, Lock, Printer } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type CertificatePageProps = {
  progressPercent: number;
};

export function CertificatePage({ progressPercent }: CertificatePageProps) {
  const allComplete = progressPercent >= 100;
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const hasFired = useRef(false);

  useEffect(() => {
    if (allComplete && !hasFired.current) {
      hasFired.current = true;
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.4 } });
      setTimeout(
        () =>
          confetti({
            particleCount: 60,
            spread: 100,
            origin: { y: 0.5 },
            angle: 60,
          }),
        400,
      );
      setTimeout(
        () =>
          confetti({
            particleCount: 60,
            spread: 100,
            origin: { y: 0.5 },
            angle: 120,
          }),
        700,
      );
    }
  }, [allComplete]);

  const displayName = name.trim() || "Your Name";
  const completionDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!allComplete) {
    return (
      <div
        className="flex flex-col items-center justify-center min-h-[60vh] px-8 text-center"
        data-ocid="certificate.locked.section"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-6">
            <Lock className="w-10 h-10 text-amber-400" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-3">
            Certificate Locked
          </h1>
          <p className="text-muted-foreground mb-2">
            Complete all{" "}
            <span className="text-primary font-semibold">
              {TOTAL_WEEKS} weeks
            </span>{" "}
            to unlock your GenAI Developer Certificate.
          </p>
          <p className="text-sm text-muted-foreground mb-8">
            Current progress:{" "}
            <span className="text-primary font-semibold">
              {progressPercent}%
            </span>
          </p>
          <div className="w-full h-2 rounded-full bg-secondary overflow-hidden mb-8">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full bg-primary"
            />
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
            data-ocid="certificate.back.link"
          >
            Continue Learning
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="px-8 py-8 space-y-8" data-ocid="certificate.section">
      {/* Name input */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md mx-auto text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <p className="text-sm font-semibold text-emerald-400">
            🎉 Congratulations! Program Complete!
          </p>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          Enter your name to personalize your certificate:
        </p>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          className="text-center bg-card border-border rounded-xl"
          maxLength={60}
          data-ocid="certificate.name.input"
        />
      </motion.div>

      {/* Certificate Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 1 }}
        transition={{ delay: 0.2 }}
        id="certificate-card"
        className="max-w-2xl mx-auto"
        data-ocid="certificate.card"
      >
        <div
          className="relative p-10 rounded-2xl border-2 text-center overflow-hidden"
          style={{
            borderColor: "oklch(0.75 0.15 85)",
            background:
              "linear-gradient(135deg, oklch(0.12 0.02 245), oklch(0.10 0.03 85 / 0.15))",
            boxShadow:
              "0 0 60px oklch(0.75 0.15 85 / 0.12), inset 0 0 60px oklch(0.75 0.15 85 / 0.04)",
          }}
        >
          {/* Corner decorations */}
          <div
            className="absolute top-0 left-0 w-24 h-24 opacity-20"
            style={{
              background:
                "radial-gradient(circle at 0 0, oklch(0.75 0.15 85), transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-24 h-24 opacity-20"
            style={{
              background:
                "radial-gradient(circle at 100% 100%, oklch(0.75 0.15 85), transparent 70%)",
            }}
          />

          <div className="relative">
            {/* Award icon */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{
                background: "oklch(0.75 0.15 85 / 0.15)",
                border: "2px solid oklch(0.75 0.15 85 / 0.4)",
              }}
            >
              <Award
                className="w-8 h-8"
                style={{ color: "oklch(0.75 0.15 85)" }}
              />
            </div>

            <p
              className="text-xs uppercase tracking-[0.3em] font-semibold mb-2"
              style={{ color: "oklch(0.75 0.15 85)" }}
            >
              Certificate of Completion
            </p>

            <p className="text-sm text-muted-foreground mb-4">
              This certifies that
            </p>

            <h2
              className="text-3xl font-bold mb-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            >
              {displayName}
            </h2>

            <p className="text-sm text-muted-foreground mb-1">
              has successfully completed the
            </p>

            <h3 className="text-xl font-bold text-foreground mb-1">
              GenAI Developer Program
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              4-Week Enterprise GenAI Development Course
            </p>

            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
              style={{
                background: "oklch(0.75 0.15 85 / 0.12)",
                border: "1px solid oklch(0.75 0.15 85 / 0.3)",
                color: "oklch(0.75 0.15 85)",
              }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              All {TOTAL_WEEKS} Weeks Completed
            </div>

            <div className="border-t border-border pt-5 mt-2">
              <p className="text-xs text-muted-foreground">
                Date of Completion
              </p>
              <p className="text-sm font-semibold text-foreground mt-1">
                {completionDate}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Actions */}
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-4">
        <Button
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-black font-semibold px-8 py-2.5 rounded-xl"
          data-ocid="certificate.print.button"
        >
          <Printer className="w-4 h-4" />
          Download / Print Certificate
        </Button>

        <div className="text-center">
          <p className="text-sm font-semibold text-foreground mb-2">
            Share your achievement
          </p>
          <Button
            variant="outline"
            onClick={handleCopy}
            className="flex items-center gap-2 border-border hover:border-primary/40"
            data-ocid="certificate.share.button"
          >
            <Copy className="w-4 h-4" />
            {copied ? "Link Copied!" : "Copy Certificate Link"}
          </Button>
        </div>
      </div>

      <footer className="px-8 py-5 border-t border-border">
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with{" "}
          <span className="text-red-400">♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
