
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpeakerService } from '../../services/speaker';
import { SpeakerActionsComponent } from './speaker-actions';
import { TruncatePipe } from './truncate.pipe';
import { Speaker } from '../../models/speaker';

@Component({
  selector: 'app-speaker',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SpeakerActionsComponent,
    TruncatePipe
  ],
  templateUrl: './speaker.html',
  styleUrl: './speaker.css'
})
export class SpeakerComponent implements OnInit {

  speakers: Speaker[] = [];

  speaker: Speaker = {
    name: '',
    email: '',
    bio: ''
  };

  editing = false;
  editingId = 0;

  constructor(private speakerService: SpeakerService) {}

  ngOnInit(): void {
    this.loadSpeakers();
  }

  loadSpeakers(): void {
    this.speakerService.getSpeakers().subscribe({
      next: (data) => {
        this.speakers = data;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  saveSpeaker(): void {

    if (!this.speaker.name.trim() || !this.speaker.email.trim()) {
      alert('Veuillez remplir le nom et l email');
      return;
    }

    if (this.editing) {

      this.speakerService.updateSpeaker(this.editingId, this.speaker)
        .subscribe({
          next: () => {
            alert('Speaker modifié avec succès');
            this.resetForm();
            this.loadSpeakers();
          },
          error: () => alert('Erreur lors de la modification')
        });

    } else {

      this.speakerService.addSpeaker(this.speaker).subscribe({
        next: () => {
          alert('Speaker ajouté avec succès');
          this.resetForm();
          this.loadSpeakers();
        },
        error: () => alert('Erreur lors de l ajout')
      });

    }
  }

  editSpeaker(item: Speaker): void {

    this.speaker = {
      name: item.name,
      email: item.email,
      bio: item.bio
    };

    this.editing = true;
    this.editingId = item.id!;
  }

  deleteSpeaker(id: number): void {

    if (confirm('Voulez-vous supprimer ce speaker ?')) {

      this.speakerService.deleteSpeaker(id).subscribe({
        next: () => {
          alert('Speaker supprimé');
          this.loadSpeakers();
        },
        error: () => alert('Impossible de supprimer ce speaker')
      });

    }
  }

  resetForm(): void {

    this.speaker = {
      name: '',
      email: '',
      bio: ''
    };

    this.editing = false;
    this.editingId = 0;
  }
}
