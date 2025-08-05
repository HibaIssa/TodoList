import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faTrashAlt, faEdit } from '@fortawesome/free-solid-svg-icons';
library.add(faTrashAlt, faEdit);


export const Todo = ({task, toggleComplete, deleteTodo, editTodo}) => {
    return (
        <div className='Todo'>
            <p onClick = {() => toggleComplete(task.id)}
             className={`${task.completed ? "completed" : "" }`}>{" "} {task.task} {" "}</p>
        <div>
            <FontAwesomeIcon icon = {['fas', 'trash-alt']} className = 'delete-icon' onClick =  { () => deleteTodo(task.id) } />
            <FontAwesomeIcon icon = {['fas', 'edit']} className = 'edit-icon' onClick = {() => editTodo(task.id)} /> </div>
        </div>
    )
}