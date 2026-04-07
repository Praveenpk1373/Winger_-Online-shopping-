package com.e_commerce.Winger.repository;
import org.springframework.data.jpa.repository.JpaRepository;
import com.e_commerce.Winger.model.Users;

public interface UserRepository extends JpaRepository<Users, Integer> {
    Users findByEmail(String email);
}
