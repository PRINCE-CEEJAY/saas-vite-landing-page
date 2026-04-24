import { useState } from "react"

const TaskForm = ({text, dispatch}) => {
    const [taskInput, setTaskInput] = useState<string>("")

    const handleSubmit = (event) => {        
        event.preventDefault()
        
        if(text == 'create'){
            dispatch({type: 'create-task', payload: {text: taskInput}})

        } else if (text == 'update'){
            dispatch({type: 'update-task', payload: {text: taskInput}})
            
        }
    }

 return (
 <form className="flex flex-col justify-center items-center" onSubmit={handleSubmit}>
    <div className="flex items-center font-bold">
        <label htmlFor="task-form">Task</label>
        <input 
        className=""
        type="text"  
        value={taskInput} onChange={(event)=>setTaskInput(event.target.value)}/>
        <button className="btn btn-primary">{text == 'update' ? 'Update': 'Create'}</button>
    </div>
 </form>
 )
}

export default TaskForm