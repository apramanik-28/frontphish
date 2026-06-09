import { useState, useEffect } from "react";

export interface ScanResult {
  id: string;
  url: string;
  result: "Safe" | "Phishing" | "Suspicious";
  riskScore: number;
  date: string;
  features?: {
    domainAge: string;
    sslStatus: string;
    urlLength: number;
    suspiciousKeywords: string[];
    redirects: number;
    reputation: string;
  };
}

export function useScanHistory() {
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading history from localStorage or API
    const loadHistory = () => {
      const stored = localStorage.getItem("phishguard_history");
      if (stored) {
        try {
          setHistory(JSON.parse(stored));
        } catch (error) {
          console.error("Failed to load history:", error);
        }
      }
      setIsLoading(false);
    };

    loadHistory();
  }, []);

  const addScan = (scan: ScanResult) => {
    const newHistory = [scan, ...history].slice(0, 100); // Keep last 100 scans
    setHistory(newHistory);
    localStorage.setItem("phishguard_history", JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("phishguard_history");
  };

  const deleteScan = (id: string) => {
    const newHistory = history.filter((scan) => scan.id !== id);
    setHistory(newHistory);
    localStorage.setItem("phishguard_history", JSON.stringify(newHistory));
  };

  return {
    history,
    isLoading,
    addScan,
    clearHistory,
    deleteScan,
  };
}
