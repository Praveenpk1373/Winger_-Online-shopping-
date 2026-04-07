package com.e_commerce.Winger.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.e_commerce.Winger.model.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {
}
