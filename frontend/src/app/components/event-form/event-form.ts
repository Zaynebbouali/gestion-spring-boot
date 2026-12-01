
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventItem } from '../../services/event';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-form.html',
  styleUrl: '../event/event.css'
})
export class EventFormComponent {

  // Données reçues du composant parent
  @Input() event!: EventItem;
  @Input() editingId: number | null = null;
  @Input() errorMessage = '';

  // Événements envoyés au composant parent
  @Output() save = new EventEmitter<EventItem>();
  @Output() cancel = new EventEmitter<void>();

  saveForm(): void {
    this.save.emit(this.event);
  }

  cancelForm(): void {
    this.cancel.emit();
  }
}
