import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Buildpizza } from '../buildpizza';
import { Ingredients } from '../ingredients';
import { Router } from '@angular/router';

@Component({
  selector: 'app-build',
  imports: [CommonModule],
  templateUrl: './build.html',
  styleUrl: './build.css',
})
export class Build {
  ingredients: any[] = [];

  constructor(
    private ingredientService: Ingredients,
    private buildService: Buildpizza,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    this.ingredientService.getIngredients().subscribe((res: any) => {
      if (res) {
        this.ingredients = res.data;
        this.cdr.detectChanges();
      }
    });
  }

  toggle(item: any) {
    this.buildService.toggle(item);
  }

  isSelected(id: number) {
    return this.buildService.isSelected(id);
  }

  total() {
    return this.buildService.getIngredientsTotal();
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }
}
