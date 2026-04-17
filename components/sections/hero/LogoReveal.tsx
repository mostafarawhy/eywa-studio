"use client";

import { motion } from "framer-motion";

export default function LogoReveal() {
  return (
    <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.rect
        x="15" y="15" width="40" height="40" rx="8"
        fill="#BF0413"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.6, 0.85, 1] }}
      />
      <motion.path
        d="M20 50 L35 20 L50 50 M27 38 L43 38"
        stroke="#BF0413"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: [0, 1, 1, 0], opacity: [0.3, 1, 1, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.5, 0.85, 1] }}
      />
      <motion.path
        d="M20 50 L35 20 L50 50 M27 38 L43 38"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.6, 0.85, 1] }}
      />
    </svg>
  );
}
