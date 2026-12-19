import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { single } from 'rxjs';
import { countriesArr } from 'src/app/shared/consts/countriesArr';
import { EmpIdValidator } from 'src/app/shared/validators/empIdValidator';

@Component({
  selector: 'app-signup2',
  templateUrl: './signup2.component.html',
  styleUrls: ['./signup2.component.scss']
})
export class Signup2Component implements OnInit {

  signupForm !: FormGroup;
  genderArr: Array<string> = ["Male", "Female", "Other"];
  countriesArr: Array<string> = countriesArr;
  constructor() { }

  ngOnInit(): void {
    this.createSignupForm();
    this.checkboxHandler();
    this.permanentAddressHandler();
  }

  createSignupForm() {
    this.signupForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.minLength(5), Validators.maxLength(15), Validators.pattern('^[a-zA-Z][a-zA-Z0-9_]*$')]),
      email: new FormControl(null, [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
      empId: new FormControl(null, [Validators.required, EmpIdValidator.isEmpIdValid]),
      gender: new FormControl("Male"),
      skills: new FormArray([new FormControl(null, [Validators.required])]),
      address: new FormGroup({
        current: new FormGroup({
          country: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required])
        }),
        permanent: new FormGroup({
          country: new FormControl(null, [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required])
        })
      }),
      isAddressSame: new FormControl({ value: false, disabled: true })

    })
  }

  checkboxHandler() {
    let currentAdd = this.signupForm.get('address')?.get('current')
    let isAddressSame = this.signupForm.get('isAddressSame')

    currentAdd?.valueChanges
      .subscribe(res => {
        if (currentAdd?.valid) {
          isAddressSame?.enable();
        } else {
          isAddressSame?.reset();
          isAddressSame?.disable();
        }
      })
  }

  permanentAddressHandler() {
    let isAddressSame = this.signupForm.get('isAddressSame')
    let permanentAddress = this.signupForm.get('address')?.get('permanent')
    let currentAddress = this.signupForm.get('address')?.get('current')

    isAddressSame?.valueChanges
      .subscribe(res => {
        if (res) {
          const currAddValue = currentAddress?.value;
          permanentAddress?.patchValue(currAddValue);
          permanentAddress?.disable();
        } else {
          permanentAddress?.reset();
          permanentAddress?.enable();
        }
      })

  }

  onSkillRemove(i: number) {
    this.skillArr.removeAt(i);
  }

  onSkillAdd() {
    if (this.skillArr.valid && this.skillArr.length < 5) {
      this.skillArr.push(new FormControl(null, [Validators.required]))
    }
  }


  get control() {
    return this.signupForm.controls;
  }

  get skillArr() {
    return this.signupForm.get("skills") as FormArray;
  }

  onSignup() {
    this.signupForm.reset();
  }

}
