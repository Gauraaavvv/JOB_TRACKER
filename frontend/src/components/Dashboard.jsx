import { useState, useEffect } from "react";
import { AddJobForm } from './AddJobForm'

export const Dashboard = ({ token, onLogout }) => {

    const [job, setJobs] = useState([])

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const res = await fetch("http://localhost:3000/jobs", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                if (res.ok) {
                    const data = await res.json();
                    setJobs(data.jobs)
                }
            } catch (err) {
                console.error("Failed to fetch jobs:", err)
            }
        }
        fetchJobs()
    }, [token])

    function Addjob(createdJob) {
        setJobs([...job, createdJob])
    }

    async function handleStatusChange(jobId, newStatus) {
        try {
            const res = await fetch(`http://localhost:3000/jobs/${jobId}`, {
                method: "PATCH",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ status: newStatus })
            })
            const data = await res.json()
            if (res.ok) {
                setJobs(job.map((j) => (j._id === jobId ? data : j)))
                alert("Status updated")
            } else {
                alert("Failed :" + data.message)
            }
        } catch (err) {
            alert("Network error :" + err.message)
        }
    }

    async function handleDelete(jobId) {
        try {
            const res = await fetch(`http://localhost:3000/jobs/${jobId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`,
                }
            })
            const data = await res.json()
            if (res.ok) {
                setJobs(job.filter((j) => j._id !== jobId))
            } else {
                alert("Failed" + data.message)
            }

        } catch (err) {
            alert("Network error: " + err.message)
        }
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <header className="flex justify-between items-center pb-4 mb-6 border-b border-slate-700">
                <h1 className="text-2xl font-bold text-blue-400">Job Tracker Dashboard</h1>
                <button
                    onClick={onLogout}
                    className="bg-slate-800 hover:bg-red-600 border border-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                >
                    Logout
                </button>
            </header>

            <AddJobForm onSucess={Addjob} token={token} />

            <div className="flex flex-col gap-3">
                {job.length > 0 ? (
                    job.map((j) => (
                        <div
                            key={j._id}
                            className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-wrap justify-between items-center gap-3"
                        >
                            <div>
                                <h3 className="font-semibold text-white">{j.company}</h3>
                                <p className="text-md text-slate-400 mt-4">${j.salary.toLocaleString()}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <select value={j.status} className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 capitalize" onChange={(e) => handleStatusChange(j._id, e.target.value)}>
                                    <option value="applied">Applied</option>
                                    <option value="interview">Interview</option>
                                    <option value="offer">Offer</option>
                                    <option value="rejected">Rejected</option>
                                </select>
                                <button className="px-3 py-1 rounded-lg text-xs font-medium bg-red-500/10 text-red-400 hover:bg-red-600 hover:text-white border border-red-500/30 transition-colors cursor-pointer" onClick={() => handleDelete(j._id)}>
                                    Delete
                                </button>

                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-slate-400 py-8">No jobs found. Add your first application above!</p>
                )}

            </div>
        </div>
    )
}