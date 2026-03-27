import { bootstrapApplication } from '@angular/platform-browser';
import { User } from './app/components/user/user';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { ListingComponent } from './app/components/listing/listing';
import { App } from './app/app';
import { appConfig } from './app/app.config';
/*
bootstrapApplication(User, {
  providers: [
    importProvidersFrom(ReactiveFormsModule),
    provideHttpClient()
  ]
}).catch(err => console.error(err));
*/
bootstrapApplication(App, appConfig).catch(err => console.error(err));