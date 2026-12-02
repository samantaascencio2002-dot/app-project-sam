
"use client";

import { useState, FormEvent } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError("Correo o contraseña incorrectos.");
        return;
      }

      router.replace("/dashboard/products");
      router.refresh();

    } catch {
      setError("No se pudo iniciar sesión. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">

      <div className="w-full max-w-md bg-zinc-900 border border-gray-800 rounded-2xl p-8 shadow-xl">

        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Iniciar sesión
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Panel de administración
        </p>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">

          <div>
            <label htmlFor="email" className="text-gray-300">
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              required
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-xl text-white"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-gray-300">
              Contraseña
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingresa tu contraseña"
              autoComplete="current-password"
              required
              className="w-full mt-2 p-3 bg-black border border-gray-700 rounded-xl text-white"
            />
          </div>

          {error && (
            <p role="alert" className="text-red-400 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-3 rounded-xl disabled:opacity-50"
          >
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>

        </form>

        <Link
          href="/"
          className="block text-center text-gray-400 hover:text-white mt-6"
        >
          ← Regresar al catálogo
        </Link>

      </div>
    </div>
  );
}

