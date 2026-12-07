import { useState } from "react"

function RegisterForm({ onAuthSucess }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    })
    const [showLoginForm, setShowLoginForm] = useState(false)
    const [loader, setLoader] = useState(false)
    const [error, setError] = useState(null)

    const url = showLoginForm ? "http://localhost:3000/auth/login" : "http://localhost:3000/auth/register"
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoader(true)
        setError(null)
        try {
            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(form)
            })

            const data = await res.json()
            console.log(data)
            if (res.ok) {
                localStorage.setItem("token", data.token)
                onAuthSucess(data.token)
                alert(showLoginForm ? "Login successful!" : "Account created successfully!");;
            }
            else {
                setError(data.message || "Unable to connect right now")
            }
        } catch (err) {
            console.log(err.message)
            setError("Unable to connect right now. Please try again later.")
        } finally {
            setLoader(false)
        }
    }
    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="flex flex-col  gap-4 w-88 bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl shadow-black/60 animate-vibrate"
            >
                <h2 className="text-xl font-bold text-center text-blue-400 mb-2">
                    {showLoginForm ? "Welcome Back" : "Create Account"}
                </h2>
                {!showLoginForm && <div>
                    <label className="block text-center text-xs font-semibold tracking-wide text-slate-300 mb-1.5">
                        Full Name
                    </label>
                    <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white text-center focus:outline-none focus:border-blue-500 text-sm transition-all"
                    />
                </div>}
                <div>
                    <label className="block text-center text-xs font-semibold tracking-wide text-slate-300 mb-1.5">
                        Email Address
                    </label>
                    <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="user@example.com"
                        required
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white text-center focus:outline-none focus:border-blue-500 text-sm transition-all"
                    />
                </div>
                <div>
                    <label className="block text-center text-xs font-semibold tracking-wide text-slate-300 mb-1.5">
                        Password
                    </label>
                    <input
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white text-center focus:outline-none focus:border-blue-500 text-sm transition-all"
                    />
                </div>
                <p className="text-center text-xs text-slate-400 mt-2">
                    {showLoginForm ? "Don't have an account? " : "Already have an account? "}
                    <button type="button" onClick={() => {
                        setError(null)
                        setShowLoginForm(!showLoginForm)
                        setForm({ name: "", email: "", password: "" })
                    }
                    } className="text-blue-400 hover:underline font-semibold">
                        {showLoginForm ? "Sign Up" : "Log in"}
                    </button>
                </p>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold p-2.5 rounded-lg transition-all text-sm mt-2 shadow-lg shadow-blue-600/30 cursor-pointer active:scale-95"
                >
                    {!showLoginForm ? "Sign up" : "Log in"}
                </button>
                {loader && <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto my-8" />}
                {error && <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-4 text-sm text-center">{error}</p>}
            </form>
        </>
    )
}
export default RegisterForm