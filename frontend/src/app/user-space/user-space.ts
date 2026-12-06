
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService } from '../services/event';
import { EventItem } from '../models/event';

@Component({
  selector: 'app-user-space',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-space.html',
  styleUrl: './user-space.css'
})
export class UserSpaceComponent implements OnInit {

  events: EventItem[] = [];
  selectedEventId = 0;
  seats = 1;

  ngOnInit(): void {
    // Chargement des événements à ajouter ici
  }
}
