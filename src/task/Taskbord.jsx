import { useState } from "react";
import Searchtask from "./Searchtask";
import TaskAction from "./TaskAction";
import TaskList from "./TaskList";
import Addtask from "./Addtaskmodal";

export default function Taskbord() {
  const defaultTask = {
    id: crypto.randomUUID(),
    title: "Learn React",
    description: "hi this is my description",
    tags: ["web", "react", "js"],
    priority: "high",
    isFavorite: true,
  };

  const [tasks, setTasks] = useState([defaultTask]);
  const [show, setshowaddmodal] = useState(false);

  return (
    <section className="mb-20" id="tasks">
      {/* onClose প্রপ পাস করা হয়েছে যেন মডাল হাইড হতে পারে */}
      {show && <Addtask onClose={() => setshowaddmodal(false)} />}
        
      <div className="container">
        <div className="p-2 flex justify-end">
          <Searchtask />
        </div>

        <div className="rounded-xl border border-[rgba(206,206,206,0.12)] bg-[#1D212B] px-6 py-8 md:px-9 md:py-16">
          <TaskAction onAddClick={() => setshowaddmodal(true)} />
          <div className="overflow-auto">
            <TaskList tasks={tasks} />
          </div>
        </div>
      </div>
    </section>
  );
}