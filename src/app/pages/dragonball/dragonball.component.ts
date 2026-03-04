import { NgClass } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

interface ICharacter {
   id: number;
   name: string;
   power: number;
}

@Component({
  selector: 'app-dragonball',
  imports: [NgClass],
  templateUrl: './dragonball.component.html',
  styleUrl: './dragonball.component.css'
})
export class DragonballComponent {
  name = signal('Gohan');
  power = signal('100');

  characters = signal<ICharacter[]>([
    { id: 1, name: 'Goku', power: 12000 },
    { id: 2, name: 'Vegeta', power: 8500 },
    { id: 3, name: 'Gohan', power: 7000 },
    { id: 4, name: 'Frieza', power: 15000 },
    { id: 5, name: 'Cell', power: 9000 },
    { id: 6, name: 'Majin Buu', power: 11000 },
    { id: 7, name: 'Trunks', power: 6000 },
    { id: 8, name: 'Piccolo', power: 4000 },
  ]);

  public addCharacter(){
    if (!this.name() || !this.power()) {
      alert('Please enter both name and power.');
      return;
    }
    const newCharacter: ICharacter = {
      id: this.characters().length + 1,
      name: this.name(),
      power: parseInt(this.power())
    };
    this.characters.update(characters => [...characters, newCharacter]);
  }

  powerClasses = computed(() => {
    return this.characters().map(character => {
      if (character.power > 10000) {
        return 'high-power';
      } else if (character.power > 5000) {
        return 'medium-power';
      } else {
        return 'low-power';
      }
    });
  });
}
