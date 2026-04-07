package com.example.healthq.repositories;

import com.example.healthq.models.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InventoryRepository extends JpaRepository<Inventory, Long> {
    List<Inventory> findByVendorId(Long vendorId);
    List<Inventory> findByItemNameContainingIgnoreCase(String itemName);
}
