import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChapterTitle } from './chapter-title';
import { Booking } from './booking/booking';
import { ToastModule } from 'primeng/toast';


@Component({
  imports: [ChapterTitle, Booking, ToastModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}
