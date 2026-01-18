import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  filterControl = new FormControl('');
  filteredCards:
    | {
        id: string;
        employeeId: string;
        vehicleType: string;
        vehicleNo: string;
        vacantSeats: number;
        time: string;
        pickupPoint: string;
        destination: string;
      }[]
    | undefined;
  cards = [
    {
      id: 'ride_0001',
      employeeId: 'EMP00101',
      vehicleType: 'Bike',
      vehicleNo: 'KL-07-AB-1001',
      vacantSeats: 1,
      time: '09:10',
      pickupPoint: 'Kakkanad',
      destination: 'Infopark',
    },
    {
      id: 'ride_0002',
      employeeId: 'EMP00102',
      vehicleType: 'Car',
      vehicleNo: 'KL-07-CD-2001',
      vacantSeats: 3,
      time: '09:20',
      pickupPoint: 'Palarivattom',
      destination: 'Infopark',
    },
    {
      id: 'ride_0003',
      employeeId: 'EMP00103',
      vehicleType: 'Bike',
      vehicleNo: 'KL-07-EF-1002',
      vacantSeats: 1,
      time: '09:25',
      pickupPoint: 'Edappally',
      destination: 'Kakkanad',
    },
    {
      id: 'ride_0004',
      employeeId: 'EMP00104',
      vehicleType: 'Car',
      vehicleNo: 'KL-39-GH-2002',
      vacantSeats: 2,
      time: '09:30',
      pickupPoint: 'Aluva',
      destination: 'Technopark',
    },
    {
      id: 'ride_0005',
      employeeId: 'EMP00105',
      vehicleType: 'Bike',
      vehicleNo: 'KL-01-IJ-1003',
      vacantSeats: 1,
      time: '09:35',
      pickupPoint: 'Vyttila',
      destination: 'Infopark Phase 2',
    },
    {
      id: 'ride_0006',
      employeeId: 'EMP00106',
      vehicleType: 'Car',
      vehicleNo: 'KL-03-KL-2003',
      vacantSeats: 4,
      time: '09:40',
      pickupPoint: 'Kaloor',
      destination: 'Infopark',
    },
    {
      id: 'ride_0007',
      employeeId: 'EMP00107',
      vehicleType: 'Bike',
      vehicleNo: 'KL-08-MN-1004',
      vacantSeats: 1,
      time: '09:45',
      pickupPoint: 'Thrippunithura',
      destination: 'Kakkanad',
    },
    {
      id: 'ride_0008',
      employeeId: 'EMP00108',
      vehicleType: 'Car',
      vehicleNo: 'KL-07-OP-2004',
      vacantSeats: 1,
      time: '09:50',
      pickupPoint: 'Kalamassery',
      destination: 'Infopark',
    },
    {
      id: 'ride_0009',
      employeeId: 'EMP00109',
      vehicleType: 'Bike',
      vehicleNo: 'KL-05-QR-1005',
      vacantSeats: 1,
      time: '10:00',
      pickupPoint: 'Fort Kochi',
      destination: 'Marine Drive',
    },
    {
      id: 'ride_0010',
      employeeId: 'EMP00110',
      vehicleType: 'Car',
      vehicleNo: 'KL-07-ST-2005',
      vacantSeats: 2,
      time: '10:05',
      pickupPoint: 'MG Road',
      destination: 'Infopark Phase 2',
    },
  ];

  ngOnInit() {
    this.filteredCards = this.cards;
    this.filterControl.valueChanges.pipe(debounceTime(500)).subscribe((value) => {
      this.filterResultss(value || '');
    });
  }
  filterResultss(text: string) {
    this.filteredCards = this.cards.filter((card) => {
      return card.vehicleType.toLowerCase().includes(text.toLowerCase());
    });
  }
}
