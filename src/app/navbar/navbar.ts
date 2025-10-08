import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
 onSearch(value: string): void {
    console.log('Search input:', value);
    // You can navigate or trigger a modal here
  }

  onProfileClick(): void {
    console.log('Profile clicked');
    // You can show user profile or navigate
  }
}

