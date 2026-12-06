
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Reservation } from '../../models/reservation';

@Component({
  selector: 'app-reservation-actions',
  standalone: true,
  template: `
    <div class="actions">
      <button type="button" class="btn-edit" (click)="edit.emit(reservation)">
        Modifier
      </button>

      <button type="button" class="btn-delete" (click)="delete.emit(reservation.id!)">
        Supprimer
      </button>
    </div>
  `,
  styles: [`
    .actions {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    button {
      border: none;
      padding: 10px 15px;
      border-radius: 7px;
      cursor: pointer;
      font-size: 13px;
      font-weight: bold;
    }

    .btn-edit {
      background: #dbeafe;
      color: #2563eb;
    }

    .btn-delete {
      background: #fee2e2;
      color: #dc2626;
    }
  `]
})
export class ReservationActionsComponent {
  @Input() reservation!: Reservation;
  @Output() edit = new EventEmitter<Reservation>();
  @Output() delete = new EventEmitter<number>();
}
