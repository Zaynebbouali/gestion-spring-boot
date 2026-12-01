
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { EventItem } from '../../services/event';

@Component({
  selector: 'app-event-actions',
  standalone: true,
  template: `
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
  `
})
export class EventActionsComponent {

  @Input() event!: EventItem;

  @Output() edit = new EventEmitter<EventItem>();

  @Output() delete = new EventEmitter<number>();
}
