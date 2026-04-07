package com.e_commerce.Winger.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.e_commerce.Winger.model.Order;
import com.e_commerce.Winger.model.OrderItem;
import com.e_commerce.Winger.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository repo;

    public Order placeOrder(Order order) {

        for (OrderItem item : order.getItems()) {
            item.setOrder(order);
        }

        return repo.save(order);
    }

    public List<Order> getOrders() {
        return repo.findAll();
    }

    public void completeOrder(int id) {
    Order order = repo.findById(id).orElseThrow();
    order.setStatus("COMPLETED");
    repo.save(order);
    }

    public void deleteOrder(int id) {
        repo.deleteById(id);
    }
}