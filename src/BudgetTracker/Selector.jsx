import { use, useContext, useEffect, useState } from "react"
import Displayform from "./Displayform"
import { TaskContext } from "./Budgetmain"

export default function Selector() {


    const [description, setdescription] = useState("")
    const [amount, setamount] = useState()
    const [category, setcategory] = useState()
    const { addtask } = useContext(TaskContext)
   const [selectcolor, setselectcolor] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (description && amount && category == "") {
            const data = {
                description: description,
                amount: amount,
                category: category
            }
            addtask(data)
            setdescription("")
            setamount("")
            setcategory("")
        }

    }
    // const handleselect=(e)=>{
       
    //     setcategory(e.target.value)

    //     if(e.target.value == "Entertaiment" && Number(amount) > 1000){
    //         setselectcolor(true)
    //     }else{
    //         setselectcolor(false)
    //     }    
    //     console.log(category)
    // }
    useEffect(()=>{
         if(category == "Entertaiment" && Number(amount) > 1000){
            setselectcolor(true)
        }else{
            setselectcolor(false)
        }    
    },[category,amount])
//   style={{textAlign: 'center',color: '#f4fb91d3'}} 
// style={{backgroundColor:'#690f7a', color:'white', padding:'20px', borderRadius:'10px',width:'61%'}}
    return <>
        <div >
            <h1  >Budget Tracker</h1>
            <form onSubmit={handleSubmit}>
                <label>Description:</label>
                <input type="text" onChange={(e) => setdescription(e.target.value)} value={description} />
                <label>Amount:</label>
                <input type="number" onChange={(e) => setamount(e.target.value)} value={amount} />
                <label>Categories:</label>
                <select  onChange={(e) => setcategory(e.target.value)} value={category} style={{ backgroundColor: selectcolor ? "red" : "white" }}  >
                    <option>-Select category-</option>
                    <option>Food</option>
                    <option>Travel</option>
                    <option>Entertaiment</option>
                </select>
                <button type="submit" >Submit</button>
            </form>
        </div>

    </>
}