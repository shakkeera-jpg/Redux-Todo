import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deletTodo, editTodo } from "./todSlice";


export default function Todo() {


    const [text, setText] = useState("")
    const [editid, setEditid] = useState(null)
    const todo = useSelector((state) => state.todos)
    const dispatch = useDispatch()

    const handleAddedit = () => {
        if (text.trim() === "") return;

        if (editid === null) {
            dispatch(addTodo(text));
        } else {
            dispatch(editTodo({ id: editid, newText: text }));
            setEditid(null);
        }

        setText("")
    }

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="enter a text"
            />

            <button onClick={handleAddedit}>{editid === null ? "add" : "edit"}</button>
            <ul>
                {todo.map((u) => (
                    <li key={u.id}>{u.text}
                        <button onClick={() => dispatch(deletTodo(u.id))}>delete</button>
                        <button onClick={() => {
                            setEditid(u.id)
                            setText(u.text)
                        }}>edit</button>
                    </li>

                ))}
            </ul>
        </div>
    )

}