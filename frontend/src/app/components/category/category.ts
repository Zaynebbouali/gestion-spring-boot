
import { Component, OnInit } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Category } from '../../models/category';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass],
  templateUrl: './category.html',
  styleUrl: './category.css'
})
export class CategoryComponent implements OnInit {

  categories: Category[] = [];
  editingId: number | null = null;
  errorMessage = '';
  successMessage = '';

  categoryForm;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService
  ) {
    this.categoryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: () => {
        this.errorMessage = 'Erreur lors du chargement des catégories';
      }
    });
  }

  save(): void {

    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    const category: Category = {
      name: this.categoryForm.value.name!,
      description: this.categoryForm.value.description!
    };

    const request = this.editingId
      ? this.categoryService.update(this.editingId, category)
      : this.categoryService.create(category);

    request.subscribe({
      next: () => {
        this.successMessage = this.editingId
          ? 'Catégorie modifiée avec succès'
          : 'Catégorie ajoutée avec succès';

        this.resetForm();
        this.loadCategories();
      },
      error: () => {
        this.errorMessage = "Erreur lors de l'enregistrement";
      }
    });
  }

  edit(category: Category): void {

    this.editingId = category.id!;

    this.categoryForm.patchValue({
      name: category.name,
      description: category.description
    });

    this.successMessage = '';
    this.errorMessage = '';
  }

  delete(id?: number): void {

    if (!id) return;

    if (!confirm('Voulez-vous vraiment supprimer cette catégorie ?')) {
      return;
    }

    this.categoryService.delete(id).subscribe({
      next: () => {
        this.successMessage = 'Catégorie supprimée avec succès';
        this.loadCategories();
      },
      error: () => {
        this.errorMessage = 'Erreur lors de la suppression';
      }
    });
  }

  resetForm(): void {

    this.categoryForm.reset();

    this.editingId = null;
    this.errorMessage = '';
  }
}
