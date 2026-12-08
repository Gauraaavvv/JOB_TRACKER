import { useState, useEffect, } from "react";
import { AddJobForm } from './AddJobForm'
import { useAuth } from '../context/AuthContext'

export const Dashboard = () => {

    const [job, setJobs] = useState([])
    const [loader, setLoader] = useState(true)
    const [error, setError] = useState(null)
    const { token, handleLogOut } = useAuth()
    const [search, setSearch] = useState("")
    const [minSalary, setSalary] = useState("")
    const [status, setStatus] = useState("all")

    const filteredJobs = job.filter((j) => {
        const matchesCompany = j.company.toLowerCase().includes(search.toLowerCase());
        const matchesSalary = minSalary === "" || j.salary >= Number(minSalary);
        const matchesStatus = status === "all" || j.status === status;
        return matchesCompany && matchesSalary && matchesStatus;
    });

    useEffect(() => {
        const fetchJobs = async () => {
            setError(null)
            try {
                const res = await fetch("http://localhost:3000/jobs", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                const data = await res.json();
                if (res.ok) {
                    setJobs(data.jobs)
                } else {
                    setError(data.message)
                }
            } catch (err) {
                console.error(err)
                setError("Unable to connect right now. Please try again later.")
            } finally {
                setLoader(false)
            }
        }
        fetchJobs()
    }, [token])

    function Addjob(createdJob) {
        setJobs([...job, createdJob])
    }

    async function handleStatusChange(jobId, newStatus) {
        setError(null)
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
                setError(data.message)
            }
        } catch (err) {
            console.error(err)
            setError("Unable to connect right now. Please try again later.")
        }
    }

    async function handleDelete(jobId) {
        setError(null)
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
                setError(data.message)
            }

        } catch (err) {
            console.error(err)
            setError("Unable to connect right now. Please try again later.")
        }
    }


    return (
        <>
            <div className="w-full max-w-4xl mx-auto">
                <header className="flex justify-between items-center pb-4 mb-6 border-b border-slate-700">
                    <h1 className="text-2xl font-bold text-blue-400">Job Tracker Dashboard</h1>
                    <button
                        onClick={handleLogOut}
                        className="bg-slate-800 hover:bg-red-600 border border-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer"
                    >
                        Logout
                    </button>
                </header>

                <AddJobForm onSucess={Addjob} token={token} />
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-wrap gap-3 mb-6 shadow-xl shadow-black/40">
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by Company Name" className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white  w-70 focus:outline-none focus:border-blue-500" />

                    <input
                        name="salary"
                        type="number"
                        value={minSalary}
                        placeholder="Search By Salary"
                        onChange={(e) => setSalary(e.target.value)}
                        required
                        className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white w-70 focus:outline-none focus:border-blue-500"
                    />

                    <select className="px-3 py-4  rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 w-50 capitalize" onChange={(e) => setStatus(e.target.value)}>
                        <option value="all">Search By Status</option>
                        <option value="applied">Applied</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="rejected">Rejected</option>
                    </select>

                    {/* <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-2 rounded-lg text-sm transition-colors cursor-pointer active:scale-95"
                        onSubmit={handleSearch}
                    >
                        {"Search Job"}
                    </button> */}
                </div>

                {error && <p className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-4 text-sm text-center">{error}</p>}

                {loader ?
                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto my-8" /> :
                    <div className="flex flex-col gap-3">
                        {filteredJobs.length > 0 ? (
                            filteredJobs.map((j) => (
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
                        ) : !error && (
                            <p className="text-center text-slate-400 py-8">No jobs found. Add your first application above!</p>
                        )}

                    </div>
                }
            </div>

        </>
    )
}