import { useState } from "react";
import "./todoheader.css";

function TodoHeader({ setTodoObj, disabled }) {
    const [todoForm, setTodoForm] = useState("");

    const handleTodoFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setTodoForm(e.target.value);
    }

    const handleSubmitOnClick = () => {
        // const newId = todoObj.lastId + 1;

        // const newTodo = {
        //     id: newId,
        //     content: todoForm,
        //     isComplete: false,
        // }

        // const newTodos = [...todoObj.todos, newTodo];

        // setTodoObj({
        //     lastId: newId,
        //     todos: newTodos,
        // });

        // setTodoObj({
        //     lastId: todoObj.lastId + 1,
        //     todos: [...todoObj.todos, {
        //         id: todoObj.lastId + 1,
        //         content: todoForm,
        //         isComplete: false,
        //     }],
        // });

        setTodoObj((prev) => ({
            lastId: prev.lastId + 1,
            todos: [...prev.todos, {
                id: prev.lastId + 1,
                content: todoForm,
                isComplete: false,
            }],
        }));

        setTodoForm("");
    }

    const handleTodoFormOnEnterKeyDown = (e) => {
        console.log(e);
        if (e.key === "Enter") {
            handleSubmitOnClick();
        }
    }

    return <div className="todo-header">
        <input type="text" disabled={disabled} placeholder="내용을 입력하세요.(최대 25자)" value={todoForm} onChange={handleTodoFormOnChange} onKeyDown={handleTodoFormOnEnterKeyDown} />
        <button disabled={disabled} onClick={handleSubmitOnClick}>추가</button>
    </div>
}

export default TodoHeader;