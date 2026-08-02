import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllClients, deleteClient } from "../services/clientService";
import "./ClientTable.css";


function ClientTable() {

    const [clients, setClients] = useState([]);

    const navigate = useNavigate();


    const loadClients = () => {

        getAllClients()
            .then(response => {
                setClients(response.data);
            })
            .catch(error => {
                console.log(error);
            });

    };


    useEffect(() => {

        loadClients();

    }, []);



    const handleDelete = (id) => {

        if(window.confirm("Are you sure you want to delete this client?")){

            deleteClient(id)
            .then(() => {

                loadClients();

            });

        }

    };



    return (

        <div className="client-container">


            <div className="client-header">

                <div>
                    <h1>Clients</h1>
                    <p>Manage insurance system clients</p>
                </div>


                <button 
                    className="add-btn"
                    onClick={() => navigate("/add-client")}
                >
                    + Add Client
                </button>


            </div>



            <div className="table-card">


            <table>


                <thead>

                    <tr>

                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>

                    </tr>

                </thead>



                <tbody>


                {
                    clients.map(client => (

                        <tr key={client.id}>


                            <td>{client.id}</td>

                            <td>{client.firstName}</td>

                            <td>{client.lastName}</td>

                            <td>{client.email}</td>

                            <td>{client.phone}</td>


                            <td>


                                <button

                                    className="edit-btn"

                                    onClick={() =>
                                        navigate(`/edit-client/${client.id}`)
                                    }

                                >
                                    Edit
                                </button>



                                <button

                                    className="delete-btn"

                                    onClick={() =>
                                        handleDelete(client.id)
                                    }

                                >

                                    Delete

                                </button>


                            </td>


                        </tr>


                    ))
                }


                </tbody>


            </table>


            </div>


        </div>

    );


}


export default ClientTable;