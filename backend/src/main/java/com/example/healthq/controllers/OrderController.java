package com.example.healthq.controllers;

import com.example.healthq.dtos.OrderRequest;
import com.example.healthq.models.Order;
import com.example.healthq.services.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    /** Consumer places an order with a chosen vendor */
    @PostMapping
    public ResponseEntity<Order> placeOrder(@RequestBody OrderRequest req) {
        Order order = orderService.placeOrder(req.getRequestId(), req.getVendorId(), req.getConsumerId());
        return ResponseEntity.ok(order);
    }

    /** Vendor fetches their incoming orders */
    @GetMapping("/vendor/{vendorId}")
    public ResponseEntity<List<Order>> getVendorOrders(@PathVariable Long vendorId) {
        return ResponseEntity.ok(orderService.findByVendorId(vendorId));
    }

    /** Consumer fetches their placed orders */
    @GetMapping("/consumer/{consumerId}")
    public ResponseEntity<List<Order>> getConsumerOrders(@PathVariable Long consumerId) {
        return ResponseEntity.ok(orderService.findByConsumerId(consumerId));
    }

    /** Vendor confirms or rejects an order */
    @PatchMapping("/{orderId}/status")
    public ResponseEntity<Order> updateStatus(@PathVariable Long orderId, @RequestParam String status) {
        return ResponseEntity.ok(orderService.updateStatus(orderId, status));
    }
}
