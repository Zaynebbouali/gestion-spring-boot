
import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../services/category';
import { VenueService } from '../../services/venue';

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

  constructor(
    private categoryService: CategoryService,
    private venueService: VenueService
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
  }
}
