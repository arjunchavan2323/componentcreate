import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { productscomponent } from 'src/shared/component/products/products.component';
import { productcomponent } from 'src/shared/component/product/product.component';
import { usercomponent } from 'src/shared/component/user/user.component';
import { userscomponent } from 'src/shared/component/user/users/users.component';
import { testcomponent } from 'src/shared/component/user/test/test.component';
import { admincomponent } from 'src/shared/admin/admin.component';
import { adminscomponent } from 'src/shared/admin/admins/admins.component';
import { procomponent } from 'src/shared/admin/admins/pro.component';
import { PassengerComponent } from './passenger/passenger.component';

@NgModule({
  declarations: [
    AppComponent,
  productscomponent,
  productcomponent,
  usercomponent,
  userscomponent,
  testcomponent,
  admincomponent,
  adminscomponent,
  procomponent,
  PassengerComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
