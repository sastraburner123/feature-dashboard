import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AccountService } from '../account-service';
import { Account } from '../account';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: true,
  imports: [CommonModule],   // ✅ IMPORTANT
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  
  account: Account | null = null;
  balance: number = 0;
  loading: boolean = true;
  errorMessage: string = '';
  private accountId: number = 1;
  
  constructor(
    private accountService: AccountService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.loadAccountData();
  }
  
  loadAccountData(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.accountService.getAccount(this.accountId).subscribe({
      next: (account) => {
        this.account = account;
        this.balance = account.balance;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading account:', error);
        this.errorMessage = 'Failed to load account data';
        this.loading = false;
      }
    });
  }
  
  onHistory(): void {
    this.router.navigate(['/history']);
  }
}
