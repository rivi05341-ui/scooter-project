import Axios from 'axios';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Card } from 'primereact/card';
import React, { useState } from 'react';


const AddPost = ({setActiveComponent,fetchPosts}) => {
    const [addedPost, setaddedPost] = useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setaddedPost(prev => ({ ...prev, [name]: value }));
    }

    const add = async (e) => {
        e.preventDefault();
        
        await Axios.post(`http://localhost:7000/api/post/`, addedPost);
        await fetchPosts()
        setActiveComponent(false);
    }


    return (
        <div className="flex justify-content-center">
            <Card title="Add Post" className="w-6">
                <form onSubmit={add} className="flex flex-column gap-3">
                    <div>
                        <label htmlFor="title">Title:</label>
                        <InputText id="title" name="title"  onChange={handleChange} className="w-full" />
                    </div>
                    <div>
                        <label htmlFor="body">Content:</label>
                        <InputTextarea id="body" name="body" rows={5} onChange={handleChange} className="w-full" />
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
export default AddPost


