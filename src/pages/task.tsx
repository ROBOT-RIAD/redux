import { AddTask } from "@/components/module/task/AddTask";
import TaskCard from "@/components/module/task/TaskCard";
import { selectTask } from "@/redux/features/task/taskSlice"
import { useAppSelector } from "@/redux/hook"



const Task = () => {
  const tasks = useAppSelector(selectTask);
  console.log(tasks)
  return (
    <div className="mx-auto max-w-7xl px-5 mt-20">
      <div className="flex justify-between items-center">
         <h1>Task</h1>
         <AddTask />
      </div>
      <div className="space-y-5 mt-5">
         {
           tasks.map((task)=>(
            <TaskCard task={task} key={task.id}/>
           ))
         }
      </div>  
    </div>
  )
}

export default Task