import { Component, OnDestroy } from '@angular/core';
import { BstService } from '../../services/bst';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BstNodeComponent } from '../bst-node/bst-node';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-bst-visualizer',
  standalone: true,
  imports: [CommonModule, FormsModule, BstNodeComponent],
  templateUrl: './bst-visualizer.html',
  styleUrls: ['./bst-visualizer.scss']
})
export class BstVisualizerComponent implements OnDestroy {
  nodeValue: number | null = null;
  statusMessage: string = 'Enter a value to start.';
  isVisualizing = false;

  private destroy$ = new Subject<void>();
  
  constructor(public bstService: BstService) {
    this.bstService.status$.pipe(takeUntil(this.destroy$)).subscribe(message => {
      this.statusMessage = message;
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  insert(): void {
    if (this.nodeValue !== null) {
      this.bstService.insert(this.nodeValue);
      this.nodeValue = null;
    }
  }

  delete(): void {
    if (this.nodeValue !== null) {
      this.bstService.delete(this.nodeValue);
      this.nodeValue = null;
    }
  }

  async search(): Promise<void> {
    if (this.nodeValue === null) return;
    
    this.isVisualizing = true;
    const foundNode = this.bstService.search(this.nodeValue);
    this.nodeValue = null;
    
    if (foundNode) {
      await this.delay(2000); 
      this.bstService.clearAllHighlights();
    }
    this.isVisualizing = false;
  }

  clear(): void {
    this.bstService.clearTree();
  }

  async visualizeTraversal(type: 'in' | 'pre' | 'post'): Promise<void> {
    this.isVisualizing = true;
    this.bstService.clearAllHighlights();
    
    let nodes: number[] = [];
    if (type === 'in') {
      nodes = this.bstService.getInOrderTraversal();
      this.statusMessage = 'Visualizing In-order Traversal...';
    } else if (type === 'pre') {
      nodes = this.bstService.getPreOrderTraversal();
      this.statusMessage = 'Visualizing Pre-order Traversal...';
    } else {
      nodes = this.bstService.getPostOrderTraversal();
      this.statusMessage = 'Visualizing Post-order Traversal...';
    }

    for (const value of nodes) {
      this.bstService.highlightNode(value);
      await this.delay(400);
    }
    
    await this.delay(1000);
    this.bstService.clearAllHighlights();
    this.statusMessage = 'Traversal complete.';
    this.isVisualizing = false;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}