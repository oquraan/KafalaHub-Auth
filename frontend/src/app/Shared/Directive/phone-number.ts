import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[appPhoneNumber]',
})
export class PhoneNumber {


  @HostListener('keydown', ['$event'])
  onkeyDown(event: KeyboardEvent) {
    const isEnglishLetter = /^[0-9]$/.test(event.key);
    const allowedKeys = ['Backspace', 'Tab', 'ArrowLeft', 'ArrowRight', 'Delete'];
    const isControlKey = (event.ctrlKey || event.metaKey) && ['a', 'c', 'v', 'x', 'z'].includes(event.key.toLowerCase());

    if (!isEnglishLetter && !allowedKeys.includes(event.key) && !isControlKey) {
      event.preventDefault();
    }


  }



  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const pastedText = event.clipboardData?.getData('text') || '';
    // const isEnglishText = /^[a-zA-Z@.,\-_0-9 ]*$/.test(pastedText);
    const cleanedText = pastedText.replace(/[^0-9]/g, '');
    if (cleanedText === pastedText) {
      return;
    }


    event.preventDefault();
    const inputElement = event.target as HTMLInputElement;
    inputElement.value = inputElement.value + cleanedText;


  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/[^0-9]/g, '');

    if (input.value !== cleaned) {
      input.value = cleaned;
    }
  }
}
