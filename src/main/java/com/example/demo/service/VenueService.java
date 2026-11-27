
package com.example.demo.service;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Venue;
import com.example.demo.Entity.Category;

@Service
public class VenueService {

    private final JdbcTemplate jdbcTemplate;

    public VenueService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Venue> getAllVenues() {
        String sql = """
            SELECT v.id, v.name, v.city, v.capacity,
                   c.id AS category_id,
                   c.name AS category_name,
                   c.description AS category_description
            FROM venues v
            LEFT JOIN categories c ON v.category_id = c.id
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Venue venue = new Venue();
            venue.setId(rs.getLong("id"));
            venue.setName(rs.getString("name"));
            venue.setCity(rs.getString("city"));
            venue.setCapacity(rs.getInt("capacity"));

            Long categoryId = rs.getObject("category_id", Long.class);

            if (categoryId != null) {
                Category category = new Category(
                    categoryId,
                    rs.getString("category_name"),
                    rs.getString("category_description")
                );
                venue.setCategory(category);
            }

            return venue;
        });
    }

    public Venue trouverVenueParId(Long id) {
        return getAllVenues().stream()
            .filter(v -> v.getId().equals(id))
            .findFirst()
            .orElseThrow(() -> new RuntimeException("Venue non trouvée"));
    }

    public Venue ajouterVenue(Venue venue) {
        Long categoryId = venue.getCategory() == null
            ? null : venue.getCategory().getId();

        jdbcTemplate.update(
            "INSERT INTO venues (name, city, capacity, category_id) VALUES (?, ?, ?, ?)",
            venue.getName(),
            venue.getCity(),
            venue.getCapacity(),
            categoryId
        );

        Long id = jdbcTemplate.queryForObject(
            "SELECT LAST_INSERT_ID()", Long.class
        );

        return trouverVenueParId(id);
    }

    public Venue modifierVenue(Long id, Venue venueDetails) {
        Long categoryId = venueDetails.getCategory() == null
            ? null : venueDetails.getCategory().getId();

        int rows = jdbcTemplate.update(
            "UPDATE venues SET name = ?, city = ?, capacity = ?, category_id = ? WHERE id = ?",
            venueDetails.getName(),
            venueDetails.getCity(),
            venueDetails.getCapacity(),
            categoryId,
            id
        );

        if (rows == 0) {
            throw new RuntimeException("Venue non trouvée");
        }

        return trouverVenueParId(id);
    }

    public Long supprimerVenue(Long id) {
        trouverVenueParId(id);
        jdbcTemplate.update("DELETE FROM venues WHERE id = ?", id);
        return id;
    }

    public List<Venue> searchVenues(String city, Integer capacity) {
        String sql = """
            SELECT v.id, v.name, v.city, v.capacity,
                   c.id AS category_id,
                   c.name AS category_name,
                   c.description AS category_description
            FROM venues v
            LEFT JOIN categories c ON v.category_id = c.id
            WHERE v.city = ? AND v.capacity >= ?
            """;

        return jdbcTemplate.query(sql, (rs, rowNum) -> {
            Venue venue = new Venue();
            venue.setId(rs.getLong("id"));
            venue.setName(rs.getString("name"));
            venue.setCity(rs.getString("city"));
            venue.setCapacity(rs.getInt("capacity"));

            Long categoryId = rs.getObject("category_id", Long.class);

            if (categoryId != null) {
                venue.setCategory(new Category(
                    categoryId,
                    rs.getString("category_name"),
                    rs.getString("category_description")
                ));
            }

            return venue;
        }, city, capacity);
    }
}
