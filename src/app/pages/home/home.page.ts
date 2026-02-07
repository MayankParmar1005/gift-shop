import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonSearchbar, 
  IonRow, 
  IonCol,
  IonCard,
  IonThumbnail,
  IonImg,
  IonLabel,
  IonText,
  IonIcon,
  IonButton,
  IonButtons,
  IonBadge
 } from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { Strings } from 'src/app/enum/strings.enum';
import { Api } from 'src/app/services/api/api';
import { Cart } from 'src/app/services/cart/cart';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent, 
    IonSearchbar,
    IonRow,
    IonCol,
    IonCard,
    IonThumbnail,
    IonImg,
    IonLabel,
    IonText,
    IonIcon,
    RouterLink,
    IonButton,
    IonButtons,
    IonBadge
    ],
})
export class HomePage implements OnInit, OnDestroy {

  allItems: any[] = [];
  items:any[] = [];
  query!: string;
  totalItems = 0;
  currency = Strings.CURRENCY;
  cartSub!: Subscription;

  private api = inject(Api);
  private cartService = inject(Cart);

  constructor() {}

  ngOnInit(): void {
    this.getItemList();

    this.cartSub = this.cartService.cart.subscribe({
      next: (cart) => {
        console.log(cart);
        this.totalItems = cart ? cart?.totalItem : 0;
      }
    });
  }

  getItemList() {
    this.allItems = this.api.items;
    this.items = [...this.allItems  ]
  }

  onSearchChange(event: any) {
    console.log(event.detail.value);

    this.query = event.detail.value.toLowerCase();
    this.querySearch();
  }

  querySearch() {
    this.items = [];
    if(this.query?.trim()?.length > 0) {
      this.searchItems();
    } else {
      this.items = [...this.allItems];
    }
  }

  searchItems() {
    this.items = this.api.items.filter((item)=>
      item.name.toLowerCase().includes(this.query)
    );
  }

  ngOnDestroy(): void {
    if(this.cartSub) this.cartSub.unsubscribe();
  }
}
