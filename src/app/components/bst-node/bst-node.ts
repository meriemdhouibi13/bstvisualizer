import { Component, Input } from '@angular/core';
import { BstNode } from '../../models/bst-node.model';
import { CommonModule } from '@angular/common'; // <-- REQUIRED for *ngIf

@Component({
  selector: 'app-bst-node',
  standalone: true, // <-- CRUCIAL: Makes this a valid standalone component
  imports: [CommonModule], // <-- CRUCIAL: Imports the module for *ngIf
  templateUrl: './bst-node.html',
  styleUrls: ['./bst-node.scss']
})
export class BstNodeComponent {
  @Input() node!: BstNode;
}