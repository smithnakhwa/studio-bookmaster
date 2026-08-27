import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class Data {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000';

  create(name: string, email: string, date: string, room: number) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/reservations`, {
      name,
      email,
      start: date,
      room,
    });
  }

  getRooms(date: string) {
    return this.http.post<number[]>(this.apiUrl + '/reservations/rooms', { start: date });
  }

  ask(prompt: string) {
    return this.http.post<{ message: string }>(this.apiUrl + '/reservations/ask', {
      prompt,
    });
  }
}
