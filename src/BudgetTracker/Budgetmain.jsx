import { createContext, use, useEffect } from "react";
import { useState } from "react";
import Selector from "./Selector";
import Displayform from "./Displayform";
import "./Budget.css"

export const TaskContext = createContext(null)

export default function Budgetmain() {

    const [task, settask] = useState([])
    const [index, setindex] = useState(1)

    useEffect(() => {
        if(task.length > 0) {
            localStorage.setItem("task", JSON.stringify(task))
        }
    },[task])
    useEffect(() => {
        const storedtask = JSON.parse(localStorage.getItem("task"))||[]
        settask(storedtask)
    },[])

    const addtask = (data) => {
        settask([...task, {...data, id:index}]);
        
        setindex(index+1)   
    };

    const deletetask = (id) => {
        const newtask = task.filter((data) => {
            return data.id !== id
        
        })
        settask(newtask)
        localStorage.removeItem("task")
 }

    return <TaskContext value={{ task, addtask, deletetask, index }}>
        <h1 style={{textAlign: 'center',color: '#0a407a'}} >Budget Tracker</h1>
        <div className="twoform">
        <Selector />
        <Displayform />
        </div>

    </TaskContext>
}

