package com.e_commerce.Winger.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.e_commerce.Winger.model.Order;

public interface OrderRepository extends JpaRepository<Order, Integer> {
}
