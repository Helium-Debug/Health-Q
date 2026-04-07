package com.example.healthq.repositories;

import com.example.healthq.models.Vendor;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface VendorRepository extends JpaRepository<Vendor, Long> {
    List<Vendor> findByType(String type);
}
