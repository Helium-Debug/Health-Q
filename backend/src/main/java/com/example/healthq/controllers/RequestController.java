package com.example.healthq.controllers;

import com.example.healthq.dtos.NearbyVendorDTO;
import com.example.healthq.dtos.RequestResponseDTO;
import com.example.healthq.models.Request;
import com.example.healthq.services.RequestService;
import com.example.healthq.services.VendorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requests")
public class RequestController {
    private final RequestService requestService;
    private final VendorService vendorService;

    public RequestController(RequestService requestService, VendorService vendorService) {
        this.requestService = requestService;
        this.vendorService = vendorService;
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Request>> getByUserId(@PathVariable Long userId) {
        return ResponseEntity.ok(requestService.findByUserId(userId));
    }

    @GetMapping
    public ResponseEntity<List<Request>> getAll() {
        return ResponseEntity.ok(requestService.findAll());
    }

    @PostMapping
    public ResponseEntity<RequestResponseDTO> create(@RequestBody Request request) {
        // 1. Save the request
        Request saved = requestService.save(request);

        // 2. Find 2 nearest matching vendors based on type and details
        List<NearbyVendorDTO> nearestVendors = vendorService.findNearestVendors(
                saved.getLatitude(),
                saved.getLongitude(),
                saved.getType(),
                saved.getDetails()
        );

        // 3. Return combined response
        return ResponseEntity.ok(new RequestResponseDTO(saved, nearestVendors));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        requestService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
