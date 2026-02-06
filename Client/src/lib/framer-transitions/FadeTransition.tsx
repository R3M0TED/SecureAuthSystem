import { AnimatePresence, motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeTransitionProps {
  fadeKey: number | string;
  children: ReactNode;
}

export function FadeTransition({ fadeKey, children }: FadeTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={fadeKey}
        style={{ width: "100%", height: "100%" }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
