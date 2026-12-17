import { motion } from "motion/react";
import { UI_TRANSITION_FAST } from "./animations/motion/transitions";

export function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-surface px-6 py-16 text-text-primary">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={UI_TRANSITION_FAST}
        className="w-full max-w-xl rounded-2xl border border-border-subtle bg-surface-secondary p-8 text-center shadow-xs sm:p-10"
      >
        <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-border-subtle bg-surface px-3.5 py-1 text-xs font-semibold tracking-wide text-navy-primary">
          <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
          <span>Platform Under Development</span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-navy-primary sm:text-4xl">
          BhashaBridge
        </h1>

        <p className="mt-3 text-base font-medium text-text-secondary sm:text-lg">
          Breaking Language Barriers, One Search at a Time.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-saffron" />
          <span className="h-1 w-10 rounded-full bg-navy-primary" />
          <span className="h-1 w-10 rounded-full bg-indian-green" />
        </div>
      </motion.section>
    </main>
  );
}

export default App;
