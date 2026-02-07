import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Storage } from '../storage/storage';
import { Strings } from 'src/app/enum/strings.enum';

@Injectable({
  providedIn: 'root',
})
export class Cart {

  model: any = null;

  cartStoreName = Strings.CART_STORAGE;

  total_delivery_charge = 100;

  tax = 5; // in percentage

  private cart$ = new BehaviorSubject<any>(null);

  private storage = inject(Storage)

  get cart() {
    return this.cart$.asObservable();
  }

  constructor() {
    this.getCart();    
  }
  
  addQuantity(item: any) {
    console.log(item)

    if(this.model) {

      const index = this.model.items.findIndex(
        (data: any) => data.item_id == item.id
      );

      if(index >= 0) {
        this.model.items[index].quantity += 1;
      } else {
        const items = [
          {
            item_id: item?.id,
            name: item?.name,
            description: item?.description,
            price: +item?.price,
            cover: item?.cover,
            quantity: 1,
          }
        ];
        this.model.items = items.concat(this.model.items);
      }

    } else {
      const item_data = {
        item_id: item?.id,
        name: item?.name,
        description: item?.description,
        price: +item?.price,
        cover: item?.cover,
        quantity: 1,
      }

      this.model = {
        items: [item_data],
      }
    }

     return this.calculate();
    // this.cart$.next(this.model);
  }

  subtractQuantity(item: any) {
    if(this.model) {
      const index = this.model.items.findIndex((data:any) => data.item_id = item.id);

      if(index >= 0) {
        if(this.model.items[index]?.quantity > 0) {
          this.model.items[index].quantity -= 1;
        }

        return this.calculate();
      }
    }
  }

  calculate() {
    const items = this.model.items.filter((item: any) => item.quantity > 0);

    if(items?.length == 0) {
      this.clearCart();
      this.model = null;
      return;
    }

    let totalItem = 0;
    let totalPrice = 0;

    for(const element of items) {
      totalItem += element.quantity;
      totalPrice += element.price * element.quantity;
    }

    const tax = totalPrice * (this.tax / 100);

    const grandTotal = totalPrice + this.total_delivery_charge + tax;

    this.model = {
      ...this.model,
      items,
      totalItem,
      totalPrice,
      total_delivery_charge: this.total_delivery_charge,
      tax,
      grandTotal,
    }

    this.cart$.next(this.model);

    // store data
    this.saveCart(this.model);

    return this.model;
  }

  saveCart(data: any) {
    const model = JSON.stringify(data);
    this.storage.setStorage(this.cartStoreName, model);
  }

  clearCart() {
    this.storage.removeStorage(this.cartStoreName);
    this.model = null;
    this.cart$.next(null);
  }

  async getCart() {
    let data: any = this.cart$.value;

    if(!data) {
      data = await this.storage.getStorage(this.cartStoreName);
      console.log(data);

      if(data?.value) {
        this.model = JSON.parse(data.value);
        this.cart$.next(this.model);
      }
    }
  }
}
