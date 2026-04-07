package com.example.healthq.repositories;

import com.example.healthq.models.Role;
import com.example.healthq.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findByPhone(String phone);
    Optional<User> findByPhoneAndRole(String phone, Role role);
}
