package com.tourAndTravelBooking.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponse {
    private boolean success;
    private String message;
    private Long userId;
    private String username;
    private String email;
    private java.util.Set<String> roles;
    private String token;

    public boolean isSuccess() {
        return success;
    }
}
