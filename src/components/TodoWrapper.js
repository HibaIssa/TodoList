import React, {useState} from 'react';
import { Todoform } from './Todoform';
import { v4 as uuidv4 } from 'uuid';
import { Todo } from './Todo';
import { EditTodoform } from './EditTodo';
uuidv4();
export const TodoWrapper = () => {
    const[todos, setTodos] = useState([]);
    const [filter, setFilter] = useState('all');
    const addTodo = (todo) => {
        setTodos([...todos, {id: uuidv4(), task: todo,completed: false, isEditing: false}]);
        
        console.log(todos);
    }
    const toggleComplete = (id )=> {
        setTodos(todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo));
    }
    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }
    const editTodo = (id) => {
        setTodos(todos.map(todo => todo.id === id ? {...todo, isEditing: !todo.isEditing} : todo));
    }
    const editTask = (task, id) => {
        setTodos(todos.map(todo => todo.id === id ? {...todo, task, isEditing: false} : todo));
    }
    const deleteAll = () => {
        setTodos([]);
    }
    const deleteCompleted = () => {
        setTodos(todos.filter(todo => !todo.completed));
    }
    const Todos = todos.filter(todo => {
        if (filter === 'done') return todo.completed;
        if (filter === 'todo') return !todo.completed;
        return true;
    });
    return (
        <div className = 'TodoWrapper'>
            <Todoform addTodo = {addTodo}/>
            <div className="filter-buttons">
                <button onClick={() => setFilter('all')}>All</button>
                <button onClick={() => setFilter('done')}>Done</button>
                <button onClick={() => setFilter('todo')}>Todo</button>
            </div>
            {Todos.map((todo) => (
                todo.isEditing ? (
                    <EditTodoform 
                    key={(todo.id)}
                    editTodo = {editTask}
                    task = {todo} />
                ) : (
                    <Todo task = {todo} key={todo.id}
                        toggleComplete = {toggleComplete}
                        deleteTodo = {deleteTodo}
                        editTodo = {editTodo} />
                )
            ))}
            <div className="btns">
                <button onClick={deleteCompleted} className="delete-button">Delete done tasks</button>
                <button onClick={deleteAll} className="delete-button">Delete all tasks</button>
            </div>
        </div>
    );
}
