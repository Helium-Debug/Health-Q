package com.example.healthq.models;

import jakarta.persistence.*;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "request_id")
    private Request request;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "vendor_id")
    private Vendor vendor;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "consumer_id")
    private User consumer;

    private String status; // PENDING, CONFIRMED, REJECTED

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Request getRequest() { return request; }
    public void setRequest(Request request) { this.request = request; }
    public Vendor getVendor() { return vendor; }
    public void setVendor(Vendor vendor) { this.vendor = vendor; }
    public User getConsumer() { return consumer; }
    public void setConsumer(User consumer) { this.consumer = consumer; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
