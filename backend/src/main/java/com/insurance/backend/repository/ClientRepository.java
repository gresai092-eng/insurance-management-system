package com.insurance.backend.repository;// Tregon ku ndodhet kjo interface 
//interface sepse nuk ka nevoj me pas logjik te shkruar nga ne 

import org.springframework.data.jpa.repository.JpaRepository;
import com.insurance.backend.entity.Client;
//Java nuk e di çfarë është Client Sepse Client ndodhet në një paketë tjetër prandaj e importojm 
public interface ClientRepository extends JpaRepository<Client, Integer> {
    //Krijo një repository për klientët, ku identifikuesi i klientit është Integer."
    //pasi e kena ba kta spring boot na jep automatiksisht:save(),findAll(),findById()...

}