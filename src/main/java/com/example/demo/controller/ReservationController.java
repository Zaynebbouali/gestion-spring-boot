
package com.example.demo.controller;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.Reservation;
import com.example.demo.service.ReservationService;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/reservations")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    public record CreateRequest(Long userId, Long eventId, int seats) {}

    public record UpdateRequest(int seats, Reservation.ReservationStatus status) {}

    // Ajouter une réservation
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Reservation ajouterReservation(@RequestBody CreateRequest req) {
        return reservationService.ajouterReservation(
                req.userId(), req.eventId(), req.seats());
    }

    // Afficher toutes les réservations
    @GetMapping
    public List<Reservation> getAllReservations() {
        return reservationService.getAllReservations();
    }

    // Afficher une réservation par ID
    @GetMapping("/{id}")
    public Reservation getReservationById(@PathVariable Long id) {
        return reservationService.trouverReservationParId(id);
    }

    // Modifier une réservation
    @PutMapping("/{id}")
    public Reservation modifierReservation(
            @PathVariable Long id,
            @RequestBody UpdateRequest req) {

        return reservationService.modifierReservation(
                id, req.seats(), req.status());
    }

    // Supprimer une réservation
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void supprimerReservation(@PathVariable Long id) {
        reservationService.supprimerReservation(id);
    }

    // Vérifier les places restantes
    @GetMapping("/event/{eventId}/remaining")
    public Map<String, Integer> placesRestantes(@PathVariable Long eventId) {
        return Map.of(
                "remainingSeats",
                reservationService.placesRestantes(eventId));
    }

    // Rechercher les réservations par utilisateur et période
    @GetMapping("/search")
    public List<Reservation> rechercherParUtilisateurEtPeriode(
            @RequestParam Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime end) {

        return reservationService.rechercherParUtilisateurEtPeriode(
                userId, start, end);
    }

    // Afficher les réservations d'un utilisateur
    @GetMapping("/user/{userId}")
    public List<Reservation> getMyReservations(@PathVariable Long userId) {
        return reservationService.getReservationsByUser(userId);
    }

    // Annuler une réservation
    @PutMapping("/{id}/cancel")
    public Reservation annulerReservation(@PathVariable Long id) {
        return reservationService.annulerReservation(id);
    }
}
