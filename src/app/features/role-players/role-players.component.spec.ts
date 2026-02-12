import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolePlayersComponent } from './role-players.component';

describe('RolePlayersComponent', () => {
  let component: RolePlayersComponent;
  let fixture: ComponentFixture<RolePlayersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RolePlayersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RolePlayersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
