import { Component } from '@angular/core';
import { FormControl, FormGroup,} from '@angular/forms';
import { UsersService } from 'src/app/services/users.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  alerta:boolean = false;
  msg: any = '';
  formRegister: FormGroup;
  pass: string = '';

  
  constructor(private usersService: UsersService){
    this.formRegister = new FormGroup({
      correo: new FormControl(),
      password: new FormControl(),
      usuario: new FormControl()
    });
  }
  onSubmit(){
    //comparar la contraseña
  if (this.formRegister.value.correo == null || this.formRegister.value.usuario == null || this.formRegister.value.password == null) {
    this.alerta = true;
    this.msg = "Por favor rellena todos los campos";
  }
  //  else  if (this.formRegister.value.password) {}
   else{
    this.usersService.register(this.formRegister.value)
    .then(response=>{
      alert('GRACIAS POR REGISTRARTE!! AHORA PUEDES INICIAR SESION')
    })
    .catch(error=>{
      this.alerta = true;
      this.msg = "Por favor revisa los datos ingresados"
    })
  }
  }
}
