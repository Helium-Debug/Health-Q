package com.example.healthq.repositories;

import com.example.healthq.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByConsumerId(Long consumerId);
    List<Order> findByVendorId(Long vendorId);
    List<Order> findByRequestId(Long requestId);
}
