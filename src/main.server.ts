import { bootstrapApplication } from '@angular/platform-browser';
// Change 'App' to 'AppComponent'
import { AppComponent } from './app/app';
import { config } from './app/app.config.server';

// Change 'App' to 'AppComponent'
const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;