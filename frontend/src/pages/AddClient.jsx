import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClient } from "../services/clientService";
import "./ClientForm.css";


function AddClient() {


    const navigate = useNavigate();


    const [client, setClient] = useState({

        firstName:"",
        lastName:"",
        email:"",
        phone:"",
        personalNumber:"",
        address:"",
        city:""

    });



    const handleChange = (e)=>{

        setClient({

            ...client,
            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = (e)=>{

        e.preventDefault();


        createClient(client)

        .then(()=>{

            navigate("/clients");

        })

        .catch(error=>{

            console.log("Error creating client:", error);

        });


    };




    return (

        <div className="form-container">


            <div className="form-card">


                <h1>
                    Add New Client
                </h1>


                <p className="form-subtitle">
                    Create a new insurance system client
                </p>



                <form onSubmit={handleSubmit}>


                    <div className="form-grid">


                        <div>
                            <label>
                                First Name
                            </label>

                            <input
                                name="firstName"
                                value={client.firstName}
                                onChange={handleChange}
                                required
                            />

                        </div>




                        <div>

                            <label>
                                Last Name
                            </label>

                            <input
                                name="lastName"
                                value={client.lastName}
                                onChange={handleChange}
                                required
                            />

                        </div>




                        <div>

                            <label>
                                Email
                            </label>

                            <input
                                name="email"
                                type="email"
                                value={client.email}
                                onChange={handleChange}
                                required
                            />

                        </div>




                        <div>

                            <label>
                                Phone
                            </label>

                            <input
                                name="phone"
                                value={client.phone}
                                onChange={handleChange}
                            />

                        </div>




                        <div>

                            <label>
                                Personal Number
                            </label>

                            <input
                                name="personalNumber"
                                value={client.personalNumber}
                                onChange={handleChange}
                            />

                        </div>




                        <div>

                            <label>
                                City
                            </label>

                            <input
                                name="city"
                                value={client.city}
                                onChange={handleChange}
                            />

                        </div>


                    </div>




                    <div>

                        <label>
                            Address
                        </label>


                        <input
                            className="full-input"
                            name="address"
                            value={client.address}
                            onChange={handleChange}
                        />


                    </div>





                    <div className="form-buttons">


                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={()=>navigate("/clients")}
                        >

                            Cancel

                        </button>




                        <button
                            type="submit"
                            className="save-btn"
                        >

                            Save Client

                        </button>



                    </div>



                </form>



            </div>


        </div>


    );


}


export default AddClient;