import { useState } from "react";
import { Link } from "react-router";
import { Search, ExternalLink, Shield, AlertTriangle, Calendar, Filter } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

interface HistoryEntry {
  id: string;
  url: string;
  result: "Safe" | "Phishing" | "Suspicious";
  riskScore: number;
  date: string;
  features: {
    domainAge: string;
    sslStatus: string;
    urlLength: number;
    suspiciousKeywords: string[];
    redirects: number;
    reputation: string;
  };
}

export function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterResult, setFilterResult] = useState<string>("all");
  const [historyData, setHistoryData] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ ADD THIS HERE (inside component)
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://127.0.0.1:5000/api/history", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        const formatted = data.map((item: any, index: number) => ({
          id: item._id || index.toString(),
          url: item.url,
          result:
            item.risk === "HIGH"
              ? "Phishing"
              : item.risk === "MEDIUM"
                ? "Suspicious"
                : "Safe",
          riskScore: Math.round((item.probability || 0) * 100),
          date: item.created_at?.$date
            ? new Date(item.created_at.$date).toLocaleString()
            : item.created_at
              ? new Date(item.created_at).toLocaleString()
              : "N/A",

          
          features: {
            ...item.features,
            sslStatus:
              item.features?.sslStatus?.toLowerCase() === "secure"
                ? "Secure"
                : "Not Secure",
          },

        }));

        setHistoryData(formatted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  // Mock history data

  const filteredHistory = historyData.filter((entry) => {
    const matchesSearch = entry.url.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterResult === "all" || entry.result.toLowerCase() === filterResult.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const getResultBadge = (result: string, riskScore: number) => {
    const configs = {
      Safe: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/30" },
      Phishing: { bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/30" },
      Suspicious: { bg: "bg-yellow-500/10", text: "text-yellow-400", border: "border-yellow-500/30" },
    };
    const config = configs[result as keyof typeof configs];

    return (
      <div className="flex items-center gap-2">
        <span className={`px-3 py-1 rounded-full border ${config.bg} ${config.border} ${config.text} text-sm font-medium`}>
          {result}
        </span>
        <span className="text-gray-400 text-sm">{riskScore}%</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Scan History
          </h1>
          <p className="text-gray-400">View and search your previous URL analyses</p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by URL..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 bg-[#0a0e27]/50 border-blue-500/30 focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <Select value={filterResult} onValueChange={setFilterResult}>
                <SelectTrigger className="w-[180px] bg-[#0a0e27]/50 border-blue-500/30">
                  <SelectValue placeholder="Filter by result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Results</SelectItem>
                  <SelectItem value="safe">Safe Only</SelectItem>
                  <SelectItem value="phishing">Phishing Only</SelectItem>
                  <SelectItem value="suspicious">Suspicious Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <p className="text-gray-400">
            Showing <span className="text-blue-400 font-semibold">{filteredHistory.length}</span> results
          </p>
        </motion.div>

        {/* History Table - Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="hidden md:block bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0a0e27]/80">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">URL</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Result</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Risk Score</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-500/10">
                {filteredHistory.map((entry, index) => (
                  <motion.tr
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 max-w-md">
                        {entry.result === "Safe" ? (
                          <Shield className="h-4 w-4 text-green-400 flex-shrink-0" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-red-400 flex-shrink-0" />
                        )}
                        <span className="text-white truncate">{entry.url}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getResultBadge(entry.result, entry.riskScore)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-24">
                        <div className="h-2 bg-[#0a0e27] rounded-full overflow-hidden">
                          <div
                            className={`h-full ${entry.riskScore > 70 ? "bg-red-500" :
                              entry.riskScore > 40 ? "bg-yellow-500" : "bg-green-500"
                              }`}
                            style={{ width: `${entry.riskScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">{entry.date}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/analysis/${entry.id}`}
                          state={{
                            result: {
                              url: entry.url,
                              isSafe: entry.result === "Safe",
                              riskScore: entry.riskScore,
                              features: entry.features, // 🔥 real backend features
                              timestamp: new Date().toISOString(),
                            },
                          }}
                        >
                          <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10">
                            View Details
                          </Button>
                        </Link>
                        <a href={entry.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-300">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </a>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* History Cards - Mobile */}
        <div className="md:hidden space-y-4">
          {filteredHistory.map((entry, index) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-4"
            >
              <div className="flex items-start gap-3 mb-3">
                {entry.result === "Safe" ? (
                  <Shield className="h-5 w-5 text-green-400 flex-shrink-0 mt-1" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-red-400 flex-shrink-0 mt-1" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium truncate mb-2">{entry.url}</p>
                  {getResultBadge(entry.result, entry.riskScore)}
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                <Calendar className="h-4 w-4" />
                <span>{entry.date}</span>
              </div>
              <div className="flex gap-2">
                <Link
                  to={`/analysis/${entry.id}`}
                  state={{
                    result: {
                      url: entry.url,
                      isSafe: entry.result === "Safe",
                      riskScore: entry.riskScore,
                      features: entry.features,
                      timestamp: new Date().toISOString(),
                    },
                  }}
                  className="flex-1"
                >
                  <Button variant="outline" size="sm" className="w-full border-blue-500/30 hover:bg-blue-500/10">
                    View Details
                  </Button>
                </Link>
                <a href={entry.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredHistory.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Shield className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No results found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
