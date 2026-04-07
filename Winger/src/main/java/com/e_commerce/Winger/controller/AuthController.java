package com.e_commerce.Winger.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.e_commerce.Winger.config.JwtUtil;
import com.e_commerce.Winger.model.Users;
import com.e_commerce.Winger.service.UserService;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin("*")
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService service;

    @PostMapping("/register")
    public Users register(@RequestBody Users user) {
        return service.register(user);
    }

    // @PostMapping("/login")
    // public ResponseEntity<?> login(@RequestBody Users user) {
    //     String token = service.login(user);

    //     if (token == null) {
    //         return ResponseEntity.status(401).body("Invalid login");
    //     }

    //     return ResponseEntity.ok(token);
    // }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Users user) {

        Users existing = service.findByEmail(user.getEmail());

        if (existing == null || !existing.getPassword().equals(user.getPassword())) {
            return ResponseEntity.status(401).body("Invalid login");
        }

        String token = JwtUtil.generateToken(existing.getEmail());

        Map<String, Object> response = new HashMap<>();
        response.put("token", token);
        response.put("role", existing.getRole());  // ✅ send role

        return ResponseEntity.ok(response);
    }
}
