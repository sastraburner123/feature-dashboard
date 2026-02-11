import { Component, NgModule, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-login-component',
  standalone: false,
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent implements OnInit{
  username: string = '';
	password : string = '';
	isLoggedin = false;
	error: string = '';
  data : any = {};

  constructor(private router : Router, private authService : AuthService){}
  ngOnInit(): void {
      this.isLoggedin = this.authService.isUserLoggedin();
      if(this.isLoggedin)
        this.router.navigateByUrl('getempls');
  }

  doLogin() {
    if(this.username !== '' && this.username !== null 
        && this.password !== '' && this.password !== null) {
          this.authService.authenticate(this.username,this.password)
            .subscribe(data=>{
              this.data = data;
              console.log("after login : "+this.data);
              this.router.navigate(['/getempls']);
        }); 
        } else {
          window.alert("Invalid creditials!!!");
        }
  }
}