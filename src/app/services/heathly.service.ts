import { Injectable } from '@angular/core';
import { Firestore, collectionData } from '@angular/fire/firestore';
import Food from '../interfaces/food.interface';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HeathlyService {

  constructor(private firestore: Firestore) { }


  addHeathly(heathly: Food){
    const heathlyRef = collection(this.firestore,'heathly');
    return addDoc(heathlyRef, heathly);
  }

  editHeathly(editInfoBreak: string, heathly:any){
     const heathlyRef = doc(this.firestore,`heathly/${editInfoBreak}`);
     return updateDoc(heathlyRef,heathly);
  }

  getHeathly():Observable<Food[]>{
    const heathlyRef = collection(this.firestore,'heathly');
    return collectionData(heathlyRef,{idField:'id'}) as Observable<Food[]>;
  }

  deleteHeathly(heathly: Food){
    const heathlyRef = doc(this.firestore,`heathly/${heathly.id}`);
    return deleteDoc(heathlyRef);
  }


}
