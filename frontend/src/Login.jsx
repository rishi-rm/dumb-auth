import { useState } from "react"
import Form from "./Form"

export default function Login() {
    const [username, setusername] = useState("")
    const [password, setPassword] = useState("")
    const [status, setStatus] = useState("")

    const getStatusClass = (message) => {
        const normalized = message.toLowerCase()
        if (normalized.includes("success") || normalized.includes("welcome") || normalized.includes("logged in") || normalized.includes("ok")) {
            return "border-emerald-200 bg-emerald-50 text-emerald-900"
        }
        if (normalized.includes("error") || normalized.includes("failed") || normalized.includes("invalid") || normalized.includes("incorrect") || normalized.includes("not found")) {
            return "border-rose-200 bg-rose-50 text-rose-900"
        }
        return "border-amber-200 bg-amber-50 text-amber-900"
    }

    const canLogin = username.trim() !== "" && password.trim() !== ""
    const loginHint = canLogin
        ? "Ready to sign in! Click the button to access your account."
        : "Enter your username and password to continue."

    const handleLogin = async () => {
        if (username.trim() === "" || password.trim() === "") {
            setStatus("Please enter both username and password to log in.")
            return
        }

        setStatus("Verifying your credentials... Please wait.")
        const res = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username,
                password
            })
        })

        const data = await res.json()
        setStatus(data.message)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-sky-50 to-violet-100 px-6 py-10">
            <div className="mx-auto w-full max-w-md rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-sm">
                <div className="mb-8 text-center">
                    <p className="text-sm uppercase tracking-[0.35em] text-sky-600">Welcome back</p>
                    <h1 className="mt-4 text-3xl font-semibold text-slate-900">Sign in</h1>
                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-600">
                        Enter your credentials to access your account securely.
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="rounded-[1.75rem] bg-gradient-to-r from-sky-500 to-violet-500 p-5 text-white shadow-lg shadow-sky-200/50">
                        <h2 className="text-lg font-semibold">Log in to your account</h2>
                        <p className="mt-1 text-sm text-sky-100/90">
                            Keep your password secure and never share it with anyone.
                        </p>
                    </div>

                    <Form username={username} password={password} setPassword={setPassword} setusername={setusername} />

                    <button
                        type="button"
                        onClick={handleLogin}
                        disabled={!canLogin}
                        className="w-full rounded-3xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                        Sign in
                    </button>

                    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                        {loginHint}
                    </div>

                    {status && (
                        <div className={`rounded-3xl border px-4 py-3 text-sm ${getStatusClass(status)}`}>
                            {status}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}