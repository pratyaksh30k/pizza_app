import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Order } from './order/order';
import { Build } from './build/build';
import { Shoppingcart } from './shoppingcart/shoppingcart';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'order',component:Order},
    {path:'build',component:Build},
    {path:'cart',component:Shoppingcart},
];
