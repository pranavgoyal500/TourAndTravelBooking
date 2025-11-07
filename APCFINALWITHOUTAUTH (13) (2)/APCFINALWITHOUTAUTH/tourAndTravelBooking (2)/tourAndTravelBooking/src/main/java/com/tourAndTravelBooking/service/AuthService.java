package com.tourAndTravelBooking.service;

import com.tourAndTravelBooking.dto.LoginRequest;
import com.tourAndTravelBooking.dto.LoginResponse;
import com.tourAndTravelBooking.dto.SignupRequestDto;
import com.tourAndTravelBooking.dto.SignupResponseDto;
import com.tourAndTravelBooking.entity.User;
import com.tourAndTravelBooking.security.JwtUtil;
import com.tourAndTravelBooking.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserDetailsService userDetailsService;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;

    public AuthService(UserDetailsService userDetailsService,
                       PasswordEncoder passwordEncoder,
                       UserRepository userRepository,
                       JwtUtil jwtUtil) {
        this.userDetailsService = userDetailsService;
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
    }

    public LoginResponse login(LoginRequest request) {
        if (request == null || request.getUsername() == null || request.getPassword() == null) {
            return new LoginResponse(false, "Invalid credentials", null, null, null, null, null);
        }

        UserDetails userDetails;
        try {
            userDetails = userDetailsService.loadUserByUsername(request.getUsername().trim());
        } catch (UsernameNotFoundException ex) {
            return new LoginResponse(false, "Invalid credentials", null, null, null, null, null);
        }

        if (!passwordEncoder.matches(request.getPassword(), userDetails.getPassword())) {
            return new LoginResponse(false, "Invalid credentials", null, null, null, null, null);
        }

        User user = userRepository.findByUsername(request.getUsername().trim()).orElseThrow();

        String token = jwtUtil.generateToken(user.getUsername());

        return new LoginResponse(
                true,
                "Login successful",
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRoleNames(),
                token
        );
    }

    public SignupResponseDto register(SignupRequestDto request) {
        if (request == null || request.getUsername() == null || request.getPassword() == null || request.getEmail() == null) {
            return new SignupResponseDto(false, "Invalid registration data", null, null, null, null);
        }

        String username = request.getUsername().trim();
        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.findByUsername(username).isPresent()) {
            return new SignupResponseDto(false, "Username already exists", null, null, null, null);
        }

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User saved = userRepository.save(user);

        return new SignupResponseDto(
                true,
                "Registration successful",
                saved.getId(),
                saved.getUsername(),
                saved.getEmail(),
                saved.getRoleNames()
        );
    }
}


