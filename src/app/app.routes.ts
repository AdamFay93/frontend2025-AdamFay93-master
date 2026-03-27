import { Routes } from '@angular/router';
import { ListingComponent } from './components/listing/listing';
import { Home } from './home/home';
import { Updatelisting } from './components/updatelisting/updatelisting';
import { Viewlisting } from './components/viewlisting/viewlisting';
import { Deletelisting } from './components/deletelisting/deletelisting';
import { Login } from './components/login/login';

export const routes: Routes = [
    {path : '', component : Home},
    {path: 'login', component : Login},
    {path: 'createlisting', component : ListingComponent},
    {path: 'updatelisting', component : Updatelisting},
    {path: 'viewlistings', component : Viewlisting},
    {path: 'deletelisting', component : Deletelisting}
    ];
