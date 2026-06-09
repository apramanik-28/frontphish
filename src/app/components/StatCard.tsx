import { LucideIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  color?: string;
  delay?: number;
}

export function StatCard({
  icon: Icon,
  label,
  value,
  change,
  trend,
  color = "blue",
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="group"
    >
      <div className="relative h-full">
        <div className={`absolute -inset-0.5 bg-gradient-to-r from-${color}-600 to-${color}-400 rounded-2xl blur opacity-0 group-hover:opacity-25 transition-opacity`} />
        <div className="relative h-full bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl bg-${color}-500/10`}>
              <Icon className={`h-6 w-6 text-${color}-400`} />
            </div>
            {change && (
              <span
                className={`text-sm font-semibold ${
                  trend === "up" ? "text-green-400" : "text-red-400"
                }`}
              >
                {change}
              </span>
            )}
          </div>
          <h3 className="text-sm text-gray-400 mb-1">{label}</h3>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
      </div>
    </motion.div>
  );
}
