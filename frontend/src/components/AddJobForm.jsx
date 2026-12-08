import { useState } from "react";
import { useAuth } from "../context/AuthContext"

export function AddJobForm({ onSucess }) {

    const [form, setForm] = useState({
        company: "",
        salary: "",
        status: "applied"
    })
    const [isSubmitting, setisSubmitting] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)
    const { token } = useAuth()
    const handleChange = async (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setisSubmitting(true)
        setError(null)
        try {
            const res = await fetch("http://localhost:3000/jobs", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ ...form, salary: Number(form.salary) })
            })
            const data = await res.json()

            if (res.ok) {
                setForm({ company: "", salary: "", status: "applied" })
                onSucess(data)
                setSuccess("Job created sucessfully")
            } else {
                setError(data.message || "Could not add job. Please check your inputs.")
            }
        } catch (err) {
            console.error(err);
            setError("Unable to reach the server. Please try again.")
        } finally {
            setisSubmitting(false)
        }
    }

    return (
        <>
            <form
                onSubmit={handleSubmit}
                className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-wrap gap-3 mb-6 shadow-xl shadow-black/40"
            >
                <input
                    name="company"
                    value={form.company}
                    type="text"
                    onChange={handleChange}
                    placeholder="Enter Company Name"
                    required
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white flex-1 min-w-[160px] focus:outline-none focus:border-blue-500"
                />
                <input
                    name="salary"
                    value={form.salary}
                    type="number"
                    onChange={handleChange}
                    placeholder="Enter Salary"
                    required
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white w-36 focus:outline-none focus:border-blue-500"
                />
                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                >
                    <option value="applied">Applied</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                    <option value="rejected">Rejected</option>
                </select>
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-colors cursor-pointer active:scale-95"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Adding..." : "Add Job"}
                </button>
                {success && <p className="text-green-400 text-xs w-full">{success}</p>}
                {error && <p className="text-red-400 text-xs w-full">{error}</p>}
            </form>
        </>
    )
}