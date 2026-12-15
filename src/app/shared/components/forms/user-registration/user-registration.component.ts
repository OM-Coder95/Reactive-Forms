
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { countriesArr } from 'src/app/shared/consts/registration';
import { EmpIdValidator } from 'src/app/shared/validators/empIdValidator';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.scss']
})
export class UserRegistrationComponent implements OnInit {

  countriesArr: Array<string> = countriesArr;
  userRegistrationForm !: FormGroup;

  genderArr: Array<string> = ['Male', 'Female', 'Other']

  constructor() { }

  ngOnInit(): void {
    this.createUserRegistrationForm()
    this.isAddressSameHandler();
    this.handlePermanentAddress();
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
      address: new FormGroup({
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
      }),
      isAddressSame: new FormControl({
        value: false, disabled: true
      })
    })
  }

  onRegister() {
    if (this.userRegistrationForm.valid) {
      console.log(this.userRegistrationForm);
      console.log(this.userRegistrationForm.value);
      console.log(this.userRegistrationForm.getRawValue());
      this.userRegistrationForm.reset();
    }
  }

  get control() {
    return this.userRegistrationForm.controls;
  }



}
