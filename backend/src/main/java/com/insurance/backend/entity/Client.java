package com.insurance.backend.entity;//sepse klasa jone ndodhet ketu

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;//per me tregu qe not null
//Sepse @Entity dhe @Table... nuk janë pjesë e Java normale, por vijnë nga Jakarta Persistence (JPA) që përdor Spring Boot për lidhjen me databazën.

@Entity 
@Table(name="clients")
public class Client{
    
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Integer id;
    
    //nullable=false nuk do të thotë që duhet të shkruajmë:private String firstName = "";
    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(nullable = false, unique = true)
    private String email;

    private String phone;

    @Column(nullable = false , unique = true)
    private String personalNumber;

    private String address;

    private String city;

    public Client() {

}

    public Client(String firstName, String lastName, String email, 
              String phone, String personalNumber, String address, String city) {

                    this.firstName = firstName;
                    this.lastName = lastName;
                    this.email = email;
                    this.phone = phone;
                    this.personalNumber = personalNumber;
                    this.address = address;
                    this.city = city;
              }
                     
                     public Integer getId(){
                     return id;
                    }
                    
                    public String getFirstName(){
                        return firstName;
                    }

                    public void setFirstName(String firstName){
                        this.firstName = firstName;
                    }

                    public String getLastName(){
                        return lastName;
                    }

                    public void setLastName(String lastName){
                        this.lastName = lastName;
                    }

                    public String getEmail(){
                        return email;
                    }

                    public void setEmail(String email){
                        this.email = email;
                    }

                    public String getPhone(){
                        return phone;
                    }

                    public void setPhone(String phone){
                        this.phone = phone;
                    }

                    public String getPersonalNumber(){
                        return personalNumber;
                    }

                    public void setPersonalNumber(String personalNumber){
                        this.personalNumber = personalNumber;
                    }

                    public String getAddress(){
                        return address;
                    }

                    public void setAddress(String address){
                        this.address = address;
                    }
                    
                    public String getCity(){
                        return city;
                    }
                    public void setCity(String city){
                        this.city = city;
                    }


}