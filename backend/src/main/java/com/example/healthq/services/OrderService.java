package com.example.healthq.services;

import com.example.healthq.models.*;
import com.example.healthq.repositories.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final RequestRepository requestRepository;
    private final VendorRepository vendorRepository;
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public OrderService(OrderRepository orderRepository,
                        RequestRepository requestRepository,
                        VendorRepository vendorRepository,
                        UserRepository userRepository,
                        NotificationRepository notificationRepository) {
        this.orderRepository = orderRepository;
        this.requestRepository = requestRepository;
        this.vendorRepository = vendorRepository;
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    /**
     * Called when a consumer selects a specific vendor.
     * Creates an Order record and notifies the vendor user with consumer contact.
     */
    public Order placeOrder(Long requestId, Long vendorId, Long consumerId) {
        Request request = requestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Request not found: " + requestId));
        Vendor vendor = vendorRepository.findById(vendorId)
                .orElseThrow(() -> new RuntimeException("Vendor not found: " + vendorId));
        User consumer = userRepository.findById(consumerId)
                .orElseThrow(() -> new RuntimeException("Consumer not found: " + consumerId));

        // Create the order
        Order order = new Order();
        order.setRequest(request);
        order.setVendor(vendor);
        order.setConsumer(consumer);
        order.setStatus("PENDING");
        Order saved = orderRepository.save(order);

        // Find the vendor's user account (phone number used as login)
        // Notify all vendor-role users who share this vendor's phone (by vendor name matching)
        // Since Vendor entity is separate from User entity, we look up vendor-role users
        userRepository.findAll().stream()
                .filter(u -> u.getRole() == Role.vendor)
                .filter(u -> u.getName() != null && vendor.getName() != null
                        && u.getName().toLowerCase().contains(
                                vendor.getName().toLowerCase().replaceAll("admin", "").trim()))
                .forEach(vendorUser -> sendVendorNotification(vendorUser, consumer, request, vendor, order.getId()));

        // Console log (simulates SMS/push to vendor)
        System.out.println("\n=== ORDER PLACED ===");
        System.out.println("Vendor: " + vendor.getName());
        System.out.println("Request Type: " + request.getType());
        System.out.println("Details: " + request.getDetails());
        System.out.println("Consumer: " + consumer.getName());
        System.out.println("Contact Phone: " + consumer.getPhone());
        System.out.println("Order #" + saved.getId() + " Status: PENDING");
        System.out.println("===================\n");

        return saved;
    }

    private void sendVendorNotification(User vendorUser, User consumer, Request request, Vendor vendor, Long orderId) {
        String message = String.format(
                "NEW ORDER #%d | Type: %s | Details: %s | Consumer: %s | Phone: %s | Location: %s",
                orderId,
                request.getType(),
                request.getDetails() != null ? request.getDetails() : "N/A",
                consumer.getName(),
                consumer.getPhone(),
                request.getLocation() != null ? request.getLocation() : "N/A"
        );
        Notification notification = new Notification();
        notification.setUser(vendorUser);
        notification.setMessage(message);
        notification.setStatus("UNREAD");
        notificationRepository.save(notification);
    }

    public List<Order> findByVendorId(Long vendorId) {
        return orderRepository.findByVendorId(vendorId);
    }

    public List<Order> findByConsumerId(Long consumerId) {
        return orderRepository.findByConsumerId(consumerId);
    }

    public Order updateStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return orderRepository.save(order);
    }
}
