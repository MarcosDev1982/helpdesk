import { Component, OnInit } from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import { Router, RouterLink } from "@angular/router";
import { MatListModule } from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from "@angular/material/button";
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';





@Component({
  selector: 'app-nav',
  imports: [
    MatSidenavModule,
    RouterLink,
    MatListModule, 
    MatIconModule,
    MatButtonModule,
    RouterOutlet,
    Header,
  
  ],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})


export class Nav implements OnInit {
  
  constructor(private router: Router){}
    
  ngOnInit(): void{
      this.router.navigate(['home'])
  }


}
