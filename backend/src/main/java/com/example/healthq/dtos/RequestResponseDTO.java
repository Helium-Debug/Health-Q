package com.example.healthq.dtos;

import com.example.healthq.models.Request;
import java.util.List;

public class RequestResponseDTO {
    private Request request;
    private List<NearbyVendorDTO> nearestVendors;

    public RequestResponseDTO(Request request, List<NearbyVendorDTO> nearestVendors) {
        this.request = request;
        this.nearestVendors = nearestVendors;
    }

    public Request getRequest() { return request; }
    public void setRequest(Request request) { this.request = request; }
    public List<NearbyVendorDTO> getNearestVendors() { return nearestVendors; }
    public void setNearestVendors(List<NearbyVendorDTO> nearestVendors) { this.nearestVendors = nearestVendors; }
}
