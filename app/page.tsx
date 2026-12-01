export default function Home() {
  return (
    <main className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-purple-700">
        Welcome to MascotBuddy!
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        Your friendly digital assistant.
      </p>

      <div className="mt-8 text-8xl">
        🤖
      </div>

      <button className="mt-8 rounded-xl bg-purple-600 px-6 py-3 text-white hover:bg-purple-700">
        Say Hello!
      </button>
    </main>
  );
}
