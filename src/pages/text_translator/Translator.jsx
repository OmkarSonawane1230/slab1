import { useState } from "react";
import { translateText } from "./translatorService";

const Translator = () => {
    const [inputText, setInputText] = useState("");
    const [translatedText, setTranslatedText] = useState("");
    const [targetLang, setTargetLang] = useState("hi");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleTranslate = async () => {
        if (!inputText.trim()) {
            setError("Please enter some text");
            return;
        }

        setError("");
        setLoading(true);

        try {
            const result = await translateText(inputText, targetLang);
            setTranslatedText(
                result.data.translations[0].translatedText
            );
        } catch (err) {
            setError("Translation failed. Try again.");
        }

        setLoading(false);
    };

    return (
        <div className="p-6 max-w-3xl flex flex-col gap-4 mx-auto">
            <h1 className="text-2xl font-bold">Text Translator</h1>

            <textarea
                className="w-full border p-3 rounded-xl"
                rows="5"
                placeholder="Enter text in English"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
            />

            <div className="flex gap-4">
                <select
                    className="border p-2 rounded-xl"
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                >
                    <option value="hi">Hindi</option>
                    <option value="mr">Marathi</option>
                    <option value="gu">Gujarati</option>
                    <option value="ta">Tamil</option>
                    <option value="te">Telugu</option>
                    <option value="kn">Kannada</option>
                    <option value="ml">Malayalam</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="es">Spanish</option>
                    <option value="zh-CN">Chinese</option>
                    <option value="ja">Japanese</option>
                </select>

                <button
                    onClick={handleTranslate}
                    className="bg-blue-600 text-white px-5 py-2 rounded-xl"
                >
                    {loading ? "Translating..." : "Translate"}
                </button>
            </div>

            {error && <p className="text-red-600">{error}</p>}

            {translatedText && (
                <>
                    <h2 className="font-semibold">Translated Text:</h2>
                    <div className="p-4 border rounded-xl bg-gray-100">
                        <p>{translatedText}</p>
                    </div>
                </>
            )}
        </div>
    );
};

export default Translator;
