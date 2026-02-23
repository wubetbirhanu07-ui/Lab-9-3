import { useState } from 'react';
import type { TaskFilterProps, TaskStatus } from '../../types';

const TaskFilter = ({ onFilterChange }: TaskFilterProps) => {
  const [status, setStatus] = useState<TaskStatus | ''>('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high' | ''>('');

  const handleChange = (
    newStatus: TaskStatus | '',
    newPriority: 'low' | 'medium' | 'high' | ''
  ) => {
    onFilterChange({
      status: newStatus || undefined,
      priority: newPriority || undefined,
    });
  };

  return (
    <div className="flex gap-4 mb-4">
      <select
        value={status}
        onChange={(e) => {
          const value = e.target.value as TaskStatus | '';
          setStatus(value);
          handleChange(value, priority);
        }}
        className="border px-3 py-1 rounded"
      >
        <option value="">All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={priority}
        onChange={(e) => {
          const value = e.target.value as any;
          setPriority(value);
          handleChange(status, value);
        }}
        className="border px-3 py-1 rounded"
      >
        <option value="">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  );
};

export default TaskFilter;
