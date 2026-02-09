import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GoogleSheetService {
  API_URL =
    'https://script.google.com/macros/s/AKfycbyUPARoGWDL2qXd6r7YLD06bHcc5iV-lb1MpxkFANDVIReqYLaDEPnGKxZn0v1Nxf-7rw/exec';

  constructor(private http: HttpClient) {}

  getFlatDetails() {
    return this.http.get<any[]>(this.API_URL);
  }
}
