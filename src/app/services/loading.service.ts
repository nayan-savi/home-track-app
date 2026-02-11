import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private _isActiveSource = new BehaviorSubject<boolean>(false);
  isActive$ = this._isActiveSource.asObservable();

  setFlag(value: boolean) {
    this._isActiveSource.next(value);
  }
}
