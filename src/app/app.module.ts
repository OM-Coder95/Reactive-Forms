import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { UserRegistrationComponent } from './shared/components/forms/user-registration/user-registration.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './shared/components/forms/navbar/navbar.component';
import { AppRoutingModule } from 'src/app/shared/routing/app-routing.module';
import { MainComponent } from './shared/components/forms/main/main.component';
import { SignupComponent } from './shared/components/forms/signup/signup.component';
import { Signup2Component } from './shared/components/forms/signup2/signup2.component';
import { Signup3Component } from './shared/components/forms/signup3/signup3.component';
import { Signup4Component } from './shared/components/forms/signup4/signup4.component';

@NgModule({
  declarations: [
    AppComponent,
    UserRegistrationComponent,
    NavbarComponent,
    MainComponent,
    SignupComponent,
    Signup2Component,
    Signup3Component,
    Signup4Component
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
