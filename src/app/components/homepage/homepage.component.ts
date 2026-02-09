import { Component, OnInit } from '@angular/core';
import { GoogleSheetService } from 'src/app/services/google-sheet.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.scss'],
})
export class HomepageComponent implements OnInit {
  public data: any[] = [];

  constructor(private googleSheetService: GoogleSheetService) {}

  ngOnInit(): void {
    this.googleSheetService.getFlatDetails().subscribe((response: any) => {
      console.log(response);
      this.data = response.flatNumber;
    });
  }
}
