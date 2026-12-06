
package com.example.demo.service;

import java.util.Map;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Admin;
import com.example.demo.Entity.User;
import com.example.demo.repository.AdminRepository;
import com.example.demo.repository.UserRepository;

@Service
public class AuthService {

    private final AdminRepository adminRepository;
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(AdminRepository adminRepository,
                       UserRepository userRepository) {
        this.adminRepository = adminRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public Map<String, Object> login(String email, String password) {

        // Vérification Admin avec BCrypt
        Admin admin = adminRepository.findByEmail(email).orElse(null);

        if (admin != null &&
            passwordEncoder.matches(password, admin.getPassword())) {

            return Map.of("role", "ADMIN");
        }

        // Vérification User
        User user = userRepository.findByEmail(email).orElse(null);

        if (user != null && password.equals(user.getPassword())) {

            return Map.of(
                "role", "USER",
                "userId", user.getId()
            );
        }

        return null;
    }
}
