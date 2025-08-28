import { createBrowserRouter } from "react-router";
import App from "@/App";
import User from "@/pages/user";
import Task from "@/pages/task";
const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children:[
        {
            index:true,
            Component: Task
        },
        {
            path:"user",
            Component: User,
        },
    ]
  },
]);

export default router;
