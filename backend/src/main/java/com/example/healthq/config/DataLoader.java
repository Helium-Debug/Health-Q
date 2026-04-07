package com.example.healthq.config;

import com.example.healthq.models.*;
import com.example.healthq.repositories.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initDatabase(
            UserRepository userRepository,
            VendorRepository vendorRepository,
            RequestRepository requestRepository,
            InventoryRepository inventoryRepository) {
        return args -> {
            BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

            // Seed User 1 (Consumer)
            if (userRepository.findByEmail("user@example.com").isEmpty()) {
                User user = new User();
                user.setName("John Doe");
                user.setEmail("user@example.com");
                user.setPhone("9876543210");
                user.setPassword(encoder.encode("password"));
                user.setRole(Role.consumer);
                user.setBloodGroup("O+");
                user.setLocation("Park Street, Kolkata");
                user.setLatitude(22.5535);
                user.setLongitude(88.3512);
                userRepository.save(user);
                System.out.println("Seeded Test User: user@example.com / phone: 9876543210");
            }

            // Seed a Vendor User
            if (userRepository.findByEmail("vendor@example.com").isEmpty()) {
                User vendorUser = new User();
                vendorUser.setName("City Pharma Admin");
                vendorUser.setEmail("vendor@example.com");
                vendorUser.setPhone("9876543210");
                vendorUser.setPassword(encoder.encode("password"));
                vendorUser.setRole(Role.vendor);
                vendorUser.setLocation("Park Street, Kolkata");
                userRepository.save(vendorUser);
                System.out.println("Seeded Vendor User: vendor@example.com / phone: 9876543210");
            }

            // Seed a Vendor entity associated with ID (simple mock for now)
            if (vendorRepository.findAll().isEmpty()) {
                // Vendor 1 - City Pharmacy (Pharmacy, ~1km away from Park St)
                Vendor vendor1 = new Vendor();
                vendor1.setName("City Pharmacy");
                vendor1.setType("Pharmacy");
                vendor1.setLicense("PH-12345");
                vendor1.setAvailabilityStatus(true);
                vendor1.setLatitude(22.5600);
                vendor1.setLongitude(88.3600);
                vendorRepository.save(vendor1);

                Inventory item1 = new Inventory();
                item1.setVendor(vendor1);
                item1.setItemName("Paracetamol");
                item1.setQuantity(100);
                item1.setExpiry("2025-12-31");
                inventoryRepository.save(item1);

                // Vendor 2 - City Blood Bank (~2km away)
                Vendor vendor2 = new Vendor();
                vendor2.setName("City Blood Bank");
                vendor2.setType("Blood Bank");
                vendor2.setLicense("BB-67890");
                vendor2.setAvailabilityStatus(true);
                vendor2.setLatitude(22.5700);
                vendor2.setLongitude(88.3700);
                vendorRepository.save(vendor2);

                // Vendor 3 - LifeCare Pharmacy (~5km away)
                Vendor vendor3 = new Vendor();
                vendor3.setName("LifeCare Pharmacy");
                vendor3.setType("Pharmacy");
                vendor3.setLicense("PH-99001");
                vendor3.setAvailabilityStatus(true);
                vendor3.setLatitude(22.6000);
                vendor3.setLongitude(88.4000);
                vendorRepository.save(vendor3);

                Inventory item2 = new Inventory();
                item2.setVendor(vendor3);
                item2.setItemName("Paracetamol");
                item2.setQuantity(50);
                item2.setExpiry("2025-11-30");
                inventoryRepository.save(item2);

                Inventory item3 = new Inventory();
                item3.setVendor(vendor3);
                item3.setItemName("Amoxicillin");
                item3.setQuantity(30);
                item3.setExpiry("2025-10-15");
                inventoryRepository.save(item3);

                System.out.println("Seeded Test Vendors and Inventory (3 vendors)");
            }

            // Seed an initial Request for User 1
            if (requestRepository.findAll().isEmpty()) {
                userRepository.findById(1L).ifPresent(u -> {
                    Request req = new Request();
                    req.setUser(u);
                    req.setType(RequestType.blood);
                    req.setStatus("Pending");
                    req.setUrgency("High");
                    req.setLocation("City Hospital");
                    req.setLatitude(22.5400); 
                    req.setLongitude(88.3400);
                    requestRepository.save(req);
                    System.out.println("Seeded Initial Blood Request");
                });
            }
        };
    }
}
