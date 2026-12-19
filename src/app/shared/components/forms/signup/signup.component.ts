import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { subscribeOn } from 'rxjs';
import { countriesArr } from 'src/app/shared/consts/countriesArr';
import { EmpIdValidator } from 'src/app/shared/validators/empIdValidator';
import { isatty } from 'tty';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {

  @Input() signupForm !: FormGroup;
  genderArr: Array<string> = ['Male', 'Female', 'Other'];
  countriesArr: Array<string> = countriesArr;

  constructor() { }

  ngOnInit(): void {
    this.createSignupForm();
    this.checkboxHandler();
    this.permanentAddressHandler();
  }

  createSignupForm() {
    this.signupForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern("^[a-zA-Z][a-zA-Z0-9_]*$")]),
      email: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      empId: new FormControl(null, [Validators.required, EmpIdValidator.isEmpIdValid]),
      gender: new FormControl('Male'),
      skills: new FormArray([new FormControl(null, [Validators.required])]),
      address: new FormGroup({
        current: new FormGroup({
          country: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required]),
        }),
        permanent: new FormGroup({
          country: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required]),
        })
      }),
      isAddressSame: new FormControl({ value: false, disabled: true })
    })
  }

  checkboxHandler() {

    let currentAddress = this.signupForm.get('address')?.get('current');
    let isAddressSame = this.signupForm.get('isAddressSame');
    currentAddress?.valueChanges
      .subscribe((res) => {
        if (currentAddress?.valid) {
          isAddressSame?.enable();
        } else {
          isAddressSame?.reset();
          isAddressSame?.disable();
        }
      })
  }

  permanentAddressHandler() {
    let isAddressSame = this.signupForm.get('isAddressSame');
    let currentAdd = this.signupForm.get('address')?.get('current');
    let permanentAddress = this.signupForm.get('address')?.get('permanent');

    isAddressSame?.valueChanges
      .subscribe(res => {
        if (res) {
          const currentValue = currentAdd?.value;
          permanentAddress?.patchValue(currentValue);
          permanentAddress?.disable();
        } else {
          permanentAddress?.reset()
          permanentAddress?.enable();
        }
      })
  }

  onSkillAdd() {
    if (this.skillsArr.valid && this.skillsArr.value < 5) {
      this.skillsArr.push(new FormControl(null, Validators.required));
    }
  }
  onSkillDelete(i: number) {
    this.skillsArr.removeAt(i);
  }

  get control() {
    return this.signupForm.controls;
  }

  get skillsArr() {
    return this.signupForm.get('skills') as FormArray;
  }

  onSignup() {
    this.signupForm.reset();
    console.log(this.signupForm)
    console.log(this.signupForm.value);
  }



}
