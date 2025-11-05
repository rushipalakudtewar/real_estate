import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ListingsComponent } from './pages/listings/listings.component';
import { PropertyDetailComponent } from './pages/property-detail/property-detail.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { PropertyCardComponent } from './components/property-card/property-card.component';

const routes: Routes = [
    { path: '', component: HomeComponent },
  { path: 'listings', component: ListingsComponent },
  { path: 'property/:id', component: PropertyDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
    declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    PropertyCardComponent,
    HomeComponent,
    ListingsComponent,
    PropertyDetailComponent,
    AboutComponent,
    ContactComponent
  ],
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
