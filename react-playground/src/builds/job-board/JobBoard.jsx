import { useState, useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import styles from "./JobBoard.module.css"

export default function JobBoard() {

    const [term, setTerm] = useState('')
    const debouncedTerm = useDebounce(term, 1500)

    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey: ["jobs", debouncedTerm],
        queryFn: () => fetchJobs(debouncedTerm)
    })

    const jobs = data?.jobs || []
    console.log(jobs)
    const filteredJobs = jobs.filter(j => 
        j.title.toLowerCase().toLowerCase().includes(debouncedTerm) || 
        j.company_name.toLowerCase().toLowerCase().includes(debouncedTerm)
    )
    
    console.log(filteredJobs)

    async function fetchJobs(term) {
        const response = await fetch(`https://remotive.com/api/remote-jobs?search=${term}&limit=10`)
        if (!response.ok) {
            throw new Error("Couldn't fetch jobs for term: " + term)
        }
        const data = await response.json()
        return data
    }

    return (
        <div className={styles.wrapper}>
            <input type="text" value={term} onChange={(e) => setTerm(e.target.value)} />
            <div className={styles.jobsGrid}>
                {filteredJobs.map(job => <JobCard job={job} />)}
            </div>
            {/* <button onClick={() => refetch("software")}>fetch</button> */}
        </div>
    )

}

function JobCard({ job }) {

    function stripHtml(html) {
        const div = document.createElement("div")
        div.innerHTML = html
        return div.textContent
    }

    return (
        <div className={styles.card}>
            <h2 className={styles.cardTitle}>{job.title}</h2>
            <div className={styles.cardTagsWrapper}>{job.tags?.slice(0, 6).map(tag => <span className={styles.cardTag}>{tag}</span>)}</div>
            <div className={styles.cardDescription}>{stripHtml(job.description)}</div>
        </div>
    )
}

function useDebounce(term, delayMs) {

    const [debouncedTerm, setDebouncedTerm] = useState(term)

    useEffect(() => {

        const timeoutId = setTimeout(() => {
            setDebouncedTerm(term)
        }, delayMs)

        return () => {
            clearTimeout(timeoutId)
        }
    }, [term, delayMs])

    return debouncedTerm
}