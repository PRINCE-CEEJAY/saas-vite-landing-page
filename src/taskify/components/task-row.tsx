const TaskRow = ({task, dispatch}) => {
    return (
        <tr>
            <td>{task.id}</td>
            <td>{task.title}</td>
            <td>{task.date}</td>
            <td>{task.time}</td>
            <td colSpan={2}>
                <button onClick={dispatch({type: 'edit-task', payload: {id: task.id}})}>Edit</button>
                <button onClick={dispatch({type: 'delete-task', payload: {id: task.id}})}>Delete</button>
            </td>
        </tr>
    )

}

export default TaskRow