import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BstVisualizerComponent } from './components/bst-visualizer/bst-visualizer'; // <-- This import now works

@Component({
  selector: 'app-root',
  standalone: true, // <-- CRUCIAL: Marks this component as standalone
  imports: [
    CommonModule,
    BstVisualizerComponent // <-- CRUCIAL: Imports the (now fixed) child component
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  title = 'bst-visualizer';
}