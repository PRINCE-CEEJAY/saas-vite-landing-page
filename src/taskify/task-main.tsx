import { useReducer } from "react"
import TaskForm from "./components/task-form"
import TaskRow from "./components/task-row"


const initialState = []

// helper function
const createTask = (text) => {
    return {
        id: Date.now(),
        title: text,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
        completed: false,
    }
}

// the reducer
const reducer = (state, action) => {
    switch(action.type){
        case 'add-task':
            return [...state, createTask(action.payload.text)]
    }
}

const TaskMain = () => {
    const [state, dispatch] = useReducer(reducer, initialState)


    setTimeout(()=>{
        console.log(state)
    }, 2000)
    
    return <div>
       <TaskForm state = {state} text={'create'} dispatch = {dispatch}/>
       {
        state && 
         <table className="w-full">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>TITLE</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th colSpan={2}>Actions</th>
                </tr>
            </thead>
        <tbody>
        {state.map(task => (
            <TaskRow key={task.id} task = { state } dispatch={ dispatch }/>
        ))}
        </tbody>
        </table>
       }

    </div>
}
export default TaskMain