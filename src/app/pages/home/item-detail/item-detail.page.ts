import { UpperCasePipe } from '@angular/common';
import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar,
  IonButton,
  IonButtons,
  IonBackButton,
  NavController,
  IonIcon,
  IonBadge,
  IonText,
  IonItem,
  IonLabel,
  IonFooter
} from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { Strings } from 'src/app/enum/strings.enum';
import { Api } from 'src/app/services/api/api';
import { Cart } from 'src/app/services/cart/cart';

@Component({
  selector: 'app-item-detail',
  templateUrl: './item-detail.page.html',
  styleUrls: ['./item-detail.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonToolbar,
    IonButton,
    IonButtons,
    IonBackButton,
    IonIcon,
    IonBadge,
    IonText,  
    IonItem,
    IonLabel,
    UpperCasePipe,
    IonFooter,
    RouterLink
  ]
})
export class ItemDetailPage implements OnInit, OnDestroy {

  id!: string; 
  item: any;
  currency = Strings.CURRENCY;
  addToBag!: any;
  totalItems = 0;
  cartSub!: Subscription;

  private route = inject(ActivatedRoute);
  private navCtrl = inject(NavController);
  private api = inject(Api);
  private cartService = inject(Cart)
 
  constructor() { }

  ngOnInit() {
    this.getItem();
    this.cartSub = this.cartService.cart.subscribe({
      next: (cart) => {
        console.log(cart);
        this.totalItems = cart ? cart?.totalItem : 0;
      }
    });
  }

  getItem() {
    const id = this.route.snapshot.paramMap.get('id');
    console.log(id);

    if(!id || id == '0') {
      this.navCtrl.back();
      return;
    }

    this.id = id;

    this.item = this.api.items.find((record) => record.id == id);
  }

  addItem() {
    const item = { ...this.item };
    const result = this.cartService.addQuantity(item);
    console.log(result);
    this.addedText();
  }

  addedText() {
    this.addToBag = 'Added to Bag';
    setTimeout(()=> {
      this.addToBag = null;
    }, 1000)
  }

  ngOnDestroy(): void {
    if(this.cartSub) this.cartSub.unsubscribe();
  }

}
