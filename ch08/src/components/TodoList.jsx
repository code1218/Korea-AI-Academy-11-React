import { useState } from "react";
import "./todolist.css";
import { FaPen, FaTrash, FaCheck } from "react-icons/fa";
import { CgClose } from "react-icons/cg";

function TodoList({ todoObj, setTodoObj, setDisabled }) {
    const [modificationId, setModificationId] = useState(0); // 0 = ReadOnly, else = modify
    const [modifyForm, setModifyForm] = useState("");

    const handleModifyFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setModifyForm(e.target.value);
    }

    const handleCompleteOnChange = (e, todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isComplete: e.target.checked,
                    }
                }
                return todo;
            }),
        }));
    }

    const handleEditOnClick = (todoId) => {
        setModificationId(todoId);
        setModifyForm(todoObj.todos.find(todo => todo.id === todoId).content);
        setDisabled(true);
    }

    const handleDeleteOnClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.filter(todo => todo.id !== todoId),
        }));
    }

    const handleCancelOnClick = () => {
        setModifyForm("");
        setModificationId(0);
        setDisabled(false);
    }

    const handleModifySubmitOnClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        content: modifyForm,
                    }
                }
                return todo;
            }),
        }));

        handleCancelOnClick();
    }

    return <ul className="todo-list">
        {
            todoObj.todos.map(todo => (
                <li key={todo.id}>
                    {modificationId !== todo.id
                        ? <label>
                            <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)} />
                            <p>{todo.content}</p>
                            <div>
                                <button onClick={() => handleEditOnClick(todo.id)}><FaPen /></button>
                                <button onClick={() => handleDeleteOnClick(todo.id)}><FaTrash /></button>
                            </div>
                        </label>
                        : <label>
                            <input type="text" value={modifyForm} onChange={handleModifyFormOnChange} />
                            <div className="confirm-buttons">
                                <button onClick={() => handleModifySubmitOnClick(todo.id)}><FaCheck /></button>
                                <button onClick={handleCancelOnClick}><CgClose /></button>
                            </div>
                        </label>}
                </li>
            ))
        }
    </ul>
}

export default TodoList;