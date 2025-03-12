export default function NotFound() {    
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
        <h1 className="text-6xl font-bold text-white">404</h1>
        <p className="text-xl text-gray-300 mt-2">Oops! Page not found.</p>
        <a href="/" className="mt-5 px-6 py-3 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition">
          Go Back Home
        </a>
      </div>
    );
  }
  