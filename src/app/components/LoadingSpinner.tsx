import { Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="mb-4"
      >
        <Shield className="h-12 w-12 text-blue-500" />
      </motion.div>
      <p className="text-gray-400">{message}</p>
    </div>
  );
}
