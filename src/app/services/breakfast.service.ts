import { Injectable } from '@angular/core';
import { Firestore, collectionData } from '@angular/fire/firestore';
import Food from '../interfaces/food.interface';
import Sweet from '../interfaces/sweet.interface';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { SweetsService } from './sweets.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BreakfastService {

  constructor(private firestore: Firestore) { }


  addBreak(breakFast: Food){
    const breakRef = collection(this.firestore,'breakfast');
    return addDoc(breakRef, breakFast);
  }

  editBreak(editInfoBreak: string, breakfast:any){
     const breakRef = doc(this.firestore,`breakfast/${editInfoBreak}`);
     return updateDoc(breakRef,breakfast);
  }

  getBreak():Observable<Food[]>{
    const breakRef = collection(this.firestore,'breakfast');
    return collectionData(breakRef,{idField:'id'}) as Observable<Food[]>;
  }

  deleteBreak(breakFast: Food){
    const breakRef = doc(this.firestore,`breakfast/${breakFast.id}`);
    return deleteDoc(breakRef);
  }


}
