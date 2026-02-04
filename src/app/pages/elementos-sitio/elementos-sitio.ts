import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-elementos-sitio',
  standalone: true,
  imports: [
    MatTabsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    MatDividerModule,
    MatProgressBarModule,
    MatChipsModule,
    NgFor
  ],
  templateUrl: './elementos-sitio.html',
  styleUrls: ['./elementos-sitio.css']
})
export class ElementosSitio {
  colors = [
    { name: 'Primary', hex: '#673ab7', class: 'bg-primary' },
    { name: 'Accent', hex: '#ffd740', class: 'bg-accent' },
    { name: 'Warn', hex: '#f44336', class: 'bg-warn' }
  ];
}