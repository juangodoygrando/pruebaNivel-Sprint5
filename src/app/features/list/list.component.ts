import { Component } from '@angular/core';
import { countries } from '../../../data/data';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.component.html',

})
export class ListComponent {
  private countryData = countries;

  public country() {
    return this.countryData;
  }
}
