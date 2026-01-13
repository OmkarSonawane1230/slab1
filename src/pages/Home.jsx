const Home = () => {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-logo mb-4">
        QSkill Internship
      </h1>

      <p className="text-gray-700 mb-6 leading-relaxed">
        <b> Slab 1 </b>
        <br />
        Here I have to complete 3 tasks so i implemented two tasks,
        and implement the task 3 by merging two tasks in a single react app
        using react-router-dom for navigation between different tasks.
      </p>

      <h2 className="text-2xl font-semibold mb-4">
        Internship Tasks
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">
            Task 1: Text Translator
          </h3>
          <p className="text-gray-600 text-sm">
            Create a text translator application using React, Tailwind that will take input as a string in
            english and it will help you to convert it in your favourite language. Use RapidAPI for implementing
            that feature.
          </p>
        </div>

        <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">
            Task 2: Random String Generator
          </h3>
          <p className="text-gray-600 text-sm">
            Create a basic React application that will help you to generate random strings. Please make
            sure that you have to use useState, useCallback & useEffect hooks for implementing that
            application.
          </p>
        </div>

        <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">
            Task 3: Client Side Routing
          </h3>
          <p className="text-gray-600 text-sm">
            Create Client side routing using react-router-dom.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
