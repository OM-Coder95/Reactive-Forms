import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRegistrationComponent } from '../components/forms/user-registration/user-registration.component';
import { MainComponent } from '../components/forms/main/main.component';
import { SignupComponent } from '../components/forms/signup/signup.component';
import { Signup2Component } from '../components/forms/signup2/signup2.component';


const routes: Routes = [
  {
    path: 'userRegistration',
    component: UserRegistrationComponent
  },
  {
    path: '',
    component : MainComponent
  },
  {
    path : 'signup',
    component : SignupComponent
  },
  {
    path : 'signup2',
    component : Signup2Component
  }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
