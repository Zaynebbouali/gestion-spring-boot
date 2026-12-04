
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EventItem } from '../../models/event';

@Component({
  selector: 'app-event-actions',
  standalone: true,
  template: `
    <div class="actions">
      <button
        type="button"
        class="edit"
        (click)="edit.emit(event)">
        Modifier
      </button>

      <button
        type="button"
        class="delete"
        (click)="delete.emit(event.id!)"
        [disabled]="event.id === undefined">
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

    .edit {
      background: #dbeafe;
      color: #2563eb;
    }

    .edit:hover {
      background: #bfdbfe;
    }

    .delete {
      background: #fee2e2;
      color: #dc2626;
    }

    .delete:hover {
      background: #fecaca;
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .actions {
        flex-direction: column;
      }

      button {
        width: 100%;
      }
    }
  `]
})
export class EventActionsComponent {

  @Input() event!: EventItem;

  @Output() edit = new EventEmitter<EventItem>();

  @Output() delete = new EventEmitter<number>();
}
