import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../core/user.service';
import { User } from '../../core/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './user-list.component.html'
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  search = '';
  page = 0;
  pageSize = 5;
  totalPages = 1;

  constructor(private userService: UserService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers(this.page, this.pageSize, this.search)
      .subscribe({
        next: (data) => {
          // Handle both paginated response and plain array
          this.users = data?.content ?? (Array.isArray(data) ? data : []);
          this.totalPages = data?.totalPages ?? 1;
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Failed to load users:', err);
          this.users = [];
          this.cdr.markForCheck();
        }
      });
  }

  onSearch(): void {
    this.page = 0;
    this.loadUsers();
  }

  prevPage(): void {
    if (this.page > 0) { this.page--; this.loadUsers(); }
  }

  nextPage(): void {
    if (this.page < this.totalPages - 1) { this.page++; this.loadUsers(); }
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe(() => this.loadUsers());
    }
  }
}