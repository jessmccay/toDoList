import { useState } from 'react';

export default function App() {
    const [tasks, setTasks] = useState([]);

    function handleKeyDown(e) {
        if (e.key === 'Enter' && e.target.value.trim() !== '') {
            setTasks([...tasks, e.target.value.trim()]);
            e.target.value = '';
        }
    }

    return (
        <div>
            <input
                placeholder="Add new task"
                onKeyDown={handleKeyDown}
                aria-label="Add new task input"
            />
            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>{task}</li>
                ))}
            </ul>
        </div>
    );
}
