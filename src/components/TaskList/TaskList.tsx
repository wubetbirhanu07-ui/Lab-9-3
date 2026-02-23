import { useState,useMemo } from 'react';
import type { TaskListProps, Task } from '../../types';
import TaskItem from '../TaskItem/TaskItem';
import TaskFilter from '../TaskFilter/TaskFilter';

const TaskList = ({ tasks, onStatusChange, onDelete }: TaskListProps) => {
  const [filters, setFilters] = useState<{
    status?: Task['status'];
    priority?: Task['priority'];
  }>({});

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const statusMatch = filters.status
        ? task.status === filters.status
        : true;
      const priorityMatch = filters.priority
        ? task.priority === filters.priority
        : true;

      return statusMatch && priorityMatch;
    });
  }, [tasks, filters]);

  return (
    <div>
      <TaskFilter onFilterChange={setFilters} />

      {filteredTasks.length === 0 ? (
        <p className="text-gray-500">No tasks match the selected filters.</p>
      ) : (
        filteredTasks.map((task) => (
          <TaskItem
            key={task.id} 
            task={task}
            onStatusChange={onStatusChange}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;
