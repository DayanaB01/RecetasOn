import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PlacesService } from 'src/app/services/places.service';
import { BreakfastService } from 'src/app/services/breakfast.service';
import { DinneerService } from 'src/app/services/dinner.service';
import { LunchService } from 'src/app/services/lunch.service';
import { SweetsService } from 'src/app/services/sweets.service';
import { HeathlyService } from 'src/app/services/heathly.service';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-new-form',
  templateUrl: './new-form.component.html',
  styleUrls: ['./new-form.component.css']
})
export class NewFormComponent {
//Declaración de variables
    formulario: FormGroup;
    autor: any = "";
    options: [String, String, String, String, String] = ['Desayunos', 'Almuerzos', 'Cenas','Postres','Saludables'];
    option:[String, String] = ['Publicar', 'No publicar'];
    isDisable:boolean = false;
    close:boolean = true;

    constructor(
      private placesService: PlacesService, 
      private userS: UsersService,
      private breakfastService: BreakfastService,
      private lunchService: LunchService,
      private dinnerService: DinneerService,
      private sweetService: SweetsService,
      private heathlyService: HeathlyService,
    ){
     this.formulario = new FormGroup({
      title: new FormControl(),
      ingredients: new FormControl(),
      process: new FormControl(),
      category: new FormControl(),
      autor: new FormControl(),
      public: new FormControl(),
      description: new FormControl()
     })
    }

    ngOnInit(): void{
      //Perfil de usuario en sesion
      const x = this.userS.miperfil();
      this.autor = x?.uid;
    }
    
async enviarReceta(){
  try {
    if (this.formulario.value.category === 'Desayunos') {
      await this.breakfastService.addBreak(this.formulario.value);
    }else if (this.formulario.value.category === 'Almuerzos') {
      await this.lunchService.addLunch(this.formulario.value);
    }else if (this.formulario.value.category === 'Cenas') {
      await this.dinnerService.addDinner(this.formulario.value);
    }else if (this.formulario.value.category === 'Postres') {
      await this.sweetService.addSweet(this.formulario.value);
    }else if (this.formulario.value.category === 'Saludables') {
      await this.heathlyService.addHeathly(this.formulario.value);
    }
  } catch (error) {
    console.error(error)
  }
    //this.formulario.value.autor = this.autor;
      //await this.placesService.addPlace(this.formulario.value)
      //console.log("this: ", this.formulario.value.category)
   }
}
