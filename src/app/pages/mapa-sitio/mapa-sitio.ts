import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-mapa-sitio',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatExpansionModule,
    MatIconModule,
    MatCardModule,
    MatButtonModule,
    MatDividerModule,
    MatListModule
  ],
  templateUrl: './mapa-sitio.html',
  styleUrls: ['./mapa-sitio.css']
})
export class MapaSitio {
  siteMapData = [
    {
      section: 'Inicio',
      icon: 'home',
      links: [
        { label: 'Dashboard Principal', path: '/inicio' },
        { label: 'Bienvenida', path: '/inicio#welcome' }
      ]
    },
    {
      section: 'Elementos del Sitio',
      icon: 'widgets',
      links: [
        { label: 'Guía de Estilos', path: '/elementos' },
        { label: 'Componentes UI', path: '/elementos' }
      ]
    },
    {
      section: 'Navegación',
      icon: 'explore',
      links: [
        { label: 'Menú Responsivo', path: '/menu' },
        { label: 'Breadcrumbs', path: '/breadcrumbs' }
      ]
    },
    {
      section: 'Utilidades',
      icon: 'build',
      links: [
        { label: 'Búsqueda Avanzada', path: '/busqueda' },
        { label: 'Mapa del Sitio', path: '/mapa-sitio' }
      ]
    }
  ];
}