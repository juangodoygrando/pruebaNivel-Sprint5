import { Component, computed, inject, signal } from '@angular/core';
import { countries } from '../../../data/data';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
})
export class CardComponent {
  countryData = countries;

  route = inject(ActivatedRoute);

  country = signal<string | null>(null);

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.country.set(params.get('countryId'));
    });
  }

  selectedCountry = computed(() =>
    this.countryData.find(
      (b) => b.id === this.country() && this.country() !== null,
    ),
  );
  
  router = inject(Router);

  goToList() {
    this.router.navigate(['/country']);
  }
}
