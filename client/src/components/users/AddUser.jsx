import Axios from 'axios';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Card } from 'primereact/card';
import React, { useState } from 'react';


const AddUser = ({ setActiveComponent, fetchUsers }) => {
    const [addedUser, setaddedUser] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target;
        setaddedUser(prev => ({ ...prev, [name]: value }));
    }

    const add = async (e) => {
        e.preventDefault();
        await Axios.post(`http://localhost:7000/api/user/`, addedUser);
        await fetchUsers()
        setActiveComponent(false);
    }

    return (
        <div className="flex justify-content-center">
            <Card title="Add User" className="w-6">
                <form onSubmit={add} className="flex flex-column gap-3">
                    <div className="input-group" >
                        <label >Name:</label>
                        <InputText id="name" name="name" onChange={handleChange} className="w-full" />
                    </div>
                    <div className="input-group">
                        <label >UserName:</label>
                        <InputText id="username" name="username" rows={5} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="input-group">
                        <label >Email:</label>
                        <InputText id="email" name="email" rows={5} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="input-group">
                        <label>Address:</label>
                        <InputText id="address" name="address" rows={5} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="input-group">
                        <label >Phone:</label>
                        <InputText id="phone" name="phone" rows={5} onChange={handleChange} className="w-full small-input" />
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
export default AddUser


