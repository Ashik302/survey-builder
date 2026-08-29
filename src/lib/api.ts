const API_URL = import.meta.env.VITE_API_URL;

interface ApiOptions extends RequestInit {
  token?: string;
}

export const api = async <T>(
  endpoint: string,
  options?: ApiOptions,
): Promise<T> => {
  const token = localStorage.getItem("access_token");

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers: {
        "Content-Type": "application/json",

        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),

        ...options?.headers,
      },
    },
  );


  if (response.status === 401) {
    localStorage.removeItem("access_token");

    window.location.href = "/login";

    throw new Error("Session expired. Please login again.");
  }

  if (response.status === 403) {
    throw new Error(
      "You do not have permission to perform this action.",
    );
  }

  let data: any;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid server response.");
  }

  if (!response.ok) {
    throw new Error(
      data?.message || "Something went wrong.",
    );
  }

  return data as T;
};