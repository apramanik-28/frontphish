import { useState } from "react";
import { useNavigate } from "react-router";
import { Shield, Globe, Lock, AlertTriangle, Search, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { analyzeUrl } from "../services/phishingDetectionApi";

export function HomePage() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const navigate = useNavigate();

const handleAnalyze = async () => {
  if (!url.trim()) {
    toast.error("Please enter a URL to analyze");
    return;
  }

  try {
    new URL(url.startsWith("http") ? url : `https://${url}`);
  } catch {
    toast.error("Please enter a valid URL");
    return;
  }

  setIsAnalyzing(true);

  try {
    // ✅ THIS IS THE ONLY CHANGE
    const formattedUrl = url.startsWith("http") ? url : `https://${url}`;
    const result = await analyzeUrl({ url: formattedUrl });

    setIsAnalyzing(false);

    navigate(`/analysis/${result.id}`, { state: { result } });

  } catch (error) {
    setIsAnalyzing(false);
    toast.error("Failed to analyze URL. Please try again.");
  }
};

  const features = [
    {
      icon: Shield,
      title: "Real-time Protection",
      description: "AI-powered analysis detects phishing threats instantly",
    },
    {
      icon: Lock,
      title: "SSL Verification",
      description: "Advanced certificate validation and security checks",
    },
    {
      icon: Globe,
      title: "Domain Analysis",
      description: "Comprehensive domain reputation and age verification",
    },
    {
      icon: AlertTriangle,
      title: "Threat Intelligence",
      description: "Access to global threat database and patterns",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <Sparkles className="h-4 w-4 text-blue-400" />
            </div> */}

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Real Time Phishing website
              <br />
              Detection System
            </h1>

            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Protect yourself from cyber threats with real-time URL analysis
            </p>

            {/* URL Input Section */}
            <div className="max-w-3xl mx-auto mb-16">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity" />
                <div className="relative bg-[#0f1629]/90 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-6 shadow-2xl">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Enter URL to analyze (e.g., https://example.com)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                        className="pl-12 h-14 bg-[#0a0e27]/50 border-blue-500/30 focus:border-blue-500 text-white placeholder:text-gray-500"
                        disabled={isAnalyzing}
                      />
                    </div>
                    <Button
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                      className="h-14 px-8 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/50 disabled:opacity-50"
                    >
                      {isAnalyzing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="mr-2"
                          >
                            <Shield className="h-5 w-5" />
                          </motion.div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Shield className="h-5 w-5 mr-2" />
                          Analyze URL
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Cybersecurity Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative max-w-2xl mx-auto mb-20"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
                <div className="relative bg-[#0f1629]/40 backdrop-blur-sm border border-blue-500/30 rounded-3xl p-12 flex items-center justify-center">
                  <Shield className="h-48 w-48 text-blue-400 opacity-50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-64 h-64 border-2 border-blue-500/30 rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      className="absolute w-80 h-80 border-2 border-cyan-500/20 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 bg-gradient-to-b from-transparent to-[#0a0e27]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Advanced Security Features
            </h2>
            <p className="text-gray-400 text-lg">
              Comprehensive protection powered by cutting-edge technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="relative h-full">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-0 group-hover:opacity-25 transition-opacity" />
                  <div className="relative h-full bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { value: "0", label: "URLs Analyzed" },
              { value: "0%", label: "Detection Accuracy" },
              { value: "24/7", label: "Real-time Protection" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-blue-500/20 blur-2xl" />
                  <div className="relative text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                </div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}