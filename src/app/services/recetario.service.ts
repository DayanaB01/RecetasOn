import { Injectable } from '@angular/core';
import { collectionData, Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import Place from '../interfaces/place.interface';
import { collection } from 'firebase/firestore';
import Food from '../interfaces/food.interface';

@Injectable({
  providedIn: 'root'
})
export class RecetarioService  {
  constructor(private firestore: Firestore) { }

  getRecetas(): Observable<Place[]>{
      const ReferenciaReceta = collection(this.firestore, 'places');
      return collectionData(ReferenciaReceta, {idField:'id'}) as Observable<Place[]>
  }

  getPublicBreak():Observable<Food[]>{
    const foodRef = collection(this.firestore, 'breakfast');
    return collectionData(foodRef,{idField:'id'}) as Observable<Food[]> 
  }

  getPublicLunch():Observable<Food[]>{
    const foodRef = collection(this.firestore, 'lunch');
    return collectionData(foodRef,{idField:'id'}) as Observable<Food[]>
  }

  getPublicDinner():Observable<Food[]>{
    const foodRef = collection(this.firestore, 'dinner');
    return collectionData(foodRef,{idField:'id'}) as Observable<Food[]>
  }

  getPublicSweet():Observable<Food[]>{
    const foodRef = collection(this.firestore, 'sweets');
    return collectionData(foodRef,{idField:'id'}) as Observable<Food[]>
  }

  getPublicHeathly():Observable<Food[]>{
    const foodRef = collection(this.firestore, 'heathly');
    return collectionData(foodRef,{idField:'id'}) as Observable<Food[]>
  }
}
