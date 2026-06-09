import { Shield, AlertTriangle, AlertCircle } from "lucide-react";

interface ThreatBadgeProps {
  result: "Safe" | "Phishing" | "Suspicious";
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

export function ThreatBadge({ result, size = "md", showIcon = true }: ThreatBadgeProps) {
  const configs = {
    Safe: {
      bg: "bg-green-500/10",
      text: "text-green-400",
      border: "border-green-500/30",
      icon: Shield,
    },
    Phishing: {
      bg: "bg-red-500/10",
      text: "text-red-400",
      border: "border-red-500/30",
      icon: AlertTriangle,
    },
    Suspicious: {
      bg: "bg-yellow-500/10",
      text: "text-yellow-400",
      border: "border-yellow-500/30",
      icon: AlertCircle,
    },
  };

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const config = configs[result];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${config.bg} ${config.border} ${config.text} ${sizeClasses[size]}`}
    >
      {showIcon && <Icon className={iconSizes[size]} />}
      {result}
    </span>
  );
}
