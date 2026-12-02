import { Component } from '@angular/core';
import Place from 'src/app/interfaces/place.interface';
import { RecetarioService } from 'src/app/services/recetario.service';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  publicar: Place[];

  constructor(private recetarioService: RecetarioService){
    this.publicar = [{
      title: 'Prueba de sitio',
      ingredients: '321',
      process: '-3',
      autor: 'NN',
      category:'opcional',
      public: '',
      description: 'comentario'
    }]
  }

  ngOnInit(): void{
    this.recetarioService.getRecetas().subscribe(z=>{
      this.publicar = z.filter((x)=>x.public == 'Publicar')
    });
  }
}
