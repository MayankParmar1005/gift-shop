import { DecimalPipe } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButtons,
  IonButton,
  IonBackButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonCard,
  IonThumbnail,
  IonImg,
  IonText,
  IonCol,
  IonRow,
  IonList,
  IonListHeader,
  IonItemGroup
} from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { Strings } from 'src/app/enum/strings.enum';
import { Cart } from 'src/app/services/cart/cart';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonButtons,
    IonButton,
    IonBackButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonCard,
    IonThumbnail,
    IonImg,
    IonTitle,
    IonText,
    IonCol,
    IonRow,
    DecimalPipe,
    IonList,
    IonListHeader,
    IonItemGroup
  ]
})
export class CartPage implements OnInit, OnDestroy {

  previous!: string;
  model: any = null;
  cartSub!: Subscription;
  currency = Strings.CURRENCY;
  private router = inject(Router);
  public cartService = inject(Cart)

  constructor() { }

  ngOnInit() {
    this.checkUrl();

    this.cartSub = this.cartService.cart.subscribe({
      next: (cart) => {
        this.model = cart;
      }
    })
  }

  checkUrl() {
    const route_url = this.router.url;
    const urlParts = route_url.split('/');
    urlParts.pop(); // remove last segment
    console.log(urlParts);
    this.previous = urlParts.join('/');
    console.log('url: ', this.previous);
  }

  addQuantity(data:any) {
    
  }

  subtractQuantity(data:any) {

  }

  ngOnDestroy(): void {
    if(this.cartSub) this.cartSub.unsubscribe();
  }

}
