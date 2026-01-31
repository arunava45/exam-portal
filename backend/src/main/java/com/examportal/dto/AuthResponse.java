package com.examportal.dto;

import com.examportal.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String username;
    private String email;
    private User.Role role;
    private boolean isSubscribed;
    private String message;

    public AuthResponse(String token, String username, String email, User.Role role, boolean isSubscribed) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.role = role;
        this.isSubscribed = isSubscribed;
        this.message = "Login successful";
    }
}
