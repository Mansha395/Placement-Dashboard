import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Routes } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Dashboard } from "./dashboard/dashboard";
import { Footer } from './footer/footer';
@Component({
  selector: 'app-root',
  imports: [Navbar, Dashboard,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Project');
}
