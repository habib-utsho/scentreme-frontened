"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { staggerContainer, staggerItem } from "@/lib/motion/variants";

interface StaggerGridProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
}

export function StaggerGrid<T>({ items, getKey, renderItem, className }: StaggerGridProps<T>) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className={className}
    >
      {items.map((item, index) => (
        <motion.div key={getKey(item)} variants={staggerItem}>
          {renderItem(item, index)}
        </motion.div>
      ))}
    </motion.div>
  );
}
