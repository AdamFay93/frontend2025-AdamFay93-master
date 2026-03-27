import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './user.html',
  styleUrls: ['./user.scss']
})
export class User implements OnInit {
  yourForm!: FormGroup;
  constructor(private http: HttpClient){}
  ngOnInit(){
    this.yourForm = new FormGroup({
      username: new FormControl(''),
      email: new FormControl(''),
      password: new FormControl('')
    });
  }
  onSubmit() {
    console.log(this.yourForm.value);
    this.http.post('http://localhost:3002/api/user', this.yourForm.value)
      .subscribe({
        next: (response) => console.log('User created successfully', response),
        error: (error) => console.error('Error creating user', error)
      }); 
  }
}
