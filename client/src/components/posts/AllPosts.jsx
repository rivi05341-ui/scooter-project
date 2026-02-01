import Axios from "axios"
import React, { useState, useEffect } from 'react';
import UpdatePostByID from "./UpdatePostByID";
import AddPost from "./AddPost";
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { classNames } from 'primereact/utils';
import { Dialog } from 'primereact/dialog';
const AllsPost = () => {

    const [activeComponent, setActiveComponent] = useState("");
    const [selectedPost, setSelectedPost] = useState(null);
    const [Post, setPost] = useState(null);
    const DeletePost = async (id) => {
        const { data } = await Axios.delete(`http://localhost:7000/api/post/${id}`)
        fetchPosts();
    }

    const [posts, Setposts] = useState([])
    const fetchPosts = async () => {
        const { data } = await Axios.get("http://localhost:7000/api/post")
        Setposts(data)
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    // אפקט להקפאת הגלילה
    useEffect(() => {
        if (selectedPost) {
            document.body.style.overflow = 'hidden'; // מונע גלילה
        } else {
            document.body.style.overflow = 'auto'; // מחזיר את הגלילה
        }
        return () => document.body.style.overflow = 'auto'; // לחזרה למצב רגיל אחרי סיום
    }, [selectedPost]);

    const itemTemplate = (post, index) => {
        return (
            <div className="col-12" key={post._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{post.title}</div>
                            <div className="card flex justify-content-center">
                                <Button label="show content" icon="pi pi-angle-right" onClick={() => setSelectedPost(post)} />
                                <Dialog header={selectedPost?.title} visible={!!selectedPost} modal={false} style={{ width: '50vw' }} onHide={() => setSelectedPost(null)}>
                                    <p className="mb-5">
                                        {selectedPost?.body}
                                    </p>
                                </Dialog>
                            </div>
                        </div>
                        {/* <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <Button  icon="pi pi-pencil" className="p-button-rounded"
                                onClick={() => {
                                    setActiveComponent("update")
                                    setPost(post)
                                }}></Button>
                            <Button  icon="pi pi-trash" className="p-button-rounded p-button-danger"  onClick={() => DeletePost(post._id)}></Button>
                        </div> */}
                        <div className="flex justify-content-end gap-2">
                            <Button icon="pi pi-trash" className="p-button-rounded p-button-danger" onClick={() => DeletePost(post._id)} />
                            <Button label="Edit" icon="pi pi-pencil" className="p-button-rounded"
                                onClick={() => {
                                    setActiveComponent("update");
                                    setPost(post)
                                }} />
                        </div>
                    </div>
                </div>
            </div>
        );
    };
    const listTemplate = (items) => {
        if (!items || items.length === 0) return null;

        let list = items.map((posts, index) => {
            return itemTemplate(posts, index);
        });

        return <div className="grid grid-nogutter">{list}</div>;
    };

    return (
        <div className="card">
            {activeComponent === "update" ? <UpdatePostByID setActiveComponent={setActiveComponent} post={Post} fetchPosts={fetchPosts}></UpdatePostByID> :
                activeComponent === "add" ? <AddPost fetchPosts={fetchPosts} setActiveComponent={setActiveComponent} /> : (<>
                    {/* <div className="flex gap-3">
                        <IconField iconPosition="left">
                            <InputIcon className="pi pi-search"> </InputIcon>
                            <InputText placeholder="Search post by title" />
                        </IconField>
                    </div> */}
                    <Button icon="pi pi-plus" onClick={() => setActiveComponent("add")}> add post</Button>
                    <DataView value={posts} listTemplate={listTemplate} />

                </>)}
        </div>
    )
}
export default AllsPost