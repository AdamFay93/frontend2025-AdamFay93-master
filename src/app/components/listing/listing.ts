import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-listing',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './listing.html',
  styleUrls: ['./listing.scss']
})

export class ListingComponent implements OnInit {
  yourForm!: FormGroup;
  constructor(private http: HttpClient, private authService: AuthService){}
  ngOnInit(){
    this.yourForm = new FormGroup({
      title: new FormControl(''),
      description: new FormControl(''),
      price: new FormControl(''),
      image : new FormControl(''),
      posterid : new FormControl({ value: '', disabled: true })
    });
    const userId = this.authService.getUserId();
    if (userId) {
      this.yourForm.patchValue({ posterid: userId });
    }
    else(console.error('User ID not found. User might not be logged in.'));
  }
  onSubmit() {
    const formValue = { ...this.yourForm.getRawValue() }; //this is to include that disabled field from earlier
    console.log(formValue);
    this.http.post('http://localhost:3002/api/listing', formValue)
      .subscribe({
        next: (response) => console.log('Listing created successfully', response),
        error: (error) => console.error('Error creating listing', error)
      }); 
  }
}
/*
export class ListingComponent implements OnInit {
  users: any[] = []; 
  constructor(private listingService: Listingservice) {}
  ngOnInit(): void {
    this.listingService.getListings()
    .subscribe({
      next: (data: any) => {
        this.users = data;
      },
      error: (err) => console.error(err),
    });
  }
}
*/