import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSpace } from './user-space';

describe('UserSpace', () => {
  let component: UserSpace;
  let fixture: ComponentFixture<UserSpace>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserSpace],
    }).compileComponents();

    fixture = TestBed.createComponent(UserSpace);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
