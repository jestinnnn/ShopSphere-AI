import { Component } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.html',
  styleUrls: ['./search.css'],
})
export class Search {
  result: any = null;
  objectKeys = Object.keys;

  constructor() {
    this.result = history.state?.result || null;
  }
}
