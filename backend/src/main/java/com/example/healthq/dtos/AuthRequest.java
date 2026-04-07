package com.example.healthq.dtos;

import com.example.healthq.models.Role;

public class AuthRequest {
    private String email;
    private String password;
    private String phone;
    private String otp;
    private Role role;

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getOtp() { return otp; }
    public void setOtp(String otp) { this.otp = otp; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
}
