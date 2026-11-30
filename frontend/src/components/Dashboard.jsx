import { useState, useEffect } from "react";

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
            }catch (err) {
                console.error("Failed to fetch jobs:", err)
            }
        }
        fetchJobs()
    }, [token])

    return (
        <>
            <h1>Job Tracker Dashboard</h1>
            {job.length > 0 ?
                job.map((j) => (
                    <div key={j._id}>
                        {j.company} - {j.status} - ${j.salary}
                    </div>
                )) : "No jobs found"
            }
            <button onClick={onLogout}>Logout</button>
        </>
    )
}