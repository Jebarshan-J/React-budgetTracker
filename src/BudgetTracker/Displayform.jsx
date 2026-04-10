import { useContext } from "react"
import { TaskContext } from "./Budgetmain"
export default function Displayform() {

    const { task, deletetask, index } = useContext(TaskContext)

    const Total = task.reduce((totalvalue, currentvalue) => {
        return totalvalue + Number(currentvalue.amount)
    }, 0)




// style={{boxShadow:'0 4px 10px rgba(0,0,0,0.3)'}}
    return <>
    <div >
        <table cellPadding="15px" >
            <thead>
            <tr>
                <th>Index</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
            {task.map((item) =>
                <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.description}</td>
                    <td>{item.amount}</td>
                    <td>{item.category}</td>
                    <td><button onClick={() => deletetask(item.id)} className="deletebutton" >X</button></td>
                </tr>)}
            </tbody>
            <tbody>
            <tr>
                <td>Total : </td>
                <td><input value={Total}readOnly /></td>
            </tr>
            </tbody>
        </table>
        </div>
    </>
}