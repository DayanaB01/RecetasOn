import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {

  constructor( ){}

  options= [{titulo:'Desayunos', imagen:'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {titulo:'Almuerzos',imagen:'https://images.pexels.com/photos/262959/pexels-photo-262959.jpeg?auto=compress&cs=tinysrgb&w=600'},
    {titulo:'Cenas',imagen: 'https://images.pexels.com/photos/29699526/pexels-photo-29699526.jpeg'},
    {titulo:'Postres',imagen: 'https://images.pexels.com/photos/1055271/pexels-photo-1055271.jpeg'},
    {titulo:'Saludables',imagen:'https://images.pexels.com/photos/1128678/pexels-photo-1128678.jpeg?auto=compress&cs=tinysrgb&w=600'}];

  ngOnInit(): void{
    
  }

}
