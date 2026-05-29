export default function Form({ username, password, setusername, setPassword }) {
    return (
        <div className="space-y-6 rounded-[1.75rem] border border-slate-200 bg-slate-50/90 p-6">
            <div className="grid gap-3">
                <label className="text-sm font-medium uppercase tracking-[0.18em] text-slate-600">Username</label>
                <input
                    type="text"
                    value={username}
                    onChange={(e) => setusername(e.target.value)}
                    placeholder="Choose a username"
                    className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                />
            </div>

            <div className="grid gap-3">
                <label className="text-sm font-medium uppercase tracking-[0.18em] text-slate-600">Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a strong password"
                    className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
            </div>
        </div>
    )
}