import { Component } from '@angular/core';

@Component({
  selector: 'app-alert-table',
  templateUrl: './alert-table.component.html',
  styleUrl: './alert-table.component.scss'
})
export class AlertTableComponent {
  displayedColumns: string[] = ['name', 'alert', 'date', 'magnitude', 'place'];
  public dataSource = [{ name: 'M 6.6 - Scotia Sea', alter: 'green', date: '2025-06-01', magnitude: '6.6', place: 'Scotia Sea' }];
}
