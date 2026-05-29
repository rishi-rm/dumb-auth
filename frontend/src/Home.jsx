import { Link } from "react-router-dom"

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-emerald-50 to-cyan-100 px-6 py-10">
            <div className="mx-auto w-full max-w-3xl">
                <div className="rounded-[2.5rem] border border-white/70 bg-white/90 p-12 text-center shadow-2xl shadow-slate-200/50 backdrop-blur-sm">

                    <div className="my-10 h-1 w-24 bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 rounded-full mx-auto opacity-60"></div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Link
                            to="/login"
                            className="inline-flex items-center justify-center rounded-3xl bg-sky-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 active:scale-95"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/signup"
                            className="inline-flex items-center justify-center rounded-3xl bg-emerald-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-700 active:scale-95"
                        >
                            Create Account
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    )
}