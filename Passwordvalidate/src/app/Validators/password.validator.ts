import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordMatchValidator(
  passwordControlName: string,
  confirmPasswordControlName: string
): ValidatorFn {
  return (FormGroup: AbstractControl): ValidationErrors | null => {
    const passwordControl = FormGroup.get(passwordControlName);
    const confirmPasswordControl = FormGroup.get(confirmPasswordControlName);

    if (!passwordControl || !confirmPasswordControl) {
      return null; //controls not available yet
    }

    //if confirm password is empty,return null(let required validator handle it)
    if (!confirmPasswordControl.value) {
      return null; //
    }
    //check mismtch
    if (passwordControl.value !== confirmPasswordControl.value) {
      confirmPasswordControl.setErrors({ passwordMismatch: true });
    } else {
      //if matched cleaar the error
      if (confirmPasswordControl.hasError('passwordMismatch')) {
        confirmPasswordControl.setErrors(null);
      }
    }
    return null;
  };
}
