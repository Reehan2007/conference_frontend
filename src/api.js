// ✅ BASE URL (RAILWAY)
const BASE = "https://conferencebackend-production-88a5.up.railway.app/api";

// ✅ helper function
const handleResponse = async (res) => {
  const text = await res.text();

  if (!res.ok) {
    throw new Error(text || "Request failed");
  }

  return text ? JSON.parse(text) : {};
};

// ✅ REGISTER
export const registerUser = async (data) => {
  const res = await fetch(`${BASE}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// ✅ LOGIN
export const loginUser = async (data) => {
  const res = await fetch(`${BASE}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// ✅ GET CONFERENCES
export const getConferences = async () => {
  const res = await fetch(`${BASE}/conferences`);
  return handleResponse(res);
};

// ✅ ADD CONFERENCE
export const addConference = async (data) => {
  const res = await fetch(`${BASE}/conferences`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};

// ✅ GET SESSIONS
export const getSessions = async () => {
  const res = await fetch(`${BASE}/sessions`);
  return handleResponse(res);
};

// ✅ SUBMIT PAPER
export const submitPaper = async (data) => {
  const res = await fetch(`${BASE}/papers`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(res);
};