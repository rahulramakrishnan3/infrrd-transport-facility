import { Component } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-ride-booking',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './ride-booking.html',
  styleUrl: './ride-booking.css',
})
export class RideBooking {
  items = [
    {
      pickupPoint: 'Palarivattom',
      destination: 'Infopark',
      id: 1,
    },
    {
      pickupPoint: 'Infopark',
      destination: 'Palarivattom',
      id: 2,
    },
  ];

  bookingForm = new FormGroup({
    pickupLocation: new FormControl('', Validators.required),
    dropLocation: new FormControl('', Validators.required),
    time: new FormControl(new Date(), Validators.required),
  });
  onSubmit() {
    if (this.bookingForm.valid) {
      console.log('Form Submitted!', this.bookingForm.value);
      this.bookingForm.reset();
    } else {
      console.log('Form is invalid');
    }
  }
}
