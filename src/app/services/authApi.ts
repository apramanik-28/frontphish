const BASE_URL = "http://127.0.0.1:5000";

export async function getCurrentUser() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/api/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Failed to fetch user");

  return await res.json();
}