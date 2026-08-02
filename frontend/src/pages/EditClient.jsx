import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getClientById, updateClient } from "../services/clientService";


function EditClient() {

    const { id } = useParams();
    const navigate = useNavigate();


    const [client, setClient] = useState(null);



    useEffect(() => {

        console.log("Client ID:", id);


        getClientById(id)
            .then(response => {

                console.log("Client data:", response.data);

                setClient(response.data);

            })
            .catch(error => {

                console.log("Get client error:", error);

            });


    }, [id]);




    const handleChange = (e) => {

        setClient({

            ...client,

            [e.target.name]: e.target.value

        });

    };




    const handleSubmit = (e) => {

        e.preventDefault();


        updateClient(id, client)

        .then(() => {

            alert("Client updated successfully");

            navigate("/clients");

        })

        .catch(error => {

            console.log("Update error:", error);

        });


    };




    if(!client){

        return <h2>Loading client...</h2>;

    }



    return (

        <div className="container mt-4">


            <h1>Edit Client</h1>



            <form onSubmit={handleSubmit}>


                <div className="mb-3">

                    <label>First Name</label>

                    <input
                        className="form-control"
                        name="firstName"
                        value={client.firstName || ""}
                        onChange={handleChange}
                    />

                </div>




                <div className="mb-3">

                    <label>Last Name</label>

                    <input
                        className="form-control"
                        name="lastName"
                        value={client.lastName || ""}
                        onChange={handleChange}
                    />

                </div>





                <div className="mb-3">

                    <label>Email</label>

                    <input
                        className="form-control"
                        name="email"
                        value={client.email || ""}
                        onChange={handleChange}
                    />

                </div>





                <div className="mb-3">

                    <label>Phone</label>

                    <input
                        className="form-control"
                        name="phone"
                        value={client.phone || ""}
                        onChange={handleChange}
                    />

                </div>





                <div className="mb-3">

                    <label>Personal Number</label>

                    <input
                        className="form-control"
                        name="personalNumber"
                        value={client.personalNumber || ""}
                        onChange={handleChange}
                    />

                </div>





                <div className="mb-3">

                    <label>Address</label>

                    <input
                        className="form-control"
                        name="address"
                        value={client.address || ""}
                        onChange={handleChange}
                    />

                </div>





                <div className="mb-3">

                    <label>City</label>

                    <input
                        className="form-control"
                        name="city"
                        value={client.city || ""}
                        onChange={handleChange}
                    />

                </div>



                <button 
                    className="btn btn-primary"
                    type="submit"
                >
                    Update Client
                </button>



            </form>


        </div>


    );

}


export default EditClient;