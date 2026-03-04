import { Component } from "@angular/core";

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  name: string = 'Ironman';
  age: number = 45;
  get capitalizedName(): string {
    return this.name.toUpperCase();
  }

  // this changes the name and age of the hero
  handleClick() {
    this.name = 'Spiderman';
    this.age = 30;
  }

}
