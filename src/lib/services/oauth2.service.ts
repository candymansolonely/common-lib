import { inject, Injectable } from '@angular/core';
import { AuthConfig, OAuthService } from 'angular-oauth2-oidc';
import { INIT_OAUTH_MODEL } from '../models/oauth2.model';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class OAuth2Service {
  private oAuth2: AuthConfig = INIT_OAUTH_MODEL;
  private oauthService = inject(OAuthService);
  private enableOAuth2 = false;

  constructor() { }
  async initOAuth2(oauthConfig: any) {
    Object.assign(this.oAuth2, oauthConfig);
    this.oAuth2.tokenEndpoint = this.oAuth2.issuer || '' + this.oAuth2.tokenEndpoint;
    this.oAuth2.redirectUri = window.location.origin + this.oAuth2.redirectUri;
    this.oAuth2.postLogoutRedirectUri = window.location.origin + this.oAuth2.postLogoutRedirectUri;

    this.oauthService.configure(this.getOAuthConfig());
    if (!oauthConfig) {
      this.enableOAuth2 = false;
      return;
    }
    else this.enableOAuth2 = true;
    this.oauthService.setStorage(localStorage);
    await this.oauthService.loadDiscoveryDocument();
    this.oauthService.setupAutomaticSilentRefresh(this.oauthService, 'any', true);
  }
  getRequestLogout(httpClient: any) {
    return httpClient.post(
      this.getOAuthConfig().issuer as string + 'api' + '/account' + '/logout',
      null,
      {
        withCredentials: true
      }
    );
  }
  getLogoutUrl(httpClient: any, returnUrl: string) {
    const url = this.getOAuthConfig().issuer + 'api/account/GetLogoutUrl';
    const params = new HttpParams().set('ReturnURL', returnUrl);
    return httpClient.get(url, { params, responseType: 'text' });
  }

  getOAuthConfig = () => this.oAuth2;

  initFlowLogin() {
    if(!this.enableOAuth2) return true;
    console.log("this.oauthService.hasValidAccessToken()", this.oauthService.hasValidAccessToken());
    if (!this.oauthService.hasValidAccessToken()) {
      console.log("this.oauthService.initLoginFlow();");
      this.oauthService.initLoginFlow();
      return false;
    }
    return true;
  }

}
