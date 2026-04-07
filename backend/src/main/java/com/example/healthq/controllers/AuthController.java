package com.example.healthq.controllers;

import com.example.healthq.dtos.AuthRequest;
import com.example.healthq.models.User;
import com.example.healthq.services.OtpService;
import com.example.healthq.services.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;
    private final OtpService otpService;

    public AuthController(UserService userService, OtpService otpService) { 
        this.userService = userService; 
        this.otpService = otpService;
    }

    @PostMapping("/register")
    public ResponseEntity<User> register(@RequestBody User user) {
        return ResponseEntity.ok(userService.registerUser(user));
    }

    @PostMapping("/send-otp")
    public ResponseEntity<String> sendOtp(@RequestBody AuthRequest request) {
        otpService.sendOtp(request.getPhone());
        return ResponseEntity.ok("OTP sent successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        System.out.println("Login Attempt - Phone: " + request.getPhone() + ", Role: " + request.getRole());
        
        // Verify OTP first
        if (!otpService.verifyOtp(request.getPhone(), request.getOtp())) {
            return ResponseEntity.status(401).body("Invalid OTP");
        }

        // Find user by phone and role for disambiguation
        User user = userService.findByPhoneAndRole(request.getPhone(), request.getRole());
        System.out.println("User Found: " + (user != null ? user.getName() : "NULL"));
        if (user != null) return ResponseEntity.ok(user);
        
        return ResponseEntity.status(404).body("User not found for this role. Please sign up.");
    }
}
