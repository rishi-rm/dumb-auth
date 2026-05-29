import { useState } from "react"
import Form from "./Form"

export default function SignUp() {
    const [username, setusername] = useState("")
    const [password, setPassword] = useState("")
    const [email, setEmail] = useState("")
    const [status, setStatus] = useState("")
    const [showOTPField, setShowOTPField] = useState(false)
    const [otpSentStatus, setOtpSentStaus] = useState("")
    const [otpVerifiedStatus, setOtpVerifiedStaus] = useState("")
    const [emailVerified, setEmailVerified] = useState(false)
    const [otp, setOTP] = useState("")
    const [changeEmailDisplay, setChangeEmailDisplay] = useState(false)
    const [lockEmail, setLockEmail] = useState(false)

    const getStatusClass = (message) => {
        const normalized = message.toLowerCase()
        if (normalized.includes("success") || normalized.includes("verified") || normalized.includes("sent") || normalized.includes("created") || normalized.includes("ok")) {
            return "border-emerald-200 bg-emerald-50 text-emerald-900"
        }
        if (normalized.includes("error") || normalized.includes("failed") || normalized.includes("invalid") || normalized.includes("required") || normalized.includes("already")) {
            return "border-rose-200 bg-rose-50 text-rose-900"
        }
        return "border-amber-200 bg-amber-50 text-amber-900"
    }

    const canSignup = username.trim() !== "" && password.trim() !== "" && emailVerified
    const signupHint = emailVerified
        ? "Great! Your email is verified and the form is ready to submit."
        : "Verify your email OTP before creating your account."

    const handleSignup = async () => {
        if (username.trim() === "" || password.trim() === "") {
            setStatus("Please enter both username and password before signing up.")
            return
        }

        if (!emailVerified) {
            setStatus("Please verify your email code before signing up.")
            return
        }

        setStatus("Creating your account... Please wait.")
        const res = await fetch("http://localhost:5000/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                username,
                password
            })
        })

        const data = await res.json()
        setStatus(data.message)
    }

    const getOTP = async () => {
        if (email.trim() === "") {
            setStatus("Enter a valid email address to receive your OTP.")
            return
        }

        setStatus("Sending OTP... check your inbox in a moment.")
        setLockEmail(true)
        setChangeEmailDisplay(true)
        setShowOTPField(true)

        const res = await fetch("http://localhost:5000/send-otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email
            })
        })

        const data = await res.json()
        setOtpSentStaus(data.message)
    }

    const verifyOTP = async () => {
        if (otp.trim() === "") {
            setOtpVerifiedStaus("Enter the OTP from your inbox to verify your email.")
            return
        }

        setOtpVerifiedStaus("Verifying your code...")
        const res = await fetch("http://localhost:5000/verify-otp", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                userOTP: otp,
                email,
            })
        })

        const data = await res.json()
        setOtpVerifiedStaus(data.message)
        if (data.status === 1) {
            setEmailVerified(true)
            setStatus("Your email is verified. You can complete sign up now.")
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-indigo-100 px-6 py-10">
            <div className="mx-auto w-full max-w-5xl rounded-[2rem] border border-white/70 bg-white/90 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-sm">

                <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                    <section className="space-y-6 rounded-[2rem] border border-slate-200 bg-slate-50/90 p-6 shadow-sm">
                        <div className="rounded-[1.75rem] bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-500 p-6 text-white shadow-lg shadow-cyan-200/50">
                            <h2 className="text-2xl font-semibold">Verify your email</h2>
                            <p className="mt-2 text-sm text-cyan-100/90">
                                Enter your email and verify it with the OTP before you create your account.
                            </p>
                        </div>

                        <div className="space-y-5">
                            <div className="grid gap-3">
                                <label className="text-sm font-medium text-slate-700">Email address</label>
                                <input
                                    type="email"
                                    disabled={lockEmail}
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value)
                                        if (lockEmail) setChangeEmailDisplay(false)
                                    }}
                                    placeholder="you@example.com"
                                    className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                                />
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <button
                                    type="button"
                                    onClick={getOTP}
                                    className="inline-flex items-center justify-center rounded-3xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-cyan-200 transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                                >
                                    Send OTP
                                </button>

                                {changeEmailDisplay && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLockEmail(false)
                                            setEmailVerified(false)
                                            setOtpSentStaus("")
                                            setOtpVerifiedStaus("")
                                            setStatus("You can update your email and request a new OTP.")
                                        }}
                                        className="inline-flex items-center justify-center rounded-3xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-400 hover:bg-slate-100"
                                    >
                                        Change email
                                    </button>
                                )}
                            </div>

                            {showOTPField && (
                                <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
                                    <div className="grid gap-3 sm:grid-cols-[1.5fr_auto]">
                                        <input
                                            type="text"
                                            placeholder="Enter OTP code"
                                            value={otp}
                                            onChange={(e) => setOTP(e.target.value)}
                                            className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                                        />
                                        <button
                                            type="button"
                                            onClick={verifyOTP}
                                            className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
                                        >
                                            Verify OTP
                                        </button>
                                    </div>

                                    <div className="mt-4 space-y-3">
                                        {otpSentStatus && (
                                            <div className={`rounded-3xl border px-4 py-3 text-sm ${getStatusClass(otpSentStatus)}`}>
                                                {otpSentStatus}
                                            </div>
                                        )}
                                        {otpVerifiedStatus && (
                                            <div className={`rounded-3xl border px-4 py-3 text-sm ${getStatusClass(otpVerifiedStatus)}`}>
                                                {otpVerifiedStatus}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="rounded-3xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                                        {emailVerified ? "Email verified" : "Pending verification"}
                                    </span>
                                    <span>{emailVerified ? "Your email is confirmed and ready for sign up." : "Send an OTP and verify to continue."}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <aside className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold text-slate-900">Account details</h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Choose a username and password for your new account. Keep it secure and easy to remember.
                            </p>
                        </div>

                        <Form username={username} password={password} setPassword={setPassword} setusername={setusername} />

                        <div className="mt-6 space-y-4">
                            <button
                                type="button"
                                onClick={handleSignup}
                                disabled={!canSignup}
                                className="inline-flex min-w-[10rem] items-center justify-center rounded-3xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-violet-200 transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                            >
                                Create account
                            </button>

                            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                                {signupHint}
                            </div>

                            {status && (
                                <div className={`rounded-3xl border px-4 py-3 text-sm ${getStatusClass(status)}`}>
                                    {status}
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    )
}
