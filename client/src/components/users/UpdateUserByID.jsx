import React, { useState } from 'react';
import Axios from 'axios';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Card } from 'primereact/card';


const UpdateUserByID = ({ fetchUsers, setActiveComponent, user }) => {

    const [updatedUser, setupdatedUser] = useState({
        name: user.name,
        username: user.username,
        email: user.email,
        address: user.address,
        phone: user.phone
    })
    const handleChange = (e) => {
        const { name, value } = e.target;
        setupdatedUser(prev => ({ ...prev, [name]: value }));
    }
    const update = async (e) => {
        e.preventDefault();
        await Axios.put(`http://localhost:7000/api/user/${user._id}`, updatedUser);
        await fetchUsers()
        setActiveComponent(false);
    }

    return (
        <div className="flex justify-content-center">
            <Card title={user.name} className="w-6">
                <form onSubmit={update} className="flex flex-column gap-3">
                    <div  className="input-group" >
                        <label >Name:</label>
                        <InputText id="name" name="name" value={updatedUser.name} onChange={handleChange} className="w-full" />
                    </div>
                    <div className="input-group">
                        <label >UserName:</label>
                        <InputText id="username" name="username" rows={5} value={updatedUser.username} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="input-group">
                        <label >Email:</label>
                        <InputText id="email" name="email" rows={5} value={updatedUser.email} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="input-group">
                        <label>Address:</label>
                        <InputText id="address" name="address" rows={5} value={updatedUser.address} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="input-group">
                        <label >Phone:</label>
                        <InputText id="address" name="address" rows={5} value={updatedUser.phone} onChange={handleChange} className="w-full small-input" />
                    </div>
                    <div className="flex gap-2 mt-3">
                        <Button label="Save" icon="pi pi-check" type="submit" className="p-button-success" />
                        <Button label="Cancel" icon="pi pi-times" className="p-button-secondary" onClick={() => setActiveComponent(false)} type="button" />
                    </div>
                </form>
            </Card>
        </div>
    )
}

export default UpdateUserByID