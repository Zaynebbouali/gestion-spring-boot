
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Speaker {
  id?: number;
  name: string;
  email: string;
  bio: string;
}

@Injectable({
  providedIn: 'root'
})
export class SpeakerService {

  private apiUrl = 'http://localhost:8081/api/speakers';

  constructor(private http: HttpClient) {}

  getSpeakers(): Observable<Speaker[]> {
    return this.http.get<Speaker[]>(this.apiUrl);
  }

  addSpeaker(speaker: Speaker): Observable<Speaker> {
    return this.http.post<Speaker>(this.apiUrl, speaker);
  }

  updateSpeaker(id: number, speaker: Speaker): Observable<Speaker> {
    return this.http.put<Speaker>(`${this.apiUrl}/${id}`, speaker);
  }

  deleteSpeaker(id: number): Observable<number> {
    return this.http.delete<number>(`${this.apiUrl}/${id}`);
  }
}
