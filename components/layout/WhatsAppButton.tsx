
"use client";

import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "5521999999999";

const MESSAGE = encodeURIComponent(
  "Olá! Gostaria de saber mais sobre a Zion School."
);

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Entre em contato com a Zion School pelo WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition-colors hover:bg-[#1EBE5D] sm:bottom-8 sm:right-8 sm:h-16 sm:w-16"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="h-8 w-8 sm:h-9 sm:w-9"
        aria-hidden="true"
      >
        <path d="M16.01 3C8.84 3 3 8.82 3 15.98c0 2.28.6 4.5 1.73 6.46L3 29l6.73-1.76a13.04 13.04 0 0 0 6.28 1.6h.01C23.18 28.84 29 23.02 29 15.86 29 8.7 23.18 3 16.01 3Zm0 23.65c-1.9 0-3.77-.51-5.4-1.48l-.39-.23-4 .98 1.06-3.89-.25-.4a10.63 10.63 0 0 1-1.64-5.65c0-5.87 4.78-10.65 10.66-10.65 2.84 0 5.52 1.11 7.53 3.12a10.6 10.6 0 0 1 3.12 7.54c0 5.87-4.78 10.66-10.69 10.66Zm5.85-7.98c-.32-.16-1.89-.93-2.18-1.04-.3-.11-.52-.16-.74.16-.22.33-.85 1.05-1.04 1.27-.19.22-.38.25-.7.08-.33-.16-1.38-.51-2.63-1.62-.97-.86-1.62-1.92-1.81-2.25-.19-.32-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.79-1.01-2.45-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.72s1.17 3.16 1.33 3.38c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.55 1.86.7.78.25 1.49.22 2.05.13.63-.09 1.89-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.14-.3-.22-.63-.38Z" />
      </svg>
    </motion.a>
  );
}
