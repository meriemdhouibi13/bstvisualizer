import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BstVisualizer } from './bst-visualizer';

describe('BstVisualizer', () => {
  let component: BstVisualizer;
  let fixture: ComponentFixture<BstVisualizer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BstVisualizer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BstVisualizer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
