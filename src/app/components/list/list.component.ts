import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import Place from 'src/app/interfaces/place.interface';
import Food from 'src/app/interfaces/food.interface';

import { PlacesService } from 'src/app/services/places.service';
import { BreakfastService } from 'src/app/services/breakfast.service';
import { DinneerService } from 'src/app/services/dinner.service';
import { LunchService } from 'src/app/services/lunch.service';
import { SweetsService } from 'src/app/services/sweets.service';
import { HeathlyService } from 'src/app/services/heathly.service';

import { NewFormComponent } from '../new-form/new-form.component';
import { EditsRecipeComponent } from '../edits-recipe/edits-recipe.component';
import { RecetarioComponent } from '../recetario/recetario.component';
import { ModalRecetarioComponent } from '../modal-recetario/modal-recetario.component';
import { UsersService } from 'src/app/services/users.service';
import { user } from '@angular/fire/auth';


@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent {
  places: Place[];
  food: Food[];

constructor( 
  private PlacesService: PlacesService, 
  public dialog: MatDialog, 
  private User: UsersService,
  private breakFast: BreakfastService,
  private lunchService: LunchService,
  private dinnerService: DinneerService,
  private sweetService: SweetsService,
  private heathlyService: HeathlyService,
){
  this.places = [{
    title: 'Prueba de sitio',
    ingredients: '321',
    process: '-3',
    autor: 'NN',
    category:'opcional',
    public: '',
    description: 'comentario'
  }];
  this.food =[{
    title: 'Prueba de sitio',
    ingredients: '321',
    process: '-3',
    autor: 'NN',
    category:'opcional',
    public: '',
    description: 'comentario'
  }];
}

//Variables binarias

isBreak: boolean= false;
isDinner: boolean = false;
isLunch: boolean = false;
isSweet: boolean = false;
isHeathly: boolean = false;

userR = this.User.miperfil();

//Obtener recetas solo del usuario logeado
ngOnInit(): void{
  let user = this.User.miperfil();
  this.PlacesService.getPlaces().subscribe(places=>{
   const placesUser = places.filter(x=> x.autor == user?.uid);
    this.places = placesUser;
  })
}

openReceta(){
  this.dialog.open(NewFormComponent,{
    width: '50%'
  });
}

async onClickDelete(place: Place){
  const res = this.PlacesService.deletePlace(place)
  alert("Eliminado con exito")
}

openEdit(recipe: any){
  this.dialog.open(EditsRecipeComponent,{
      data:{
        detalle:recipe, 
      }
  })
}

detalleCompleta(detalle: any){
  this.dialog.open(ModalRecetarioComponent,{
    data:{
      info: detalle,
    },
    width: '50%'
  })
}

breakInfo(){
  this.isBreak = true;
  this.isDinner = false;
  this.isLunch = false;
  this.isHeathly = false;
  this.isSweet = false;
  this.breakFast.getBreak().subscribe(b=>{
    const breakF = b.filter(x=>x.autor == this.userR?.uid || x.autor === null || x.autor == '');
    this.food = breakF;
  })
  console.log(this.userR?.uid, "beak",this.food)
}

lunchInfo(){
  this.isLunch = true;
  this.isBreak = false;
  this.isDinner = false;
  this.isHeathly = false;
  this.isSweet = false;
  this.lunchService.getLunch().subscribe(l=>{
    const lunchF = l.filter(z=>z.autor == this.userR?.uid || z.autor === null || z.autor == '');
    this.food = lunchF;
  })
    console.log(this.userR?.uid, "luch",this.food,"abierto",this.isLunch)
}

dinnerInfo(){
  this.isDinner = true;
  this.isBreak = false;
  this.isLunch = false;
  this.isHeathly = false;
  this.isSweet = false;
  this.dinnerService.getDinner().subscribe(d=>{
    const dinnerF = d.filter(x=>x.autor == this.userR?.uid || x.autor === null || x.autor == '');
    this.food = dinnerF;
  })
    console.log(this.userR?.uid, "dinner", this.food)
}

sweetInfo(){
  this.isSweet = true;
  this.isBreak = false;
  this.isDinner = false;
  this.isLunch = false;
  this.isHeathly = false;
  this.sweetService.getSweets().subscribe(s=>{
    const sweetF = s.filter(x=>x.autor == this.userR?.uid || x.autor === null || x.autor == '');
    //this.food = sweetF;
  })
    console.log(this.userR?.uid, "swee",this.food)
}

heathlyInfo(){
  this.isHeathly = true;
  this.isBreak = false;
  this.isDinner = false;
  this.isLunch = false;
  this.isSweet = false;
  this.heathlyService.getHeathly().subscribe(h=>{
    const heathlyF = h.filter(x=>x.autor == this.userR?.uid || x.autor === null || x.autor == '');
    this.food = heathlyF;
  })
    console.log(this.userR?.uid, "heatly",this.food)
}

}
