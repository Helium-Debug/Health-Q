package com.example.healthq.dtos;

import com.example.healthq.models.Vendor;

public class NearbyVendorDTO {
    private Vendor vendor;
    private Double distanceKm;

    public NearbyVendorDTO(Vendor vendor, Double distanceKm) {
        this.vendor = vendor;
        this.distanceKm = distanceKm;
    }

    public Vendor getVendor() { return vendor; }
    public void setVendor(Vendor vendor) { this.vendor = vendor; }
    public Double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(Double distanceKm) { this.distanceKm = distanceKm; }
}
