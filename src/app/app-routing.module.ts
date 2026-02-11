import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FlatDetailsComponent } from './components/flat-details/flat-details.component';
import { HomepageComponent } from './components/homepage/homepage.component';

const routes: Routes = [
  {
    path: 'tenants/:flatId',
    component: FlatDetailsComponent,
  },
  {
    path: '',
    component: HomepageComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
