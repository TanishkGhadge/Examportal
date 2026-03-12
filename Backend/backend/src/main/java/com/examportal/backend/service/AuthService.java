package com.examportal.backend.service;

import com.examportal.backend.dto.*;
import com.examportal.backend.model.Role;
import com.examportal.backend.model.User;
import com.examportal.backend.repository.UserRepository;
import com.examportal.backend.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        // Build and save the user
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.valueOf(request.getRole().toUpperCase()));
        userRepository.save(user);

        // Return token immediately (auto login after register)
        String token = jwtUtil.generateToken(user.getEmail(),
                                             user.getRole().name());
        return new AuthResponse(token, user.getRole().name(),
                                user.getName(), user.getId());
    }

    public AuthResponse login(LoginRequest request) {
        // Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        // Check password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Wrong password!");
        }

        // Return token
        String token = jwtUtil.generateToken(user.getEmail(),
                                             user.getRole().name());
        return new AuthResponse(token, user.getRole().name(),
                                user.getName(), user.getId());
    }
}