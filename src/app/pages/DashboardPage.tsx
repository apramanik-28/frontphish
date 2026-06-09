import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import { Shield, AlertTriangle, TrendingUp, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { getStatistics } from "../services/phishingDetectionApi";

export function DashboardPage() {
  // Empty data ready for backend API integration


  const [statsData, setStatsData] = useState<any>(null);

  useEffect(() => {
    getStatistics()
      .then(setStatsData)
      .catch(console.error);
  }, []);
  const [historyData, setHistoryData] = useState<any[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:5000/api/history", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(setHistoryData)
      .catch(console.error);
  }, []);

  const threatDistributionData = [
    { name: "Safe", value: statsData?.safeUrls || 0, color: "#10b981" },
    { name: "Phishing", value: statsData?.threatsDetected || 0, color: "#ef4444" },
    { name: "Suspicious", value: 0, color: "#f59e0b" },
  ];
  const riskDistributionData = [
    { range: "0-20%", count: 0 },
    { range: "21-40%", count: 0 },
    { range: "41-60%", count: 0 },
    { range: "61-80%", count: 0 },
    { range: "81-100%", count: 0 },
  ];

  historyData.forEach((item) => {
    const score = Math.round((item.probability || 0) * 100);

    if (score <= 20) riskDistributionData[0].count++;
    else if (score <= 40) riskDistributionData[1].count++;
    else if (score <= 60) riskDistributionData[2].count++;
    else if (score <= 80) riskDistributionData[3].count++;
    else riskDistributionData[4].count++;
  });

  const stats = [
    {
      icon: Activity,
      label: "Total Scans",
      value: statsData?.totalScans || "0",
      change: "+0%",
      trend: "up",
      color: "blue",
    },
    {
      icon: AlertTriangle,
      label: "Threats Detected",
      value: statsData?.threatsDetected || "0",
      change: "+0%",
      trend: "down",
      color: "red",
    },
    {
      icon: Shield,
      label: "Safe URLs",
      value: statsData?.safeUrls || "0",
      change: "+0%",
      trend: "up",
      color: "green",
    },
    {
      icon: TrendingUp,
      label: "Detection Accuracy",
      value: `${statsData?.accuracy || 0}%`,
      change: "+0%",
      trend: "up",
      color: "cyan",
    },
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0f1629] border border-blue-500/30 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold">{payload[0].value}</p>
        </div>
      );
    }
    return null;
  };


  const scanTrendData = historyData.map((item, index) => ({
    date: `Scan ${index + 1}`,
    scans: index + 1,
  }));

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
            Analytics Dashboard
          </h1>
          <p className="text-gray-400">Monitor threat detection and system performance</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full">
                <div className={`absolute -inset-0.5 bg-gradient-to-r from-${stat.color}-600 to-${stat.color}-400 rounded-2xl blur opacity-0 group-hover:opacity-25 transition-opacity`} />
                <div className="relative h-full bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 hover:border-blue-500/40 transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-${stat.color}-500/10`}>
                      <stat.icon className={`h-6 w-6 text-${stat.color}-400`} />
                    </div>
                    <span className={`text-sm font-semibold ${stat.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-sm text-gray-400 mb-1">{stat.label}</h3>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Scan Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold text-white mb-6">URLs Analyzed Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={scanTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="scans"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: "#3b82f6", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Threat Distribution Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6"
          >
            <h2 className="text-xl font-semibold text-white mb-6">Safe vs Phishing Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={threatDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {threatDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4">
              {threatDistributionData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-400">{item.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Risk Distribution Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6 mb-6"
        >
          <h2 className="text-xl font-semibold text-white mb-6">Risk Score Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskDistributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="range" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* System Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-[#0f1629]/60 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-6"
        >
          <h2 className="text-xl font-semibold text-white mb-4">System Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-xl bg-blue-500/10">
              <p className="text-sm text-gray-400 mb-2">Avg Response Time</p>
              <p className="text-3xl font-bold text-blue-400">
                {historyData.length > 0 ? "1.2s" : "0s"}
              </p>
            </div>
            <div className="text-center p-4 rounded-xl bg-green-500/10">
              <p className="text-sm text-gray-400 mb-2">Uptime</p>
              <p className="text-3xl font-bold text-green-400">
                {historyData.length > 0 ? "99%" : "0%"}
              </p>
            </div>
            <div className="text-center p-4 rounded-xl bg-cyan-500/10">
              <p className="text-sm text-gray-400 mb-2">Active Users</p>
              <p className="text-3xl font-bold text-cyan-400">
                {historyData.length}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}