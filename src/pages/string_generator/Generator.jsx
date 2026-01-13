import { useState, useCallback, useEffect } from "react";

const Task2 = () => {
  // useState → manage state
  const [length, setLength] = useState(8);
  const [includeSpecial, setIncludeSpecial] = useState(false);
  const [randomString, setRandomString] = useState("");

  // useCallback → memoized function
  const generateRandomString = useCallback(() => {
    let characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    if (includeSpecial) {
      characters += "!@#$%^&*()_+-=[]{}|;:',.<>?/";
    }

    let result = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters[randomIndex];
    }

    setRandomString(result);
  }, [length, includeSpecial]);

  // useEffect → regenerate when dependencies change
  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  return (
    <div className="p-6 flex flex-col gap-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">
        Random String Generator
      </h1>

      {/* Length Input */}
      <div>
        <label className="block mb-2 font-medium">
          String Length
        </label>
        <input
          type="number"
          min="1"
          max="50"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="border p-2 rounded-xl w-full"
        />
      </div>

      {/* Special Characters Checkbox */}
      <div>
        <label className="flex gap-2 items-center font-medium">
          <input
            type="checkbox"
            className="size-5"
            checked={includeSpecial}
            onChange={(e) => setIncludeSpecial(e.target.checked)}
          />
          Include Special Characters
        </label>
      </div>

      {/* Generate Button */}
      <button
        onClick={generateRandomString}
        className="bg-green-600 text-white px-4 py-2 rounded-xl"
      >
        Generate
      </button>

      {/* Output */}
      {randomString && (
        <>
          <p className="font-semibold">Generated String:</p>
          <div className="p-4 border rounded-xl bg-gray-100">
            <p className="break-all">{randomString}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Task2;
