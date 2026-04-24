import './App.css'
import TaskMain from './taskify/task-main'

function App() {
  return (
    <div className='flex flex-col justify-center items-center min-h-screen'>
     <h1 className='text-lg font-bold text-red-800'>HOMEPAGE</h1>
     <TaskMain/>
    </div>
  )
}

export default App
