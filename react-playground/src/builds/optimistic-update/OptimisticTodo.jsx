import { useState, useOptimistic } from "react"

export default function OptimisticTodo() {

    const [inputVal, setInputVal] = useState('')
    const [todos, setTodos] = useState([])
    const [optimisticTodos, setOptimisticTodos] = useOptimistic(todos)

    console.log(optimisticTodos)

    async function handleAddNewTodo() {

        if (!inputVal.length) return

        const exists = todos.find(t => t.name.toLowerCase() === inputVal.toLowerCase())
        if (exists) return
        
        const optimisticTodo = {
            id: crypto.randomUUID(),
            name: inputVal,
            pending: true
        }
        setOptimisticTodos(prev => [...prev, optimisticTodo])
        setInputVal('')
        const newTodo = await createTodo(inputVal)
        setTodos(prev => [...prev, newTodo])
    }

    return (
        <div>
            <form action={handleAddNewTodo}>
                <input 
                    aria-label="add a new todo" 
                    type="text" placeholder="add todo" 
                    value={inputVal} 
                    onChange={(e) => setInputVal(e.target.value)} 
                />
                <button disabled={optimisticTodos.some(t => t.pending)}>add</button>
            </form>
            <ul>
                {optimisticTodos.map(t => <li key={t.id} style={{opacity: t.pending ? .5 : undefined}}>{t.name}</li>)}
            </ul>
            
        </div>
    )
}

function createTodo(name) {
    return wait({ id: crypto.randomUUID(), name: name  }, 1500)
}

function wait(value, delay) {
    return new Promise((resolve) => {
        setTimeout(function() {
            resolve(value)
        }, delay)
    })
}