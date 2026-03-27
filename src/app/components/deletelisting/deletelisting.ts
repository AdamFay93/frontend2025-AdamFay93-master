import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-updatelisting',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './deletelisting.html',
  styleUrls: ['./deletelisting.scss']
})
export class Deletelisting implements OnInit {
  yourForm!: FormGroup;
  constructor(private http: HttpClient){}
  ngOnInit(){
    this.yourForm = new FormGroup({
      listingid: new FormControl(''),
    });
  }
  onSubmit() {
    console.log(this.yourForm.value);
    const listingid = this.yourForm.get('listingid')?.value;
    console.log(listingid);
    const body = this.yourForm.value;
    delete body.listingid;
    this.http.delete(`http://localhost:3002/api/listing/${listingid}`)
      .subscribe({
        next: (response) => console.log('Listing deleted successfully', response),
        error: (error) => console.error('Error deleting listing', error)
      }); 
  }
}
