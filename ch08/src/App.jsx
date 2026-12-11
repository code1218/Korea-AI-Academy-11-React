import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import TodoHeader from "./components/TodoHeader";
import TodoList from "./components/TodoList";

function App() {
    // const [lastId, setLastId] = useState(1);
    // const [todos, setTodos] = useState([]);
    const [todoObj, setTodoObj] = useState({
        lastId: 0,
        todos: [],
    });
    const [disabled, setDisabled] = useState(false);

    console.log(todoObj);

    return <Layout>
        <TodoHeader setTodoObj={setTodoObj} disabled={disabled} />
        <TodoList todoObj={todoObj} setTodoObj={setTodoObj} setDisabled={setDisabled} />
    </Layout>
}

export default App;