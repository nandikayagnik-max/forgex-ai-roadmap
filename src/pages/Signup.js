import ThreeBackground from "../components/ThreeBackground";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white relative">
      <ThreeBackground />

      <div className="bg-gray-900/80 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-96">
        <h2 className="text-3xl font-bold text-center mb-6 text-purple-400">
          Create Account
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700"
        />
        <input
          type="text"
          placeholder="Security Answer (e.g. childhood nickname)"
          className="w-full p-3 mb-4 rounded-lg bg-gray-800 border border-gray-700"
        />

        <button className="w-full bg-purple-600 hover:bg-purple-700 p-3 rounded-lg font-semibold">
          Sign Up
        </button>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-purple-400">Login</Link>
        </p>
      </div>
    </div>
  );
}