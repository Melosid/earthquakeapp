import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component } from '@angular/core';

@Component({
  selector: 'app-drawer',
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
  animations: [
    trigger('slideInOut', [
      state('in', style({ transform: 'translateX(0%)' })),
      state('out', style({ transform: 'translateX(calc(-100% + 32px))' })),
      transition('in <=> out', animate('300ms ease-in-out'))
    ])
  ]
})
export class DrawerComponent {
  isDrawerOpen = true;

  toggleDrawer() {
    this.isDrawerOpen = !this.isDrawerOpen;
  }

  get drawerState() {
    return this.isDrawerOpen ? 'in' : 'out';
  }
}
