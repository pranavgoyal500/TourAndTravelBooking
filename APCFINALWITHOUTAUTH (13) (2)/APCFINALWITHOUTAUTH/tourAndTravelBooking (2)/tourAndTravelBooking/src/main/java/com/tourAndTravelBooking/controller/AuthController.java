package com.tourAndTravelBooking.controller;

import com.tourAndTravelBooking.dto.LoginRequest;
import com.tourAndTravelBooking.dto.LoginResponse;
import com.tourAndTravelBooking.dto.SignupRequestDto;
import com.tourAndTravelBooking.dto.SignupResponseDto;
import com.tourAndTravelBooking.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        if (!response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<SignupResponseDto> register(@RequestBody SignupRequestDto request) {
        SignupResponseDto response = authService.register(request);
        if (!response.isSuccess()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}


