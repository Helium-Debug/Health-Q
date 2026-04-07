package com.example.healthq.services;

import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class OtpService {
    private final Map<String, String> otpStore = new ConcurrentHashMap<>();
    private static final String DEMO_PHONE = "9876543210";
    private static final String DEMO_OTP = "123456";

    public void sendOtp(String phone) {
        String otp;
        if (DEMO_PHONE.equals(phone)) {
            otp = DEMO_OTP;
        } else {
            otp = String.format("%06d", new Random().nextInt(1000000));
        }
        
        otpStore.put(phone, otp);
        
        // In a real app, this would integrate with an SMS gateway.
        System.out.println("\n--- [SMS SIMULATION] ---");
        System.out.println("Phone: " + phone);
        System.out.println("OTP: " + otp);
        System.out.println("------------------------\n");
    }

    public boolean verifyOtp(String phone, String otp) {
        if (DEMO_PHONE.equals(phone) && DEMO_OTP.equals(otp)) {
            return true;
        }
        String storedOtp = otpStore.get(phone);
        boolean isValid = otp != null && otp.equals(storedOtp);
        if (isValid) {
            otpStore.remove(phone); // One-time use
        }
        return isValid;
    }
}
