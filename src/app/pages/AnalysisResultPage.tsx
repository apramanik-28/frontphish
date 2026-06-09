import { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router";
import { Shield, AlertTriangle, CheckCircle, Globe, Lock, Calendar, AlertCircle, ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
//import { motion } from "motion/react";
import { motion, AnimatePresence } from "framer-motion";
import { AnalysisResponse } from "../services/phishingDetectionApi";

export function AnalysisResultPage() {
  const { id } = useParams();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [result, setResult] = useState<AnalysisResponse | null>(null);

  useEffect(() => {
    if (location.state?.result) {
      // ✅ Normal case (coming from analyze)
      setResult(location.state.result);
      setIsLoading(false);
    } else {
      // ❗ If no state (refresh / direct access)
      console.warn("No result found in navigation state");
      setIsLoading(false);
    }
  }, [location.state]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Shield className="h-16 w-16 text-blue-500 mx-auto mb-4" />
          </motion.div>
          <h2 className="text-2xl font-semibold text-white mb-2">Analyzing URL...</h2>
          <p className="text-gray-400">Running security checks</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const StatusIcon = result.isSafe ? CheckCircle : AlertTriangle;
  const statusColor = result.isSafe ? "text-green-500" : "text-red-500";
  const statusBg = result.isSafe ? "bg-green-500/10" : "bg-red-500/10";
  const statusBorder = result.isSafe ? "border-green-500/30" : "border-red-500/30";

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-400 mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        {/* Result Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-8"
        >
          <div className={`absolute -inset-1 ${result.isSafe ? "bg-green-600" : "bg-red-600"} rounded-3xl blur-lg opacity-20`} />
          <div className={`relative ${statusBg} backdrop-blur-sm border ${statusBorder} rounded-3xl p-8`}>
            <div className="flex items-start gap-4">
              <div className={`p-4 rounded-2xl ${result.isSafe ? "bg-green-500/20" : "bg-red-500/20"}`}>
                <StatusIcon className={`h-12 w-12 ${statusColor}`} />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2 text-white">
                  {result.isSafe ? "Website is Safe" : "Phishing Threat Detected"}
                </h1>
                <p className="text-gray-400 mb-4">
                  {result.isSafe
                    ? "This URL appears to be legitimate and safe to visit"
                    : "This URL shows signs of being a phishing attempt. Proceed with caution."}
                </p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Globe className="h-4 w-4" />
                  <span className="break-all">{result.url}</span>
                  <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Risk Score */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Risk Score</h2>
              <span className={`text-3xl font-bold ${result.riskScore > 70 ? "text-red-500" : result.riskScore > 40 ? "text-yellow-500" : "text-green-500"}`}>
                {result.riskScore}%
              </span>
            </div>
            <Progress
              value={result.riskScore}
              className="h-3"
            />
            <p className="text-sm text-gray-400 mt-2">
              {result.riskScore > 70 ? "High Risk - Strong indicators of phishing" :
                result.riskScore > 40 ? "Medium Risk - Some suspicious elements detected" :
                  "Low Risk - Minimal security concerns"}
            </p>
          </div>
        </motion.div>

        {/* Extracted Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-semibold text-white mb-4">Security Analysis</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Domain Age */}
            <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Calendar className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white">Domain Age</h3>
              </div>
              <p className="text-2xl font-bold text-blue-400">{result.features.domainAge}</p>
              <p className="text-sm text-gray-400 mt-1">Older domains are typically more trustworthy</p>
            </div>

            {/* SSL Status */}
            <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Lock className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white">SSL Certificate</h3>
              </div>
              <p className={`text-2xl font-bold ${result.features.sslStatus?.toLowerCase().trim() === "secure"
                  ? "text-green-400"
                  : "text-red-400"
                }`}>
                {result.features.sslStatus}
              </p>
              <p className="text-sm text-gray-400 mt-1">HTTPS encryption status</p>
            </div>

            {/* URL Length */}
            <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Globe className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white">URL Length</h3>
              </div>
              <p className={`text-2xl font-bold ${result.features.urlLength > 100 ? "text-yellow-400" : "text-green-400"}`}>
                {result.features.urlLength} characters
              </p>
              <p className="text-sm text-gray-400 mt-1">Shorter URLs are generally safer</p>
            </div>

            {/* Reputation */}
            <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-blue-500/10">
                  <Shield className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="font-semibold text-white">Reputation</h3>
              </div>
              <p className={`text-2xl font-bold ${result.features.reputation === "Trusted" ? "text-green-400" :
                result.features.reputation === "Unknown" ? "text-yellow-400" : "text-red-400"
                }`}>
                {result.features.reputation}
              </p>
              <p className="text-sm text-gray-400 mt-1">Based on global threat database</p>
            </div>
          </div>
        </motion.div>

        {/* Suspicious Keywords */}
        {result.features.suspiciousKeywords.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-red-500/20 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="h-6 w-6 text-red-400" />
                <h3 className="text-xl font-semibold text-white">Suspicious Keywords Detected</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.features.suspiciousKeywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Additional Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6">
            <h4 className="font-semibold text-white mb-2">Redirects Detected</h4>
            <p className="text-3xl font-bold text-blue-400">{result.features.redirects}</p>
            <p className="text-sm text-gray-400 mt-1">Multiple redirects can indicate phishing</p>
          </div>

          <div className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6">
            <h4 className="font-semibold text-white mb-2">Analyzed At</h4>
            <p className="text-lg text-blue-400">
              {new Date(result.timestamp).toLocaleString()}
            </p>
            <p className="text-sm text-gray-400 mt-1">Threat data updated in real-time</p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <Link to="/">
            <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500">
              Analyze Another URL
            </Button>
          </Link>
          <Link to="/history">
            <Button variant="outline" className="border-blue-500/30 hover:bg-blue-500/10">
              View History
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}