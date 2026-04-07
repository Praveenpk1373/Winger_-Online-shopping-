package com.e_commerce.Winger.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.e_commerce.Winger.config.JwtUtil;
import com.e_commerce.Winger.model.Users;
import com.e_commerce.Winger.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    public Users register(Users user) {
        return repo.save(user);
    }

    public String login(Users user) {

    System.out.println("LOGIN REQUEST");

    Users existing = repo.findByEmail(user.getEmail());

    System.out.println("USER FROM DB: " + existing);

    if (existing == null) {
        System.out.println("USER NOT FOUND");
        return null;
    }

    if (existing.getPassword().equals(user.getPassword())) {
        System.out.println("PASSWORD MATCH");
        return JwtUtil.generateToken(user.getEmail());
    }

    System.out.println("WRONG PASSWORD");
    return null;
}
    public Users findByEmail(String email) {
        return repo.findByEmail(email);
    }
}
