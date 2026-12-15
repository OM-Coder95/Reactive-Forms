import { AbstractControl, ValidationErrors } from "@angular/forms";


export class EmpIdValidator {
    static isEmpIdValid(control: AbstractControl): null | ValidationErrors {
        let val: string = control.value as string;

        if (!val) {
            return null;
        }

        let regExp = /^[A-Z]\d{3}$/  // E123

        const isValid = regExp.test(val);

        if (isValid) {
            return null;
        } else {
            return {
                invalidEmpId: 'Invalid Emp Id (E123)'
            }
        }

    }
}