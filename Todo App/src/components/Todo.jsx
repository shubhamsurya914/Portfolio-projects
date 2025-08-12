import React, { useEffect, useRef, useState } from "react";
import image from "../assets/images/icon.png";
import TodoItems from "../components/TodoItems.jsx";

const Todo = () => {
  const [todoList, setTodoList] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );
  const inputRef = useRef();
  const addTask = (e) => {
    e.preventDefault();
    const inputText = inputRef.current.value.trim();

    if (inputText === "") {
      return null;
    } else {
      const newTodo = {
        id: Date.now(),
        text: inputText,
        isComplete: false,
      };
      setTodoList((prev) => [...prev, newTodo]);
      inputRef.current.value = "";
    }
  };

  const deleteTodo = (id) => {
    setTodoList((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== id);
    });
  };

  const toggle = (id) => {
    setTodoList((prevTodos) => {
      return prevTodos.map((todo) => {
        if (todo.id === id) {
          return { ...todo, isComplete: !todo.isComplete };
        }
        return todo;
      });
    });
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  return (
    <div className="container">
      <div className="box">
        <h1>
          To-Do list <img src={image} />
        </h1>
        <form>
          <input ref={inputRef} type="text" placeholder="Add your task" />
          <button onClick={addTask}>Add</button>
        </form>
        <div>
          {todoList.map((item, index) => {
            return (
              <TodoItems
                key={index}
                text={item.text}
                id={item.id}
                isComplete={item.isComplete}
                deleteTodo={deleteTodo}
                toggle={toggle}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Todo;
