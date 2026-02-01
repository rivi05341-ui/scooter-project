import React, { useState } from 'react';
import Axios from 'axios';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Card } from 'primereact/card';

const UpdatePostByID = ({ post, setActiveComponent,fetchPosts }) => {
    
    const [updatedPost, setUpdatedPost] = useState({ title: post.title, body: post.body })
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUpdatedPost(prev => ({ ...prev, [name]: value }));
    }

    const update = async (e) => {
        e.preventDefault();
        await Axios.put(`http://localhost:7000/api/post/${post._id}`, updatedPost);
        // alert("Post updated successfully!");
        await fetchPosts()
        setActiveComponent(false);
    }

    return (
        <div className="flex justify-content-center">
            <Card title="Edit Post" className="w-6">
                <form onSubmit={update} className="flex flex-column gap-3">
                    <div>
                        <label htmlFor="title">Title:</label>
                        <InputText id="title" name="title" value={updatedPost.title} onChange={handleChange} className="w-full" />
                    </div>
                    <div>
                        <label htmlFor="body">Content:</label>
                        <InputTextarea id="body" name="body" rows={5} value={updatedPost.body} onChange={handleChange} className="w-full" />
                    </div>

                    <div className="flex gap-2 mt-3">
                        <Button label="Save" icon="pi pi-check" type="submit" className="p-button-success" />
                        <Button label="Cancel" icon="pi pi-times" className="p-button-secondary" onClick={() => setActiveComponent(false)} type="button" />
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default UpdatePostByID;