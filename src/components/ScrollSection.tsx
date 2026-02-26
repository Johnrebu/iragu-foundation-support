import { ReactNode } from "react";
import { motion } from "framer-motion";

type ScrollSectionProps = {
  children: ReactNode;
  className?: string;
};

const ScrollSection = ({ children, className }: ScrollSectionProps) => {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.section>
  );
};

export default ScrollSection;
