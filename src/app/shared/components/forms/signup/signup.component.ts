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
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;

  constructor() { }

  ngOnInit(): void {
    this.createSignupForm();
    this.checkboxHandler();
    this.permanentAddressHandler();
    this.confirmPasswordHandler();
    this.validateConfirmPassword();
  }

  createSignupForm() {
    this.signupForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern("^[a-zA-Z][a-zA-Z0-9_]*$")]),
      email: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      empId: new FormControl(null, [Validators.required, EmpIdValidator.isEmpIdValid]),
      gender: new FormControl('Male'),
      skills: new FormArray([new FormControl(null, [Validators.required])]),
      address: this.getAddress(),
      isAddressSame: new FormControl({ value: false, disabled: true }),
      dependents: this.getDependentsArr(),
      password: new FormControl(null, [Validators.required, Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
      confirmPassword: new FormControl({ value: null, disabled: true })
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

  getAddress() {
    return new FormGroup({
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
    })
  }

  getDependentsArr() {
    return new FormArray([new FormGroup({
      fullName: new FormControl(null, Validators.required),
      relationship: new FormControl(null, Validators.required),
      cityzonship: new FormControl("India"),
      isTravelingWithYou: new FormControl(false)
    })])
  }

  onDependentRemove(i: number) {
    this.dependentsArr.removeAt(i);
  }
  onDependentAdd() {
    if (this.dependentsArr.valid && this.dependentsArr.length < 3) {
      this.dependentsArr.push(new FormGroup({
        fullName: new FormControl(null, Validators.required),
        relationship: new FormControl(null, Validators.required),
        cityzonship: new FormControl("India"),
        isTravelingWithYou: new FormControl(false)
      }))
    }
  }

  togglePassword() {
    this.isPasswordVisible = !this.isPasswordVisible;
  }

  toggleConfirmPassword() {
    this.isConfirmPasswordVisible = !this.isConfirmPasswordVisible;
  }

  confirmPasswordHandler() {
    const passwordControl = this.signupForm.get('password');
    const confirmPasswordControl = this.signupForm.get('confirmPassword');

    passwordControl?.valueChanges
      .subscribe(val => {
        if (passwordControl.invalid) {
          confirmPasswordControl?.disable();
        } else {
          confirmPasswordControl?.reset();
          confirmPasswordControl?.enable();
        }
      })
  }

  validateConfirmPassword() {
    const passwordControl = this.signupForm.get('password');
    const confirmPasswordControl = this.signupForm.get('confirmPassword');

    confirmPasswordControl?.valueChanges
      .subscribe(val => {
        if (val !== passwordControl?.value) {
          confirmPasswordControl?.setErrors({ passwordMissMatch: 'Password and Confrim Password do not match' })
        } else {
          confirmPasswordControl?.setErrors(null)
        }
      })
  }

  get control() {
    return this.signupForm.controls;
  }

  get skillsArr() {
    return this.signupForm.get('skills') as FormArray;
  }

  get dependentsArr() {
    return this.signupForm.get('dependents') as FormArray;
  }

  onSignup() {
    this.signupForm.reset();
    console.log(this.signupForm)
    console.log(this.signupForm.value);
  }



}
