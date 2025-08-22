import { Component } from '@angular/core';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  onSignUp() {
    if (this.name && this.email && this.password) {
      console.log('Name:', this.name);
      console.log('Email:', this.email);
      console.log('Password:', this.password);
      alert(`Signed up as ${this.name}`);
    } else {
      alert('Please fill all fields!');
    }
  }
}
