import { Injectable } from '@angular/core';
import { Firestore, collectionData } from '@angular/fire/firestore';
import Food from '../interfaces/food.interface';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DinneerService {

  constructor(private firestore: Firestore) { }


  addDinner(dinner: Food){
    const dinnerRef = collection(this.firestore,'dinner');
    return addDoc(dinnerRef, dinner);
  }

  editDinner(editInfoBreak: string, dinner:any){
     const dinnerRef = doc(this.firestore,`dinner/${editInfoBreak}`);
     return updateDoc(dinnerRef,dinner);
  }

  getDinner():Observable<Food[]>{
    const dinnerRef = collection(this.firestore,'dinner');
    return collectionData(dinnerRef,{idField:'id'}) as Observable<Food[]>;
  }

  deleteDinner(dinner: Food){
    const dinnerRef = doc(this.firestore,`dinner/${dinner.id}`);
    return deleteDoc(dinnerRef);
  }


}
