"use client";

import { ButtonHTMLAttributes, FC, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "gameAction";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const Button: FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  disabled,
  isLoading,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold transition-all duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#E63946] text-white hover:bg-[#D62828] focus:ring-[#E63946] shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    secondary:
      "border-2 border-[#E63946] text-[#E63946] hover:bg-[#FFF5F5] hover:border-[#D62828]",
    ghost: "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
    gameAction:
      "bg-gradient-to-r from-[#F4A261] to-[#E76F51] text-white shadow-xl hover:scale-105 hover:rotate-[-1deg] hover:shadow-2xl",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const gameActionSize =
    variant === "gameAction" ? "px-8 py-4 text-lg font-bold" : sizes[size];

  // Extract HTML props separately from motion props
  const { onDrag, onDragStart, onDragEnd, onAnimationStart, ...htmlProps } =
    props as any;

  return (
    <motion.button
      whileHover={{ scale: variant === "gameAction" ? 1.05 : 1 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], gameActionSize, className)}
      disabled={disabled || isLoading}
      {...htmlProps}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Loading...
        </div>
      ) : (
        children
      )}
    </motion.button>
  );
};

export default Button;
