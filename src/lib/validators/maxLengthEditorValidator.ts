import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { CommonValue, Regex } from '../constants/constant';
// kiểm tra FormControl dạng html có length ( ko tính thẻ html )
// @maxLength - giá trị nhỏ nhất control có thể nhận
export function MaxLengthTextValidator(maxLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    let value = control.value === null ? null : control.value.replace(Regex.HTML_CHAR, '');
    const isValid = CommonValue.NULL_VALUES.includes(control.value) || value.length <= maxLength;
    return isValid ? null : { maxLength: true, mess: "Giá trị vượt quá " + maxLength + " ký tự"};
  };
}
