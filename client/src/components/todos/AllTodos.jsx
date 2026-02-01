import Axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { classNames } from 'primereact/utils';
import { Checkbox } from "primereact/checkbox";
import UpdateTodoByID from './UpdateTodoByID.jsx';
import AddTodo from './AddTodo.jsx'


const AllTodos = () => {
    const [layout, setLayout] = useState('list')
    const [todos, setTodos] = useState([]);
    const [activeComponent, setActiveComponent] = useState("")
    const [todoU, settodoU] = useState("")

    const fetchTodos = async () => {
        const { data } = await Axios.get("http://localhost:7000/api/todo")
        setTodos(data);
    };

    useEffect(() => {
        fetchTodos()
    }, []);

    const setCompleted = (id, checked) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo._id === id ? { ...todo, completed: checked } : todo
            )
        )
        Axios.put(`http://localhost:7000/api/todo/updateComplete/${id}`, { completed: checked })
            .catch(err => console.error("Failed to update todo:", err))
    };



    const DeleteTodo = async (id) => {
        const { data } = await Axios.delete(`http://localhost:7000/api/todo/${id}`)
        fetchTodos()
    }


    const listItem = (todo, index) => {
        return (
            <div className="col-12" key={todo._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{todo.title}</div>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <label>Tags: </label>
                                    <span className=" text-2xl font-semibold">{todo.tags}</span>
                                </span>
                            </div>
                        </div>
                        <div className="flex justify-content-end gap-2">
                            <Button icon="pi pi-trash" className="p-button-rounded p-button-danger" onClick={() => DeleteTodo(todo._id)} />
                            <Button label="Edit" icon="pi pi-pencil" className="p-button-rounded"
                                onClick={() => {
                                    setActiveComponent("update");
                                    settodoU(todo);
                                }} />
                            <div className="flex align-items-center gap-2">
                                <Checkbox
                                    inputId={`checkbox-${todo._id}`}
                                    checked={todo.completed}
                                    onChange={(e) => setCompleted(todo._id, e.checked)}
                                />
                                <label>Completed</label>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        )
    }

    const gridItem = (todo) => {
        return (
            <div className="col-12 sm:col-6 lg:col-4 p-3" key={todo._id}>
                <div className="p-5 border-1 surface-border surface-card border-round-2xl flex flex-column justify-between shadow-3" style={{ minHeight: "250px" }}>

                    <div className="text-2xl font-bold text-center">{todo.title}</div>
                    <div className="flex align-items-center gap-3">
                        <span className="flex align-items-center gap-2">
                            <label>Tags: </label>
                            <span className=" text-2xl font-semibold">{todo.tags}</span>
                        </span>
                    </div>

                    <div className="flex justify-content-between align-items-center mt-auto pt-3 border-top-1 surface-border">
                        <div className="flex align-items-center gap-2">
                            <Checkbox
                                inputId={`checkbox-${todo._id}`}
                                checked={todo.completed}
                                onChange={(e) => setCompleted(todo._id, e.checked)}
                            />
                            <label>Completed</label>
                        </div>
                        <div className="flex gap-2">
                            <Button icon="pi pi-trash" className="p-button-rounded p-button-danger" onClick={() => {
                                DeleteTodo(todo._id)
                                fetchTodos()
                            }} />
                            <Button label="Edit" icon="pi pi-pencil" className="p-button-rounded"
                                onClick={() => {
                                    setActiveComponent("update");
                                    settodoU(todo);
                                }} />
                        </div>
                    </div>

                </div>
            </div>
        );
    };


    const itemTemplate = (todo, layout, index) => {
        if (!todo) return null;
        return layout === 'list' ? listItem(todo, index) : gridItem(todo)
    };

    const header = () => {
        return (
            <div className="flex justify-content-end">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
            </div>
        );
    };

    return (

        <div className="card">
            {activeComponent === "update" ? <UpdateTodoByID setActiveComponent={setActiveComponent} todoU={todoU} fetchTodos={fetchTodos}></UpdateTodoByID> :
                activeComponent === "add" ? <AddTodo fetchTodos={fetchTodos} setActiveComponent={setActiveComponent} /> : (<>
                    <Button icon="pi pi-plus" onClick={() => setActiveComponent("add")}> add todo</Button>
                    <DataView value={todos} itemTemplate={itemTemplate} layout={layout} header={header()} />
                </>)}
        </div>
    );
};

export default AllTodos;