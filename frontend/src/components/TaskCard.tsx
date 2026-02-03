import { useDraggable } from "@dnd-kit/core";
import { useNavigate } from "react-router-dom";
import type { Task } from "../types/task";

function TaskCard({ task }: { task: Task }) {
  const navigate = useNavigate();

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id.toString(),
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  return (
    <div
      style={style}
      className="border p-4 mb-4 rounded shadow bg-white dark:bg-gray-700"
      onClick={() => navigate(`/task/${task.id}`)}   // ✅ whole card clickable
    >
      {/* ONLY THIS SMALL BOX IS DRAGGABLE */}
      <div
        ref={setNodeRef}                 
        {...listeners}
        {...attributes}
        className="bg-gray-300 dark:bg-gray-600 text-xs p-1 w-fit mb-2 cursor-move"
      >
        Drag
      </div>

      <h3 className="text-lg font-bold">{task.title}</h3>
      <p>{task.description}</p>
      <p className="text-sm">Priority: {task.priority}</p>
    </div>
  );
}

export default TaskCard;