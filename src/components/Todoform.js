import React, {useState} from 'react';

export const Todoform = ({addTodo}) => {
    const[value, setValue] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return;

        addTodo(value);
        setValue("");
       
    };
    return (
        <form className = "TodoForm" onSubmit = {handleSubmit}>
            <input type = "text" className = "todo-input" value = {value} 
            placeholder = "Add your task" onChange = {(e) => setValue(e.target.value)}/>
            <button type = "submit" className = "todo-button">Add new Task</button>
        </form>     
    )
}
