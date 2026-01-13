export const translateText = async (text, targetLang) => {
  const response = await fetch(
    "https://google-translator9.p.rapidapi.com/v2",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-key": import.meta.env.VITE_RAPID_API_KEY,
        "x-rapidapi-host": import.meta.env.VITE_RAPID_API_HOST,
      },
      body: JSON.stringify({
        q: text,
        source: "en",
        target: targetLang,
        format: "text",
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Translation failed");
  }

  const data = await response.json();
  return data;
};