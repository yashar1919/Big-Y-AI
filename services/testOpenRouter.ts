/**
 * Test script to verify OpenRouter API key and connectivity
 */
export async function testOpenRouterAPI() {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

  if (!apiKey) {
    console.error("❌ API Key not found");
    return;
  }

  console.log("🔍 Testing OpenRouter API...");
  console.log("API Key (first 20 chars):", apiKey.substring(0, 20) + "...");

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": window.location.href,
          "X-Title": "Big Y Chat Test",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "mistralai/mistral-7b-instruct:free",
          messages: [
            {
              role: "user",
              content: "سلام",
            },
          ],
          stream: false,
          max_tokens: 100,
        }),
      }
    );

    console.log("Response Status:", response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json();
      console.error("❌ API Error:", errorData);
      return;
    }

    const data = await response.json();
    console.log("✅ API Response:", data);
    console.log("Response text:", data.choices?.[0]?.message?.content);
  } catch (error) {
    console.error("❌ Fetch Error:", error);
  }
}
