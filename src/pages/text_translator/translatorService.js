export const translateText = async (text, targetLang) => {
  const response = await fetch(
    "https://google-translator9.p.rapidapi.com/v2",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-key": "7a5588e559msh0d8c86e564231cbp1c4f60jsn71bc07db933f",
        "x-rapidapi-host": "google-translator9.p.rapidapi.com",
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