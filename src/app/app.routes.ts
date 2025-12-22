import { Routes } from '@angular/router';
import { Nav } from './components/nav/nav';
import { Home } from './components/home/home';
import { TecnicosList } from './components/tecnicos/tecnicos-list/tecnicos-list';

export const routes: Routes = [
    {path:'', 
        component: Nav, children:[
    {
        path:"home",
        component: Home
    },
    {
        path: 'tecnicos',
        component: TecnicosList
    }
        ]
    },
   
];
