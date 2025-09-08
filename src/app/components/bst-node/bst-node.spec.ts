import { Component, Input } from '@angular/core';
import { BstNode } from '../../models/bst-node.model';
import { CommonModule } from '@angular/common'; // Required for *ngIf

@Component({
  selector: 'app-bst-node',
  standalone: true, // <-- This line is crucial for the fix
  imports: [CommonModule], // <-- This line is also crucial
  templateUrl: './bst-node.html',
  styleUrls: ['./bst-node.scss']
})
export class BstNodeComponent {
  @Input() node!: BstNode;
}