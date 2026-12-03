import { Injectable } from '@angular/core';
import { Firestore, collectionData } from '@angular/fire/firestore';
import Sweet from '../interfaces/sweet.interface';
import { addDoc, collection, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Observable } from 'rxjs';
import Food from '../interfaces/food.interface';

@Injectable({
  providedIn: 'root'
})
export class SweetsService {

  constructor(private firestore: Firestore) { }

  addSweet(sweet: Sweet){
    const sweetRef = collection(this.firestore, 'sweets');
    return addDoc(sweetRef, sweet);
  }

  editSweet(infoSweet: string, sweet: any){
    const sweetRef = doc(this.firestore, `sweets/${infoSweet}`);
    return updateDoc(sweetRef, sweet);
  }

  getSweets(): Observable<Food[]>{
    const sweetRef = collection(this.firestore, 'sweets');
    return collectionData(sweetRef,{idField:'id'}) as Observable<Food[]>;
  }

  deleteSweet(sweet: Sweet){
    const sweetRef = doc(this.firestore, `sweets/${sweet.id}`);
    return deleteDoc(sweetRef);
  }
}
