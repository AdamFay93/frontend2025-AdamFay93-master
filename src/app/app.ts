import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { User } from './components/user/user';
import { ListingComponent } from './components/listing/listing';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, User, ListingComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ProjectAngular');
}
