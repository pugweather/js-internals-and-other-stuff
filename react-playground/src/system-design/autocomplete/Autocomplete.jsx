import { useState, useEffect } from "react"
import useAutocomplete from "./useAutocomplete"
import styles from "./Autocomplete.module.css"

export default function Autocomplete({ getData, limit, maxCacheSize }) {

    const {query, setQuery, results} = useAutocomplete(getData, limit, maxCacheSize)

    const showDropdown = query.trim().length > 0 && results.length > 0

    return (
        <div>
            <div className={styles.wrapper}>
                <input type="text" onChange={(e) => setQuery(e.target.value)} value={query} autoFocus />
                {
                    showDropdown && (
                        <ul className={styles.resultsWrapper}>
                            {results?.map(x => <li key={x.id} className={styles.resultItem}>{x.title}</li>)}
                        </ul>  
                    )
                }
            </div>
        </div>
    )
}