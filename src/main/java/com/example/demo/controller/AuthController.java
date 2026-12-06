
package com.example.demo.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String password = request.get("password");

        if (email == null || password == null ||
            email.isBlank() || password.isBlank()) {

            return ResponseEntity.badRequest()
                    .body(Map.of("message",
                            "Email et mot de passe obligatoires"));
        }

        String role = authService.login(email, password);

        if (role == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message",
                            "Email ou mot de passe incorrect"));
        }

        return ResponseEntity.ok(Map.of(
                "message", "Connexion réussie",
                "role", role
        ));
    }
}
