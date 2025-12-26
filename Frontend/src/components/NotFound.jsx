import { useNavigate } from "react-router-dom";
import notFoundImg from "../assets/notfound.svg";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center space-y-6">

        <img
          src={notFoundImg}
          alt="404 Not Found"
          className="w-full max-w-md"
        />

        <h1 className="text-3xl font-bold text-gray-800">
          404 – Page Not Found
        </h1>

        <p className="text-gray-600 text-sm max-w-md">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
        >
          Go to Home
        </button>

      </div>
    </div>
  );
}

export default NotFound;
