
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user';
import { User } from '../../models/user';
import { UserActionsComponent } from './user-actions';
import { TruncatePipe } from './truncate.pipe';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    UserActionsComponent,
    TruncatePipe
  ],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent implements OnInit {

  users: User[] = [];

  user: User = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  editing = false;
  editingId = 0;
  searchText = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data: User[]) => {
        this.users = data;
      },
      error: (error: any) => {
        console.error(error);
        alert('Impossible de charger les utilisateurs');
      }
    });
  }

  get filteredUsers(): User[] {
    const search = this.searchText.toLowerCase().trim();

    return this.users.filter(item =>
      item.firstName.toLowerCase().includes(search) ||
      item.lastName.toLowerCase().includes(search) ||
      item.email.toLowerCase().includes(search) ||
      (item.phone || '').includes(search)
    );
  }

  saveUser(): void {

    if (
      !this.user.firstName.trim() ||
      !this.user.lastName.trim() ||
      !this.user.email.trim()
    ) {
      alert('Veuillez remplir les champs obligatoires');
      return;
    }

    if (this.editing) {

      this.userService.updateUser(this.editingId, this.user)
        .subscribe({
          next: () => {
            alert('Utilisateur modifié avec succès');
            this.resetForm();
            this.loadUsers();
          },
          error: (error) => {
            console.error(error);
            alert('Erreur lors de la modification');
          }
        });

    } else {

      this.userService.addUser(this.user).subscribe({
        next: () => {
          alert('Utilisateur ajouté avec succès');
          this.resetForm();
          this.loadUsers();
        },
        error: (error) => {
          console.error(error);
          alert('Erreur lors de l ajout. Vérifiez si cet email existe déjà.');
        }
      });

    }
  }

  editUser(item: User): void {

    this.user = {
      firstName: item.firstName,
      lastName: item.lastName,
      email: item.email,
      phone: item.phone || ''
    };

    this.editing = true;
    this.editingId = item.id!;
  }

  deleteUser(id: number): void {

    if (confirm('Voulez-vous supprimer cet utilisateur ?')) {

      this.userService.deleteUser(id).subscribe({
        next: () => {
          alert('Utilisateur supprimé avec succès');
          this.loadUsers();
        },
        error: (error) => {
          console.error(error);
          alert('Impossible de supprimer cet utilisateur');
        }
      });

    }
  }

  resetForm(): void {

    this.user = {
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    };

    this.editing = false;
    this.editingId = 0;
  }
}
