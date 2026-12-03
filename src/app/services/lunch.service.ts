import { Injectable } from '@angular/core';
import { Firestore, collectionData } from '@angular/fire/firestore';
import Food from '../interfaces/food.interface';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LunchService {

  constructor(private firestore: Firestore) { }


  addLunch(lunch: Food){
    const lunchRef = collection(this.firestore,'lunch');
    return addDoc(lunchRef, lunch);
  }

  editLunch(editInfoLunch: string, lunch:any){
     const lunchRef = doc(this.firestore,`lunch/${editInfoLunch}`);
     return updateDoc(lunchRef,lunch);
  }

  getLunch():Observable<Food[]>{
    const lunchRef = collection(this.firestore,'lunch');
    return collectionData(lunchRef,{idField:'id'}) as Observable<Food[]>;
  }

  deleteLunch(lunch: Food){
    const lunchRef = doc(this.firestore,`lunch/${lunch.id}`);
    return deleteDoc(lunchRef);
  }


}
