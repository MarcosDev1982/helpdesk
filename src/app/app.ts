import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {Nav} from './components/nav/nav';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatButtonModule, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('helpdesk');
}
