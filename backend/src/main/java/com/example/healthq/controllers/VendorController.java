package com.example.healthq.controllers;

import com.example.healthq.models.Vendor;
import com.example.healthq.services.VendorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vendors")
public class VendorController {
    private final VendorService vendorService;

    public VendorController(VendorService vendorService) { this.vendorService = vendorService; }

    @GetMapping
    public ResponseEntity<List<Vendor>> getAll() { return ResponseEntity.ok(vendorService.findAll()); }

    @PostMapping
    public ResponseEntity<Vendor> create(@RequestBody Vendor vendor) {
        return ResponseEntity.ok(vendorService.save(vendor));
    }
}
