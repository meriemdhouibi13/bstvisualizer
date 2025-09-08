export class BstNode {
  value: number;
  left: BstNode | null = null;
  right: BstNode | null = null;
  isHighlighted = false; // Used for search visualization

  constructor(value: number) {
    this.value = value;
  }
}