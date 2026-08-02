import { Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";

import Clients from "./pages/Clients";
import AddClient from "./pages/AddClient";
import EditClient from "./pages/EditClient";


function App() {

    return (

        <Routes>

            <Route path="/" element={<Layout />}>

                <Route index element={<Clients />} />

                <Route 
                    path="clients" 
                    element={<Clients />} 
                />

                <Route 
                    path="add-client" 
                    element={<AddClient />} 
                />

                <Route 
                    path="edit-client/:id" 
                    element={<EditClient />} 
                />

            </Route>

        </Routes>

    );

}

export default App;