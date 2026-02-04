import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { NgFor, NgIf, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { SearchApi, SearchFilters } from '../../services/search';
import { SiteItem } from '../../data/site-index';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-busqueda',
  standalone: true,
  imports: [
    RouterModule,
    FormsModule,
    NgFor,
    NgIf,
    AsyncPipe,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatProgressBarModule
  ],
  templateUrl: './busqueda.html',
  styleUrl: './busqueda.css',
})
export class Busqueda {

  query = '';

  filters: SearchFilters = {
    type: 'todos',
    section: 'todas',
  };

  sections: string[] = [];

  results$!: Observable<SiteItem[]>;

  constructor(private route: ActivatedRoute, private api: SearchApi) {
    this.sections = this.api.getSections();

    this.route.queryParamMap.subscribe(params => {

      const q = params.get('q') ?? '';
      this.query = q;

      this.doSearch();
    });
  }
  doSearch(): void {
    this.results$ = this.api.search(this.query, this.filters);
  }

  clear(): void {
    this.query = '';
    this.filters = { type: 'todos', section: ' todas' };
    this.doSearch();
  }
}