import { ChangeDetectorRef, Component } from '@angular/core';
import { Pizza } from '../pizza';
import { Cart } from '../cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  imports: [CommonModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order {
  pizzas: any[] = [];

  constructor(
    private pizzaService: Pizza,
    public cartService: Cart,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.pizzaService.getPizzas().subscribe((res: any) => {
      console.log(res.data);
      if (res) {
        this.pizzas = res.data;
        this.cdr.detectChanges();
      }
    });
  }

  isInCart(id: string) {
    return this.cartService.isInCart(id);
  }

  toggleCart(pizza: any) {
    if (this.cartService.isInCart(pizza.id)) {
      this.cartService.removeFromCart(pizza.id);
    } else {
      this.cartService.addToCart(pizza);
    }
  }
}
