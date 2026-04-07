package com.e_commerce.Winger.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name="users")
@Data
public class Users {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String role = "USER";  
    private String name;
    private String email;
    private String password;
}
