package com.insurance.backend.service;

import org.springframework.stereotype.Service;

import com.insurance.backend.repository.ClientRepository;
import com.insurance.backend.entity.Client;

import java.util.List;
import java.util.Optional;

@Service
public class ClientService {

    private final ClientRepository clientRepository;


    public ClientService(ClientRepository clientRepository) {

        this.clientRepository = clientRepository;

    }


    // CREATE CLIENT
    public Client saveClient(Client client) {

        return clientRepository.save(client);

    }


    // GET ALL CLIENTS
    public List<Client> getAllClients() {

        return clientRepository.findAll();

    }


    // GET CLIENT BY ID
    public Optional<Client> getClientById(Integer id) {

        return clientRepository.findById(id);

    }


    // UPDATE CLIENT
    public Client updateClient(Integer id, Client client) {

        Optional<Client> existingClient = clientRepository.findById(id);


        if (existingClient.isPresent()) {

            Client existing = existingClient.get();

            existing.setFirstName(client.getFirstName());
            existing.setLastName(client.getLastName());
            existing.setEmail(client.getEmail());
            existing.setPhone(client.getPhone());
            existing.setPersonalNumber(client.getPersonalNumber());
            existing.setAddress(client.getAddress());
            existing.setCity(client.getCity());


            return clientRepository.save(existing);

        } else {

            throw new RuntimeException("Client not found with id: " + id);

        }

    }


    // DELETE CLIENT
    public void deleteClient(Integer id) {


        Client client = clientRepository.findById(id)
                .orElseThrow(() -> 
                    new RuntimeException("Client not found with id: " + id)
                );


        clientRepository.delete(client);

    }

}
