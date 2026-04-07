package com.example.healthq.services;

import com.example.healthq.models.Inventory;
import com.example.healthq.repositories.InventoryRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InventoryService {
    private final InventoryRepository inventoryRepository;

    public InventoryService(InventoryRepository inventoryRepository) { this.inventoryRepository = inventoryRepository; }
    public Inventory save(Inventory inventory) { return inventoryRepository.save(inventory); }
    public List<Inventory> findByVendorId(Long vendorId) { return inventoryRepository.findByVendorId(vendorId); }
    public void delete(Long id) { inventoryRepository.deleteById(id); }
}
