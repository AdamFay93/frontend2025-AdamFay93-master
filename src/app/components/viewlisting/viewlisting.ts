import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ListingInterface } from '../../interfaces/listing';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-viewlisting',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './viewlisting.html',
  styleUrls: ['./viewlisting.scss']
})
export class Viewlisting implements OnInit {
  listings: ListingInterface[] = [];
  constructor(private http: HttpClient, private authService: AuthService) {}
  userId: string | null = null;
  ngOnInit(){
    this.userId = this.authService.getUserId();
    console.log(this.userId);
  }
  onSubmit() {
    //event.preventDefault(); //was using this to stop page refresh but the page doesnt refresh if no form is submitted
    this.http.get<ListingInterface[]>(`http://localhost:3002/api/listing`)
      .subscribe({
        next: (listings) => 
          {console.log('listings recieved successfully', listings);
        this.listings = listings;
        },
        error: (error) => console.error('Error fetching listings', error)
      });
  }
  deleteListing(id: number) {
    console.log('Deleting id:', id);
  if (!confirm('Are you sure you want to delete this listing?')) {
    return;
  }

  this.http.delete(`http://localhost:3002/api/listing/${id}`)
    .subscribe({
      next: () => {
        console.log('Listing deleted successfully');
        this.listings = this.listings.filter(listing => listing._id !== id);
      },
      error: (err) => console.error('Error deleting listing', err)
    });
}
}
