package com.example.healthq.services;

import com.example.healthq.dtos.NearbyVendorDTO;
import com.example.healthq.models.RequestType;
import com.example.healthq.models.Vendor;
import com.example.healthq.repositories.InventoryRepository;
import com.example.healthq.repositories.VendorRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class VendorService {
    private final VendorRepository vendorRepository;
    private final InventoryRepository inventoryRepository;

    public VendorService(VendorRepository vendorRepository, InventoryRepository inventoryRepository) {
        this.vendorRepository = vendorRepository;
        this.inventoryRepository = inventoryRepository;
    }

    public Vendor save(Vendor vendor) { return vendorRepository.save(vendor); }
    public List<Vendor> findAll() { return vendorRepository.findAll(); }
    public Vendor findById(Long id) { return vendorRepository.findById(id).orElse(null); }
    public void delete(Long id) { vendorRepository.deleteById(id); }

    /**
     * Haversine formula: returns distance in km between two lat/lon points.
     */
    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final double R = 6371.0; // Earth radius in km
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    /**
     * Find the 2 nearest vendors matching the request type and details.
     * - Blood requests: match "Blood Bank" vendor type.
     * - Medicine requests: match vendors whose inventory contains the item name.
     */
    public List<NearbyVendorDTO> findNearestVendors(Double lat, Double lon,
                                                     RequestType type, String details) {
        List<Vendor> candidates;

        if (type == RequestType.blood) {
            // Find all blood bank vendors
            candidates = vendorRepository.findByType("Blood Bank");
            if (candidates.isEmpty()) {
                // Fallback: any available vendor
                candidates = vendorRepository.findAll();
            }
        } else {
            // Medicine: find vendors who stock the item (case-insensitive)
            String searchTerm = (details != null && !details.isBlank()) ? details : "";
            List<Long> vendorIds = inventoryRepository
                    .findByItemNameContainingIgnoreCase(searchTerm)
                    .stream()
                    .map(inv -> inv.getVendor().getId())
                    .distinct()
                    .collect(Collectors.toList());

            if (vendorIds.isEmpty()) {
                // Fallback: return all vendors (Pharmacies etc.)
                candidates = vendorRepository.findAll();
            } else {
                candidates = vendorRepository.findAll().stream()
                        .filter(v -> vendorIds.contains(v.getId()))
                        .collect(Collectors.toList());
            }
        }

        // Guard against null coordinates on vendor
        return candidates.stream()
                .filter(v -> v.getLatitude() != null && v.getLongitude() != null)
                .map(v -> {
                    double dist = haversine(
                            lat != null ? lat : 0.0,
                            lon != null ? lon : 0.0,
                            v.getLatitude(), v.getLongitude());
                    return new NearbyVendorDTO(v, Math.round(dist * 10.0) / 10.0);
                })
                .sorted(Comparator.comparingDouble(NearbyVendorDTO::getDistanceKm))
                .limit(2)
                .collect(Collectors.toList());
    }
}
