import { useState } from "react";
import { InputText } from "primereact/inputtext";
import { InputTextarea } from "primereact/inputtextarea";
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import Axios from 'axios'
import { MultiSelect } from 'primereact/multiselect';

const UpdateTodoByID = ({ setActiveComponent, todoU,fetchTodo}) => {

    const [updatedTodo, setupdatedTodo] = useState({ title: todoU.title, tags: todoU.tags });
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

    const update = async () => {
        const { data } = await Axios.put(`http://localhost:7000/api/todo/${todoU._id}`, updatedTodo);
        setActiveComponent("");
        await fetchTodo()
    }


    const handleChange = (e) => {
        const { name, value } = e.target;
        setupdatedTodo(prev => ({ ...prev, [name]: value }));
    };

    const handleTagsChange = (e) => {
        setupdatedTodo(prev => ({ ...prev, tags: e.value }));
    };

    return (
        <div className="flex justify-content-center">
            <Card title={todoU.title} className="w-6">
                <form onSubmit={update} className="flex flex-column gap-3">
                    <div>
                        <label>Title:</label>
                        <InputText
                            value={updatedTodo.title}
                            name="title"
                            onChange={handleChange}
                            className="w-full"
                        />
                    </div>
                    <div>
                        <label>Choose tags for the task:</label>
                        <MultiSelect
                            value={updatedTodo.tags}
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

export default UpdateTodoByID;