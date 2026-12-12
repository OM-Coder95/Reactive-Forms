import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserRegistrationComponent } from '../components/forms/user-registration/user-registration.component';
import { MainComponent } from '../components/forms/main/main.component';


const routes: Routes = [
  {
    path: 'userRegistration',
    component: UserRegistrationComponent
  },
  {
    path: '',
    component : MainComponent
  }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
