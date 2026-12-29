const defaultApiUrl = import.meta.env.PROD
  ? "https://smkmuh1skh-api.onrender.com/api"
  : "http://127.0.0.1:8000/api";
const configuredApiUrl = import.meta.env.VITE_API_URL || defaultApiUrl;
export const API_URL = configuredApiUrl.replace(/\/+$/, "");

function endpointUrl(path) {
  const [route, query] = path.split("?", 2);
  const normalizedRoute = route.replace(/^\/+|\/+$/g, "");
  return `${API_URL}/${normalizedRoute}/${query ? `?${query}` : ""}`;
}

export function toList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.results)) return payload.results;
  return payload ? [payload] : [];
}

export async function apiGet(path, { signal } = {}) {
  let response;
  try {
    response = await fetch(endpointUrl(path), {
      headers: { Accept: "application/json" },
      signal,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      "Server sekolah belum merespons. Backend mungkin sedang dinyalakan (cold-start); coba lagi sebentar.",
    );
  }

  if (!response.ok) {
    if (response.status >= 500) {
      throw new Error(
        "Server sekolah sedang menyiapkan layanan. Silakan coba lagi beberapa saat.",
      );
    }
    if (response.status === 404) {
      throw new Error("Data yang dicari belum tersedia atau alamat halaman tidak ditemukan.");
    }
    throw new Error(`Permintaan belum berhasil (kode ${response.status}). Silakan coba lagi.`);
  }

  return response.json();
}

export async function apiPost(path, payload) {
  let response;
  try {
    response = await fetch(endpointUrl(path), {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Pesan belum terkirim karena server belum merespons. Coba lagi beberapa saat.",
    );
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status >= 500) {
      throw new Error("Layanan sedang menyiapkan server. Pesan belum terkirim; silakan coba lagi.");
    }
    const firstError = Object.values(body)[0];
    throw new Error(
      typeof firstError === "string"
        ? firstError
        : "Data belum dapat dikirim. Periksa kembali isian formulir.",
    );
  }
  return body;
}
