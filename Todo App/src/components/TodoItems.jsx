import React from "react";
import "./TodoItems.css";
import delete_1 from "../assets/images/delete.png";
import tick from "../assets/images/checked.png";
import unTick from "../assets/images/unchecked.png";

const TodoItems = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className="list-container">
      <div
        onClick={() => {
          toggle(id);
        }}
        className="list"
      >
        <img src={isComplete ? tick : unTick} />
        <p className={isComplete ? "p_2" : "p_1"}>{text}</p>
      </div>
      <img
        onClick={() => {
          deleteTodo(id);
        }}
        src={delete_1}
        className="del"
      />
    </div>
  );
};

export default TodoItems;
