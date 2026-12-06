
import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category';
import { VenueService } from '../../services/venue';
import { EventService } from '../../services/event';
import { SpeakerService } from '../../services/speaker';
import { UserService } from '../../services/user';
import { ReservationService } from '../../services/reservation';


@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  totalCategories = 0;
  totalVenues = 0;
  totalCapacity = 0;
  totalEvents = 0;
  totalSpeakers = 0;
  totalUsers = 0;
  totalReservations = 0;


  constructor(
    private categoryService: CategoryService,
    private venueService: VenueService,
    private eventService: EventService,
    private speakerService: SpeakerService,
    private userService: UserService,
    private reservationService: ReservationService

    
  ) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {

    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.totalCategories = data.length;
      }
    });

    this.venueService.getAll().subscribe({
      next: (data) => {
        this.totalVenues = data.length;

        this.totalCapacity = data.reduce(
          (total, venue) => total + venue.capacity,
          0
        );
              }
    });

    this.speakerService.getSpeakers().subscribe({
      next: (data) => {
        this.totalSpeakers = data.length;
      }
    });

    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.totalEvents = data.length;
      }
      
    });
    this.userService.getUsers().subscribe({
  next: (data) => {
    this.totalUsers = data.length;
  }
});

this.reservationService.getReservations().subscribe({
  next: (data) => {
    this.totalReservations = data.length;
  }
});

   
  }
}
        
