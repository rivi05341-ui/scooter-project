import Axios from 'axios';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Card } from 'primereact/card';
import { MultiSelect } from 'primereact/multiselect';
import React, { useState } from 'react';


const AddTodo = ({ setActiveComponent, fetchTodos }) => {

    const [addedTodo, setaddedTodo] = useState({ title: "", tags: [] });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setaddedTodo(prev => ({ ...prev, [name]: value }));
    };


    const tagOptions = [
        { label: '🏡', value: '🏡' },
        { label: '🧹', value: '🧹' },
        { label: '🛠️', value: '🛠️' },
        { label: '🛁', value: '🛁' },
        { label: '💼', value: '💼' },
        { label: '📅', value: '📅' },
        { label: '📖', value: '📖' },
        { label: '🖥️', value: '🖥️' },
        { label: '🏃‍♀️', value: '🏃‍♀️' },
        { label: '🥗', value: '🥗' },
        { label: '💊', value: '💊' },
        { label: '😴', value: '😴' },
        { label: '🎨', value: '🎨' },
        { label: '🎵', value: '🎵' },
        { label: '📺', value: '📺' },
        { label: '🎮', value: '🎮' },
        { label: '🛒', value: '🛒' },
        { label: '✈️', value: '✈️' },
        { label: '🔧', value: '🔧' },
        { label: '💡', value: '💡' },
        { label: '🤝', value: '🤝' }
    ];

    const handleTagsChange = (e) => {
        setaddedTodo(prev => ({ ...prev, tags: e.value }));
    };


    const add = async (e) => {
        e.preventDefault()
        await Axios.post(`http://localhost:7000/api/todo/`, addedTodo)
        await fetchTodos()
        setActiveComponent(false)
    }

    return (
        <div className="flex justify-content-center">
            <Card title="Add Todo" className="w-6">
                <form onSubmit={add} className="flex flex-column gap-3">
                    <div>
                        <label>Title:</label>
                        <InputText
                            name="title"
                            value={addedTodo.title}
                            onChange={handleChange}
                            className="w-full"
                        />
                    </div>
                    <div>
                        <label>Choose tags for the task:</label>
                        <MultiSelect
                            value={addedTodo.tags}
                            options={tagOptions}
                            onChange={handleTagsChange}
                            placeholder="Select Tags"
                            className="w-full"
                        />
                    </div>

                    <div className="flex gap-2 mt-3">
                        <Button label="Save" icon="pi pi-check" type="submit" className="p-button-success" />
                        <Button label="Cancel" icon="pi pi-times" className="p-button-secondary" onClick={() => setActiveComponent(false)} type="button" />
                    </div>
                </form>
            </Card>
        </div>
    );
}
export default AddTodo

