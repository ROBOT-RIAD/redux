import { createSlice, type PayloadAction , nanoid } from "@reduxjs/toolkit";
import  type { ITask } from "@/types";
import type { RootState } from "@/redux/store";
import { v4 as uuidv4 } from 'uuid';


interface IinitialState {
  tasks: ITask[];
  filter : "all" | "high" | "medium" | "low";
}

const initialState: IinitialState = {
  tasks: [],
  filter : "all",
};


type DraftTask  = Pick<ITask , "title" | "description" | "dueDate" | "priority">
const CreateTask = (taskData : DraftTask): ITask =>{
  return {
    ...taskData,
    id : nanoid(),
    isCompleted : false,
  }
}
const taskSlice = createSlice({
    name : "tasks",
    initialState,
    reducers:{
        addTask:(state , action : PayloadAction<ITask>)=>{
          const tskdatacreae = CreateTask(action.payload);
          state.tasks.push(tskdatacreae);
        }

    }
})

export const selectTask = (state : RootState) =>{
    return state.todo.tasks;
}
export const selectfilter = (state : RootState) =>{
    return state.todo.filter;
}

export const {addTask} = taskSlice.actions;

export default taskSlice.reducer;