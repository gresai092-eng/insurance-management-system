package com.insurance.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.insurance.backend.entity.Client;
import com.insurance.backend.service.ClientService;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/clients")
public class ClientController {

    private final ClientService clientService;
 
  public ClientController(ClientService clientService){

        this.clientService = clientService;

    }
     // GET ALL CLIENTS
    @GetMapping
    public List<Client> getAllClients(){

        return clientService.getAllClients();

    }


    // GET CLIENT BY ID
    @GetMapping("/{id}")
    public Optional<Client> getClientById(@PathVariable Integer id){

        return clientService.getClientById(id);

    }


    // CREATE CLIENT
    @PostMapping
    public Client createClient(@RequestBody Client client){

        return clientService.saveClient(client);

    }


    // UPDATE CLIENT
    @PutMapping("/{id}")
    public Client updateClient(
            @PathVariable Integer id,
            @RequestBody Client client){

        return clientService.updateClient(id, client);

    }


    // DELETE CLIENT
   @DeleteMapping("/{id}")
public String deleteClient(@PathVariable Integer id){

    clientService.deleteClient(id);

    return "Client deleted successfully";

}

}
