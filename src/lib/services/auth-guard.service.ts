import { computed, inject, Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from "@angular/router";
// import { NotificationService } from "src/app/services/notification.service";
import { AuthStateService } from "./auth-state.service";
import { OAuth2Service } from "./oauth2.service";

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  private authState = inject(AuthStateService);
  private oauth2Service = inject(OAuth2Service);
  readonly currentUser = computed(() => this.authState.auth());

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.oauth2Service.initFlowLogin();
  }
}
