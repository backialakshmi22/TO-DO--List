import { useState, useRef, useEffect } from 'react';
import './css/Todo.css';
import TodoItems from './Todoitems';



let count = 0;

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  const add = () => {
  const value = inputRef.current.value.trim();
  if (!value) return;

  setTodos([...todos, { no: count++, text: value, display: false }]);
  inputRef.current.value = "";
};

  useEffect(() => {
  const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
  setTodos(savedTodos);
}, []);


  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className='todo'>
      <div className='todo-header'>To-Do List</div>
      <div className='todo-add'>
        <input
          ref={inputRef}
          type="text"
          placeholder="Add Your Task"
          className='todo-input'
        />
        <div onClick={add} className='todo-add-btn'>
          ADD
        </div>
      </div>

      <div className='todo-list'>
        {todos.map((item, index) => {
          return <TodoItems
            key={index}
            setTodos={setTodos}
            no={item.no}
            display={item.display}
            text={item.text}
          />
})}
      </div>
    </div>
  );
};

export default Todo;