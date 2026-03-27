import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-updatelisting',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './updatelisting.html',
  styleUrls: ['./updatelisting.scss']
})
export class Updatelisting implements OnInit {
  yourForm!: FormGroup;
  constructor(private http: HttpClient){}
  ngOnInit(){
    this.yourForm = new FormGroup({
      listingid: new FormControl(''),
      title: new FormControl(''),
      description: new FormControl(''),
      price: new FormControl(''),
      image : new FormControl(''),
      posterid : new FormControl('')
    });
  }
  onSubmit() { //be warned, errors will show up when sending, but so long as in the error you see response 200 ok, then the update succeeded, its just a problem with headers
    console.log(this.yourForm.value);
    const listingid = this.yourForm.get('listingid')?.value;
    console.log(listingid);
    const body = this.yourForm.value;
    delete body.listingid;
    this.http.put(`http://localhost:3002/api/listing/${listingid}`, body)
      .subscribe({
        next: (response) => console.log('Listing updated successfully', response),
        error: (error) => console.error('Error updating listing', error)
      }); 
  }
}
