import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../core/user.service';

@Component({
  selector: 'app-user-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './user-create.component.html'
})
export class UserCreateComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  userId?: number;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName:  ['', Validators.required],
      email:     ['', [Validators.required, Validators.email]],
      phone:     [''],
      department:[''],
      role:      [''],
      active:    [true]
    });

    this.userId = Number(this.route.snapshot.paramMap.get('id')) || undefined;
    if (this.userId) {
      this.isEdit = true;
      this.userService.getUser(this.userId).subscribe(u => {
        this.form.patchValue(u);
        this.cdr.markForCheck();
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    const data = this.form.value;
    const obs = this.isEdit
      ? this.userService.updateUser(this.userId!, data)
      : this.userService.createUser(data);
    obs.subscribe(() => this.router.navigate(['/users']));
  }
}