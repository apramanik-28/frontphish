// ================= TYPES =================

export interface AnalysisRequest {
  url: string;
}

export interface AnalysisResponse {
  id: string;
  url: string;
  isSafe: boolean;
  riskScore: number;
  features: {
    domainAge: string;
    sslStatus: string;
    urlLength: number;
    suspiciousKeywords: string[];
    redirects: number;
    reputation: string;
  };
  timestamp: string;
}

// ================= CONFIG =================

const BASE_URL = "http://127.0.0.1:5000";

// 🔐 Get token safely
const getToken = () => {
  const token = localStorage.getItem("token");
  console.log("TOKEN:", token); // debug
  return token;
};

// ================= ANALYZE =================

export async function analyzeUrl(request: AnalysisRequest): Promise<AnalysisResponse> {
  const token = getToken();

  if (!token) {
    throw new Error("User not logged in");
  }

  const response = await fetch(`${BASE_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // 🔥 IMPORTANT
    },
    body: JSON.stringify(request),
  });

  console.log("STATUS:", response.status);

  const data = await response.json();
  console.log("RESPONSE:", data);

  if (!response.ok) {
    throw new Error(data.error || "Analyze failed");
  }

  return {
    id: Math.random().toString(36).substring(7),
    url: data.url,
    isSafe: data.isSafe,
    riskScore: data.riskScore,
    features: data.features,
    timestamp: data.timestamp,
  };
}

// ================= STATISTICS =================

export async function getStatistics() {
  const token = getToken();

  const response = await fetch(`${BASE_URL}/api/statistics`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch statistics");
  }

  return await response.json();
}

// ================= HISTORY =================

export async function getHistory() {
  const token = getToken();

  const response = await fetch(`${BASE_URL}/api/history`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch history");
  }

  return await response.json();
}