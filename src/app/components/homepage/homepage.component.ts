import { Component, OnInit } from '@angular/core';
import { GoogleSheetService } from 'src/app/services/google-sheet.service';
import { LoadingService } from 'src/app/services/loading.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.scss'],
})
export class HomepageComponent implements OnInit {
  public data: any[] = [];

  constructor(
    private googleSheetService: GoogleSheetService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.loadingService.setFlag(true);
    this.googleSheetService.getFlatDetails().subscribe((response: any) => {
      this.data = response;
      this.loadingService.setFlag(false);
    });
  }
}
