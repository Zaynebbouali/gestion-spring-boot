
package com.example.demo.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.Entity.Event;
import com.example.demo.Entity.Reservation;
import com.example.demo.Entity.User;
import com.example.demo.exception.NoSeatsAvailableException;
import com.example.demo.repository.EventRepository;
import com.example.demo.repository.ReservationRepository;
import com.example.demo.repository.UserRepository;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EventRepository eventRepository;

    // Afficher toutes les réservations
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll();
    }

    // Trouver une réservation par ID
    public Reservation trouverReservationParId(Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Réservation non trouvée"));
    }

    // Ajouter une réservation
    @Transactional
    public Reservation ajouterReservation(Long userId, Long eventId, int seats) {

        if (seats <= 0) {
            throw new IllegalArgumentException(
                    "Le nombre de places doit être supérieur à zéro");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("Utilisateur non trouvé"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new RuntimeException("Événement non trouvé"));

        if (seats > placesRestantes(event)) {
            throw new NoSeatsAvailableException(
                    "Plus assez de places disponibles pour cet événement");
        }

        Reservation reservation = new Reservation();
        reservation.setUser(user);
        reservation.setEvent(event);
        reservation.setSeats(seats);

        return reservationRepository.save(reservation);
    }

    // Modifier une réservation
    @Transactional
    public Reservation modifierReservation(
            Long id,
            int seats,
            Reservation.ReservationStatus status) {

        if (seats <= 0) {
            throw new IllegalArgumentException(
                    "Le nombre de places doit être supérieur à zéro");
        }

        Reservation reservation = trouverReservationParId(id);

        Long total = reservationRepository.countReservedSeats(
                reservation.getEvent().getId());

        int autres = (total == null) ? 0 : total.intValue();

        if (reservation.getStatus()
                != Reservation.ReservationStatus.CANCELLED) {
            autres -= reservation.getSeats();
        }

        if (status != Reservation.ReservationStatus.CANCELLED
                && autres + seats > reservation.getEvent().getCapacity()) {

            throw new NoSeatsAvailableException(
                    "Plus assez de places disponibles pour cet événement");
        }

        reservation.setSeats(seats);
        reservation.setStatus(status);

        return reservationRepository.save(reservation);
    }

    // Supprimer une réservation
    public void supprimerReservation(Long id) {
        reservationRepository.delete(trouverReservationParId(id));
    }

    // Calculer les places restantes
    public int placesRestantes(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new RuntimeException("Événement non trouvé"));

        return placesRestantes(event);
    }

    private int placesRestantes(Event event) {

        Long total = reservationRepository.countReservedSeats(
                event.getId());

        int reservees = (total == null) ? 0 : total.intValue();

        return event.getCapacity() - reservees;
    }

    // Rechercher par utilisateur et période
    public List<Reservation> rechercherParUtilisateurEtPeriode(
            Long userId,
            LocalDateTime start,
            LocalDateTime end) {

        return reservationRepository.findByUserAndPeriod(
                userId, start, end);
    }

    // Récupérer les réservations d'un utilisateur
    public List<Reservation> getReservationsByUser(Long userId) {
        return reservationRepository.findByUser_Id(userId);
    }

    // Annuler une réservation
    @Transactional
    public Reservation annulerReservation(Long id) {

        Reservation reservation = trouverReservationParId(id);

        reservation.setStatus(
                Reservation.ReservationStatus.CANCELLED);

        return reservationRepository.save(reservation);
    }
}
