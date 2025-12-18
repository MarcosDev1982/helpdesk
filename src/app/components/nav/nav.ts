import { Component } from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import { RouterLink } from "@angular/router";
import { MatListModule } from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from "@angular/material/button";


@Component({
  selector: 'app-nav',
  imports: [MatSidenavModule, RouterLink, MatListModule, MatIconModule, MatButtonModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {

}
