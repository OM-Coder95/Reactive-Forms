import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { UserRegistrationComponent } from './shared/components/forms/user-registration/user-registration.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './shared/components/forms/navbar/navbar.component';
import { AppRoutingModule } from 'src/app/shared/routing/app-routing.module';
import { MainComponent } from './shared/components/forms/main/main.component';

@NgModule({
  declarations: [
    AppComponent,
    UserRegistrationComponent,
    NavbarComponent,
    MainComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
