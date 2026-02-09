import ThreeBackground from "../components/ThreeBackground";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white relative">
      <ThreeBackground />
      <div className="bg-gray-900/80 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-96">
        <h2 className="text-3xl font-bold text-center mb-6 text-purple-400">
          ForgeX Login
        </h2>

        <input type="email" placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700" />
        <input type="password" placeholder="Password"
          className="w-full p-3 mb-2 rounded-lg bg-gray-800 border border-gray-700" />

        <div className="text-right text-sm mb-4">
          <Link to="/forgot" className="text-purple-400">Forgot Password?</Link>
        </div>

        <button className="w-full bg-purple-600 hover:bg-purple-700 p-3 rounded-lg font-semibold">
          Login
        </button>

        <p className="text-center text-sm mt-4">
          New user? <Link to="/signup" className="text-purple-400">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}