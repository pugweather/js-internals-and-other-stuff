import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import styles from "./JobBoard.module.css"

export default function JobBoard() {

    const [term, setTerm] = useState('')

    const { data, isPending, isError, error, refetch } = useQuery({
        queryKey: ["jobs", term],
        queryFn: () => fetchJobs(term)
    })
    
    // console.log(data)

    function fetchJobs(term) {
        async function getJobs(term) {
            const response = await fetch(`https://remotive.com/api/remote-jobs?search=${term}&limit=10`)
            if (!response.ok) {
                throw new Error("Couldn't fetch jobs for term: " + term)
            }
            const data = await response.json()
            return data
        }
        return getJobs(term)
    }

    return (
        <div>
            <button onClick={() => refetch("software")}>fetch</button>
        </div>
    )

}
