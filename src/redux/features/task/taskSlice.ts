import { createSlice } from "@reduxjs/toolkit";
import  type { ITask } from "@/types";
import type { RootState } from "@/redux/store";


interface IinitialState {
  tasks: ITask[];
  filter : "all" | "hish" | "medium" | "low";
}

const initialState: IinitialState = {
  tasks: [
    {
      id: "kdkdkjjfk",
      title: "initialixer",
      description: "djjdjskkdkkd",
      dueDate: "2025-11",
      isCompleted: false,
      priority: "High",
    },
  ],
  filter : "all",
};

const taskSlice = createSlice({
    name : "tasks",
    initialState,
    reducers:{

    }
})

export const selectTask = (state : RootState) =>{
    return state.todo.tasks;
}
export const selectfilter = (state : RootState) =>{
    return state.todo.filter;
}

export default taskSlice.reducer;