
package com.example.demo.service;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Category;

@Service
public class CategoryService {

    private final JdbcTemplate jdbcTemplate;

    public CategoryService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public Category ajouterCategorie(Category category) {
        jdbcTemplate.update(
            "INSERT INTO categories (name, description) VALUES (?, ?)",
            category.getName(),
            category.getDescription()
        );

        Long id = jdbcTemplate.queryForObject(
            "SELECT LAST_INSERT_ID()", Long.class
        );

        return trouverCategorieParId(id);
    }

    public List<Category> getAllCategories() {
        return jdbcTemplate.query(
            "SELECT id, name, description FROM categories",
            (rs, rowNum) -> new Category(
                rs.getLong("id"),
                rs.getString("name"),
                rs.getString("description")
            )
        );
    }

    public Category trouverCategorieParId(Long id) {
        return jdbcTemplate.queryForObject(
            "SELECT id, name, description FROM categories WHERE id = ?",
            (rs, rowNum) -> new Category(
                rs.getLong("id"),
                rs.getString("name"),
                rs.getString("description")
            ),
            id
        );
    }

    public Category modifierCategorie(Long id, Category categoryDetails) {
        jdbcTemplate.update(
            "UPDATE categories SET name = ?, description = ? WHERE id = ?",
            categoryDetails.getName(),
            categoryDetails.getDescription(),
            id
        );

        return trouverCategorieParId(id);
    }

    public Long supprimerCategorie(Long id) {
        jdbcTemplate.update("DELETE FROM categories WHERE id = ?", id);
        return id;
    }
}
