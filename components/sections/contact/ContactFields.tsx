import { motion } from "framer-motion";
import { stagger, fieldVariant } from "./variants";

interface Props {
  focused: string | null;
  setFocused: (val: string | null) => void;
  loading: boolean;
  error: string | null;
}

export default function ContactFields({
  focused,
  setFocused,
  loading,
  error,
}: Props) {
  return (
    <>
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        <motion.div variants={fieldVariant}>
          <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Mostafa Rawhy"
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
            className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
            style={{
              borderColor: focused === "name" ? "#BF0413" : "#D9C8B0",
              boxShadow:
                focused === "name" ? "0 0 0 3px rgba(191,4,19,0.1)" : "none",
            }}
          />
        </motion.div>

        <motion.div variants={fieldVariant}>
          <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
            className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
            style={{
              borderColor: focused === "email" ? "#BF0413" : "#D9C8B0",
              boxShadow:
                focused === "email" ? "0 0 0 3px rgba(191,4,19,0.1)" : "none",
            }}
          />
        </motion.div>
      </motion.div>

      <motion.div variants={fieldVariant}>
        <label className="mb-2 block text-xs font-black uppercase tracking-widest text-text-muted">
          Tell Us About Your Project
        </label>
        <textarea
          rows={4}
          name="message"
          required
          placeholder="We need a new brand identity and website..."
          onFocus={() => setFocused("project")}
          onBlur={() => setFocused(null)}
          className="w-full rounded-xl border bg-input-bg px-4 py-3.5 text-sm text-text-primary outline-none transition-all duration-300"
          style={{
            borderColor: focused === "project" ? "#BF0413" : "#D9C8B0",
            boxShadow:
              focused === "project" ? "0 0 0 3px rgba(191,4,19,0.1)" : "none",
            resize: "none",
          }}
        />
      </motion.div>

      {error && <p className="text-xs font-black text-accent">{error}</p>}

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={{ scale: loading ? 1 : 1.02 }}
        whileTap={{ scale: loading ? 1 : 0.98 }}
        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-4 text-sm font-black text-white shadow-lg shadow-[rgba(191,4,19,0.25)] transition-all hover:opacity-90 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send a Message"}
        {!loading && (
          <motion.span
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        )}
      </motion.button>
    </>
  );
}
