import { Message } from "../types/chat";

const BACKEND_URL = "http://10.48.111.41:3000";

export async function sendMessage(messages: Message[]): Promise<string> {
  if (!BACKEND_URL) throw new Error("BACKEND_NOT_CONFIGURED");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch(`${BACKEND_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: messages.map(({ role, content }) => ({ role, content }))
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      if (response.status === 401) throw new Error("INVALID_API_KEY");
      if (response.status === 429) throw new Error("RATE_LIMIT");
      throw new Error(`API_${response.status}`);
    }

    const data = await response.json();
    if (!data?.message) throw new Error("INVALID_RESPONSE");
    return data.message;
  } catch (error: any) {
    if (error?.name === "AbortError") throw new Error("TIMEOUT");
    if (error?.message === "Network request failed") throw new Error("NETWORK");
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}