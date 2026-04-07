package com.e_commerce.Winger.service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import com.e_commerce.Winger.model.Product;
import com.e_commerce.Winger.repository.ProductRepository;

@Service
public class ProductService {

    @Autowired
    private ProductRepository repo;

    public List<Product> getAllProducts() {
        return repo.findAll();
    }

    public Product addProduct(Product p) {
        return repo.save(p);
    }

    public void deleteProduct(int id) {
        repo.deleteById(id);
    }

    public Product updateProduct(int id, Product p) {
        p.setId(id); 
        return repo.save(p);
    }
}