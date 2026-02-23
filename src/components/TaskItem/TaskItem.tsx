import type { TaskItemProps, TaskStatus } from '../../types';

const statusStyles: Record<TaskStatus, string> = {
  pending: 'bg-yellow-100 border-yellow-400',
  'in-progress': 'bg-blue-100 border-blue-400',
  completed: 'bg-green-100 border-green-400',
};

const priorityStyles = {
  low: 'text-gray-500',
  medium: 'text-orange-500',
  high: 'text-red-500',
};

const TaskItem = ({ task, onStatusChange, onDelete }: TaskItemProps) => {
  return (
    <div
      className={`p-4 mb-3 border-l-4 rounded shadow hover:shadow-md transition ${statusStyles[task.status]}`}
    >
      <h3 className="text-lg font-semibold">{task.title}</h3>
      <p className="text-sm text-gray-600">{task.description}</p>

      <div className="flex justify-between items-center mt-3">
        <select
          value={task.status}
          onChange={(e) =>
            onStatusChange(task.id, e.target.value as TaskStatus)
          }
          className="border rounded px-2 py-1"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>

      <div className="mt-2 text-sm">
        <span className={priorityStyles[task.priority]}>
          Priority: {task.priority}
        </span>
        <span className="ml-4">Due: {task.dueDate}</span>
      </div>
    </div>
  );
};

export default TaskItem;
