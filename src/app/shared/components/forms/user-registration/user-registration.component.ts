import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormControlName, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {
[x: string]: any;

  @Input() userRegistrationForm !: FormGroup;
  constructor() { }

  ngOnInit(): void {
    this.userRegistrationForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern('^[a-zA-Z][a-zA-Z0-9_]*$')]),
      email: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')])
    })
  }



  onRegister() {
    console.log(this.userRegistrationForm);
    console.log(this.userRegistrationForm.value);
  }

  get control() {
    return this.userRegistrationForm.controls;
  }



}
