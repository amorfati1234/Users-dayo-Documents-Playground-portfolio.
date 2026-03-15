"use client";

import { motion } from "framer-motion";

export default function WorkCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="border border-gray-200 rounded-xl p-6 transition-all hover:border-red-600"
    >
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
}
