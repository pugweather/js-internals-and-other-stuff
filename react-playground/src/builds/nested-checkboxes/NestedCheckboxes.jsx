import { useState } from "react"
import { id } from "zod/locales"

// TODO: add indeterminate checkboxes? 
// See nested checkboxes on GFE for reqs

export default function NestedCheckboxes({ data }) {

    if (!data) return

    const [checkedIds, setCheckedIds] = useState(new Set())

    function handleSetCheckedState(node) {
        setCheckedIds(prev => {
            const newCheckboxes = new Set(prev)
            const childrenCheckboxes = collectIds(node)
            const isNowChecked = !newCheckboxes.has(node.id)
            if (isNowChecked) {
                childrenCheckboxes.forEach(id => newCheckboxes.add(id))
            } else {
                childrenCheckboxes.forEach(id => newCheckboxes.delete(id))
            }
            return newCheckboxes
        })
    }

    function collectIds(node, ids = new Set()) {
        ids.add(node.id)
        node.children?.forEach(child => collectIds(child, ids))
        return ids
    }

    return (
        <div>
            {data.map(cb => <NestedCheckbox key={cb.id} checkbox={cb} checkedIds={checkedIds} toggleChecked={handleSetCheckedState} />)}
        </div>
    )
}

function NestedCheckbox({ checkbox, checkedIds, toggleChecked }) {

    const hasChildren = checkbox?.children
    const isChecked = checkedIds.has(checkbox.id)

    return (
        <div>
             <input id={`checkbox-${checkbox.id}`} type="checkbox" checked={isChecked} onChange={() => toggleChecked(checkbox)} />
             <label htmlFor={`checkbox-${checkbox.id}`}>{checkbox.name}</label>
             {hasChildren && (
                <div style={{paddingLeft: "20px"}}>
                    {checkbox.children.map(cb => <NestedCheckbox key={cb.id} toggleChecked={toggleChecked} checkedIds={checkedIds} checkbox={cb} />)}
                </div>
             )}
        </div>
    )
}