
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Speaker } from '../../models/speaker';

@Component({
  selector: 'app-speaker-actions',
  standalone: true,
  template: `
    <div class="actions">
      <button
        type="button"
        class="btn-edit"
        (click)="edit.emit(speaker)">
        Modifier
      </button>

      <button
        type="button"
        class="btn-delete"
        (click)="delete.emit(speaker.id!)">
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
      transition: 0.2s;
    }

    .btn-edit {
      background: #dbeafe;
      color: #2563eb;
    }

    .btn-edit:hover {
      background: #bfdbfe;
    }

    .btn-delete {
      background: #fee2e2;
      color: #dc2626;
    }

    .btn-delete:hover {
      background: #fecaca;
    }

    @media (max-width: 768px) {
      .actions {
        flex-direction: column;
      }
    }
  `]
})
export class SpeakerActionsComponent {
  @Input() speaker!: Speaker;

  @Output() edit = new EventEmitter<Speaker>();

  @Output() delete = new EventEmitter<number>();
}
