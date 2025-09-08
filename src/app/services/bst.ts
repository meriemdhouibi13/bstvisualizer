import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { BstNode } from '../models/bst-node.model';

@Injectable({
  providedIn: 'root'
})
export class BstService {
  private root: BstNode | null = null;
  public tree$ = new BehaviorSubject<BstNode | null>(null);
  public status$ = new Subject<string>();

  insert(value: number): void {
    const newNode = new BstNode(value);
    if (!this.root) {
      this.root = newNode;
    } else {
      this.insertNode(this.root, newNode);
    }
    this.status$.next(`Inserted ${value}.`);
    this.update();
  }

  delete(value: number): void {
    const nodeExists = this.findNode(this.root, value);
    if (nodeExists) {
      this.root = this.deleteNode(this.root, value);
      this.status$.next(`Deleted ${value}.`);
    } else {
      this.status$.next(`Node ${value} not found.`);
    }
    this.update();
  }

  search(value: number): BstNode | null {
    this.clearAllHighlights();
    const foundNode = this.findNode(this.root, value);
    if (foundNode) {
      foundNode.isHighlighted = true;
      this.status$.next(`Found ${value}.`);
    } else {
      this.status$.next(`Node ${value} not found.`);
    }
    this.update();
    return foundNode;
  }

  clearTree(): void {
    this.root = null;
    this.status$.next('Tree cleared.');
    this.update();
  }

  getInOrderTraversal(): number[] {
    const result: number[] = [];
    this.inOrder(this.root, result);
    return result;
  }

  getPreOrderTraversal(): number[] {
    const result: number[] = [];
    this.preOrder(this.root, result);
    return result;
  }

  getPostOrderTraversal(): number[] {
    const result: number[] = [];
    this.postOrder(this.root, result);
    return result;
  }

  highlightNode(value: number): void {
    const node = this.findNode(this.root, value);
    if (node) {
      node.isHighlighted = true;
      this.update();
    }
  }

  clearAllHighlights(): void {
    this.traverseAndApply(this.root, node => node.isHighlighted = false);
    this.update();
  }

  private update(): void {
    const newTree = this.root ? JSON.parse(JSON.stringify(this.root)) : null;
    this.tree$.next(newTree);
  }

  private insertNode(node: BstNode, newNode: BstNode): void {
    if (newNode.value < node.value) {
      if (!node.left) { node.left = newNode; } 
      else { this.insertNode(node.left, newNode); }
    } else {
      if (!node.right) { node.right = newNode; } 
      else { this.insertNode(node.right, newNode); }
    }
  }

  private deleteNode(node: BstNode | null, value: number): BstNode | null {
    if (!node) return null;
    if (value < node.value) {
      node.left = this.deleteNode(node.left, value);
    } else if (value > node.value) {
      node.right = this.deleteNode(node.right, value);
    } else {
      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const minRight = this.findMinNode(node.right);
      node.value = minRight.value;
      node.right = this.deleteNode(node.right, minRight.value);
    }
    return node;
  }
  
  private findNode(node: BstNode | null, value: number): BstNode | null {
    if (!node || node.value === value) return node;
    return value < node.value 
      ? this.findNode(node.left, value) 
      : this.findNode(node.right, value);
  }

  private findMinNode(node: BstNode): BstNode {
    return node.left ? this.findMinNode(node.left) : node;
  }

  private traverseAndApply(node: BstNode | null, func: (node: BstNode) => void): void {
    if (node) {
      func(node);
      this.traverseAndApply(node.left, func);
      this.traverseAndApply(node.right, func);
    }
  }

  private inOrder(node: BstNode | null, result: number[]): void {
    if (node) {
      this.inOrder(node.left, result);
      result.push(node.value);
      this.inOrder(node.right, result);
    }
  }

  private preOrder(node: BstNode | null, result: number[]): void {
    if (node) {
      result.push(node.value);
      this.preOrder(node.left, result);
      this.preOrder(node.right, result);
    }
  }

  private postOrder(node: BstNode | null, result: number[]): void {
    if (node) {
      this.postOrder(node.left, result);
      this.postOrder(node.right, result);
      result.push(node.value);
    }
  }
}