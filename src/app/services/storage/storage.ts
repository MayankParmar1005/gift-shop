import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class Storage {
  
  setStorage(key:string, value:string) {
    Preferences.set({key, value})
  }

  getStorage(key:string) {
    return Preferences.get({ key });
  }

  removeStorage(key:string) {
    Preferences.remove({ key });
  }

  clearStorage() {
    Preferences.clear();
  }
}
