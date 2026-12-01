
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Speaker } from '../../services/speaker';

@Component({
  selector: 'app-speaker-actions',
  standalone: true,
  template: `
    <button type="button" (click)="edit.emit(speaker)">
      Modifier
    </button>

    <button type="button" (click)="delete.emit(speaker.id!)">
      Supprimer
    </button>
  `
})
export class SpeakerActionsComponent {

  @Input() speaker!: Speaker;

  @Output() edit = new EventEmitter<Speaker>();

  @Output() delete = new EventEmitter<number>();
}
