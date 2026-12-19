
import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { countriesArr } from 'src/app/shared/consts/countriesArr';
import { EmpIdValidator } from 'src/app/shared/validators/empIdValidator';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {

  countriesArr: Array<string> = countriesArr;
  userRegistrationForm !: FormGroup;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;


  genderArr: Array<string> = ['Male', 'Female', 'Other']

  constructor() { }

  ngOnInit(): void {
    this.createUserRegistrationForm()
    this.isAddressSameHandler();
    this.handlePermanentAddress();
    this.confirmPasswordHandler();
    this.validateConfirmPassword();
  }

  handlePermanentAddress() {
    const isAddressSameControl = this.userRegistrationForm.get('isAddressSame');
    const currentAddress = this.userRegistrationForm.get('address')?.get('current');
    const permanentAddress = this.userRegistrationForm.get('address')?.get('permanent');
    isAddressSameControl?.valueChanges
      .subscribe(res => {
        if (res) {
          const currentAddressValue = currentAddress?.value;
          permanentAddress?.patchValue(currentAddressValue);
          permanentAddress?.disable();
        } else {
          permanentAddress?.reset();
          permanentAddress?.enable();
        }
      })
  }

  isAddressSameHandler() {
    const currentAddress = this.userRegistrationForm.get('address')?.get('current')
    currentAddress?.valueChanges
      .subscribe(res => {
        console.log("Is Valid", currentAddress.valid);
        if (currentAddress.valid) {
          this.userRegistrationForm.get('isAddressSame')?.enable();
        } else {
          this.userRegistrationForm.get("isAddressSame")?.reset();
          this.userRegistrationForm.get("isAddressSame")?.disable();
        }
      })
  }

  createUserRegistrationForm() {
    this.userRegistrationForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern('^[a-zA-Z][a-zA-Z0-9_]*$')]),
      email: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      empId: new FormControl(null, [Validators.required, EmpIdValidator.isEmpIdValid]),
      gender: new FormControl('Male'),
      skills: new FormArray([new FormControl(null, Validators.required)]),
      address: this.getAddressGroup(),
      isAddressSame: new FormControl({
        value: false, disabled: true
      }),
      dependents: this.getDependentsArray(),
      password: new FormControl(null, [Validators.required, Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
      confirmPassword: new FormControl({ value: null, disabled: true })
    })
  }

  onSkillAdd() {
    if (this.skillsArr.valid && this.skillsArr.length < 5) {
      let skillControl = new FormControl(null, Validators.required);
      this.skillsArr.push(skillControl);
    }
  }

  onSkillRemove(i: number) {
    this.skillsArr.removeAt(i)
  }


  onDependentAdd() {
    if (this.dependentsArr.valid && this.dependentsArr.length < 3) {
      let group = new FormGroup({
        fullName: new FormControl(null, [Validators.required]),
        relationship: new FormControl(null, [Validators.required]),
        cityzenship: new FormControl('India'),
        isTravelingWithYou: new FormControl(false),
      })
      this.dependentsArr.push(group);
    }
  }

  removeDependent(i: number) {
    this.dependentsArr.removeAt(i);
  }



  getAddressGroup(): FormGroup {
    return new FormGroup({
      current: new FormGroup({
        city: new FormControl(null, Validators.required),
        state: new FormControl(null, Validators.required),
        country: new FormControl(null, Validators.required),
        pincode: new FormControl(null, Validators.required)
      }),
      permanent: new FormGroup({
        city: new FormControl(null, Validators.required),
        state: new FormControl(null, Validators.required),
        country: new FormControl(null, Validators.required),
        pincode: new FormControl(null, Validators.required)
      })
    })
  }

  getDependentsArray(): FormArray {
    return new FormArray([new FormGroup({
      fullName: new FormControl(null, [Validators.required]),
      relationship: new FormControl(null, [Validators.required]),
      cityzenship: new FormControl('India'),
      isTravelingWithYou: new FormControl(false),
    })])
  }

  confirmPasswordHandler() {
    const passwordControl = this.userRegistrationForm.get('password')
    const confirmPasswordControl = this.userRegistrationForm.get('confirmPassword');

    passwordControl?.valueChanges
      .subscribe((val) => {
        console.log(passwordControl.valid)
        if (passwordControl.valid) {
          confirmPasswordControl?.enable();
        } else {
          confirmPasswordControl?.reset();
          confirmPasswordControl?.disable();
        }
      })
  }

  validateConfirmPassword() {
    const password = this.userRegistrationForm.get('password');
    const confirmPassword = this.userRegistrationForm.get('confirmPassword');

    confirmPassword?.valueChanges
      .subscribe(val => {
        if (val !== password?.value) {
          confirmPassword.setErrors({
            passwordMissMatch: 'Password and Confirm Password do not match.'
          })
        } else {
          confirmPassword?.setErrors(null);
        }
      })
  }

  onPasswordToggle() {
    this.showPassword = !this.showPassword;
  }

  onConfirmPasswordToggle() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }



  get control() {
    return this.userRegistrationForm.controls;
  }

  get skillsArr() {
    return this.userRegistrationForm.get('skills') as FormArray;
  }

  get dependentsArr() {
    return this.userRegistrationForm.get('dependents') as FormArray
  }

  get passwordRequirements() {
    const password = this.userRegistrationForm.get('password')?.value || '';

    return [
      { message: 'At least one uppercase letter (A-Z)', valid: /[A-Z]/.test(password) },
      { message: 'At least one lowercase letter (a-z)', valid: /[a-z]/.test(password) },
      { message: 'At least one number (0-9)', valid: /[0-9]/.test(password) },
      { message: 'At least one special character (@$!%*?&)', valid: /[@$!%*?&]/.test(password) },
      { message: 'Minimum 8 characters', valid: password.length >= 8 }
    ];
  }

  get isPasswordValid(): boolean {
    return this.passwordRequirements.every(item => item.valid);
  }

  onRegister() {
    if (this.userRegistrationForm.valid) {
      console.log(this.userRegistrationForm);
      console.log(this.userRegistrationForm.value);
      console.log(this.userRegistrationForm.getRawValue());
      this.userRegistrationForm.reset();
    }
  }

}
