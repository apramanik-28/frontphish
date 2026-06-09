# API Integration Guide

## Overview

This frontend application is now configured as a dummy frontend with zero/empty initial values, ready for backend API integration. All data currently displayed is set to 0 or empty states.

## Files to Update for Backend Integration

### 1. `/src/app/services/phishingDetectionApi.ts`

This is the main API service file. Replace the dummy implementations with actual backend API calls.

#### Current Functions:

**`analyzeUrl(request: AnalysisRequest): Promise<AnalysisResponse>`**
- Currently returns: risk score of 0, empty features, "Unknown" statuses
- Replace with: POST request to your backend endpoint

```typescript
// Example implementation:
export async function analyzeUrl(request: AnalysisRequest): Promise<AnalysisResponse> {
  const response = await fetch('https://your-api.com/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getAuthToken()}`, // if needed
    },
    body: JSON.stringify(request),
  });
  
  if (!response.ok) {
    throw new Error('Failed to analyze URL');
  }
  
  return await response.json();
}
```

**`getStatistics(): StatisticsResponse`**
- Currently returns: all zeros (totalScans: 0, threatsDetected: 0, etc.)
- Replace with: GET request to your statistics endpoint

```typescript
// Example implementation:
export async function getStatistics() {
  const response = await fetch('https://your-api.com/api/statistics');
  return await response.json();
}
```

### 2. `/src/app/hooks/useScanHistory.ts`

Currently loads from localStorage. Update to fetch from backend:

```typescript
// Add API call in useEffect:
useEffect(() => {
  const loadHistory = async () => {
    try {
      const response = await fetch('https://your-api.com/api/history');
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error('Failed to load history:', error);
    }
    setIsLoading(false);
  };

  loadHistory();
}, []);
```

### 3. `/src/app/pages/DashboardPage.tsx`

Currently shows zero values for all charts. Update to fetch real analytics:

```typescript
// Add state and API call:
const [analyticsData, setAnalyticsData] = useState(null);

useEffect(() => {
  const fetchAnalytics = async () => {
    const response = await fetch('https://your-api.com/api/analytics');
    const data = await response.json();
    setAnalyticsData(data);
  };
  
  fetchAnalytics();
}, []);
```

### 4. Authentication Pages

**`/src/app/pages/LoginPage.tsx`**
**`/src/app/pages/RegisterPage.tsx`**

Add actual authentication API calls:

```typescript
// Login example:
const handleLogin = async (email: string, password: string) => {
  const response = await fetch('https://your-api.com/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  
  const data = await response.json();
  // Store token
  localStorage.setItem('authToken', data.token);
};
```

## Recommended Backend API Endpoints

### Analysis
- `POST /api/analyze` - Analyze a URL
  - Body: `{ url: string }`
  - Response: `AnalysisResponse` (see interface in phishingDetectionApi.ts)

### Statistics
- `GET /api/statistics` - Get overall statistics
  - Response: `{ totalScans, threatsDetected, safeUrls, accuracy }`

### Analytics
- `GET /api/analytics` - Get dashboard analytics data
  - Response: 
  ```json
  {
    "scanTrendData": [{ date: string, scans: number }],
    "threatDistributionData": [{ name: string, value: number }],
    "riskDistributionData": [{ range: string, count: number }],
    "performance": { avgResponseTime, uptime, activeUsers }
  }
  ```

### History
- `GET /api/history` - Get scan history
  - Response: `ScanResult[]`
- `DELETE /api/scans/:id` - Delete a scan record

### Authentication
- `POST /api/auth/register` - Register new user
  - Body: `{ email, password, name }`
- `POST /api/auth/login` - Login
  - Body: `{ email, password }`
  - Response: `{ token, user }`
- `POST /api/auth/logout` - Logout
- `GET /api/auth/me` - Get current user

## Data Interfaces

All TypeScript interfaces are defined in:
- `/src/app/services/phishingDetectionApi.ts` - AnalysisRequest, AnalysisResponse
- `/src/app/hooks/useScanHistory.ts` - ScanResult

Make sure your backend API responses match these interfaces, or update the interfaces to match your backend.

## Environment Variables

Create a `.env` file for your API configuration:

```env
VITE_API_BASE_URL=https://your-api.com
VITE_API_KEY=your-api-key
```

Access in code:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
```

## Authentication Token Management

Consider creating an auth utility:

```typescript
// /src/app/utils/auth.ts
export const getAuthToken = () => localStorage.getItem('authToken');
export const setAuthToken = (token: string) => localStorage.setItem('authToken', token);
export const clearAuthToken = () => localStorage.removeItem('authToken');
```

## Error Handling

Add proper error handling for API calls:

```typescript
try {
  const response = await fetch('/api/endpoint');
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  return data;
} catch (error) {
  console.error('API Error:', error);
  toast.error('Failed to fetch data');
  throw error;
}
```

## CORS Configuration

Ensure your backend is configured to accept requests from your frontend domain:

```javascript
// Backend CORS example (Express.js)
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

## Testing Your Integration

1. Replace one function at a time (start with `analyzeUrl`)
2. Test with real backend endpoints
3. Check browser DevTools Network tab for API calls
4. Verify data flows correctly through the UI
5. Test error scenarios (network failures, invalid data, etc.)

## Current State Summary

All data is currently set to zero/empty:
- ✅ Dashboard stats: 0 scans, 0 threats, 0% accuracy
- ✅ Charts: All showing zero data points
- ✅ Analysis results: 0 risk score, empty features
- ✅ History: Empty by default (loads from localStorage)
- ✅ Home page stats: 0 URLs analyzed, 0% accuracy

Replace the TODO comments in `phishingDetectionApi.ts` with your actual API calls to integrate with your backend.
