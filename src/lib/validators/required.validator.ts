import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { ErrMess } from '../constants/constant';

export function RequiredValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    console.log(value);

    if (value === null || value === undefined) {
      return { required: true, mess: ErrMess.INVALID_REQUIRED };
    }
    return null;
  };
}
