import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin" && password === "1234") {
      navigate("/dashboard");
    } else {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('img/landscape.jpg')" }}
    >
      <div className="bg-white/90 backdrop-blur-sm p-10 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-sky-500 text-center mb-6">
          Iniciar Sesión
        </h2>

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Usuario / Email"
            className="w-full p-3 border rounded mb-4 focus:outline-sky-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-3 border rounded mb-4 focus:outline-sky-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-500 text-sm mb-3">{error}</p>
          )}

          <button className="w-full bg-sky-400 hover:bg-sky-500 text-white p-3 rounded transition">
            Iniciar sesión
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;