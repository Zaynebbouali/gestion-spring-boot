
package com.example.demo.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.demo.Entity.Reservation;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

    // Calculer le nombre total de places réservées
    @Query("SELECT SUM(r.seats) FROM Reservation r " +
           "WHERE r.event.id = :eventId " +
           "AND r.status <> 'CANCELLED'")
    Long countReservedSeats(@Param("eventId") Long eventId);

    // Rechercher les réservations d'un utilisateur
    List<Reservation> findByUser_Id(Long userId);

    // Rechercher par utilisateur et période
    @Query("SELECT r FROM Reservation r " +
           "WHERE r.user.id = :userId " +
           "AND r.reservationDate BETWEEN :start AND :end")
    List<Reservation> findByUserAndPeriod(
            @Param("userId") Long userId,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end);
}
