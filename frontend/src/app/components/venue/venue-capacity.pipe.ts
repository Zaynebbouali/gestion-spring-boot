import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'venueCapacity',
  standalone: true
})
export class VenueCapacityPipe implements PipeTransform {

  transform(capacity: number): string {
    return capacity + ' places';
  }
}