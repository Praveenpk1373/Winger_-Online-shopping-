package com.e_commerce.Winger.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private int stock;
    private String name;
    private String description;
    private double price;
    private String imageUrl;
}