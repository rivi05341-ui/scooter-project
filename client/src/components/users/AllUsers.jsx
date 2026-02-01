import Axios from 'axios';
import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import UpdateUserByID from './UpdateUserByID';
import AddUser from './AddUser';




const AllUsers = () => {

    const [users, Setusers] = useState([])
    const [user, Setuser] = useState([])

    const [activeComponent, setActiveComponent] = useState("");

    const DeleteUser = async (id) => {
        const { data } = await Axios.delete(`http://localhost:7000/api/user/${id}`)
        fetchUsers();
    }

    const fetchUsers = async () => {
        const { data } = await Axios.get("http://localhost:7000/api/user")
        Setusers(data)
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const header = (
        <div className="flex flex-wrap align-items-center justify-content-between gap-2">
            <span className="text-xl text-900 font-bold">Users</span>
            <Button icon="pi pi-refresh" rounded raised />
        </div>
    );
    const footer = `In total there are ${users ? users.length : 0} users.`;

    return (
        <div className="card">
            {activeComponent === "update" ? <UpdateUserByID setActiveComponent={setActiveComponent} fetchUsers={fetchUsers} user={user}></UpdateUserByID> :
                activeComponent === "add" ? <AddUser fetchUsers={fetchUsers} setActiveComponent={setActiveComponent} /> :
                    (<>
                        <Button icon="pi pi-plus" onClick={() => setActiveComponent("add")}> add user</Button>
                        <DataTable value={users} header={header} footer={footer} tableStyle={{ minWidth: '60rem' }}>
                            <Column field="name" header="Name"></Column>
                            <Column field="username" header="Username" ></Column>
                            <Column field="email" header="email" ></Column>
                            <Column field="address" header="Address"></Column>
                            <Column field="phone" header="Phone" ></Column>
                            <Column header="Edit & Delete" body={(rowData) => (
                                <div>
                                    <Button icon="pi pi-pencil" className="p-button-rounded"
                                        onClick={() => {
                                            setActiveComponent("update");
                                            Setuser(rowData)
                                        }} />
                                    <span>  </span>
                                    <Button onClick={() => DeleteUser(rowData._id)} icon="pi pi-trash" className="p-button-rounded" />
                                </div>
                            )}></Column>
                        </DataTable></>)}
        </div>
    )
}

export default AllUsers



