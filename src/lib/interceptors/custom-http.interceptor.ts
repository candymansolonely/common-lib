import { inject } from '@angular/core';
import {
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
  HttpErrorResponse,
  HttpParams,
  HttpClient
} from '@angular/common/http';
import { OAuthService } from 'angular-oauth2-oidc';
import { catchError, from, switchMap, throwError } from 'rxjs';


export const CustomHttpInterceptor: HttpInterceptorFn = (request: HttpRequest<any>, next: HttpHandlerFn) => {
  const oauthService = inject(OAuthService);
  // lấy token từ localStorage
  const token = oauthService.getAccessToken();
  if (token) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log("Interceptor error", error);

      if (error.status === 401) {
        if (oauthService.getRefreshToken()) {
          // có refresh token thì gọi refresh
          return from(oauthService.refreshToken()).pipe(
            switchMap(() => {
              const newToken = oauthService.getAccessToken();
              const newReq = request.clone({
                setHeaders: {
                  Authorization: `Bearer ${newToken}`
                }
              });
              return next(newReq);
            }),
            catchError(err => {
              console.error("Refresh token failed", err);
              oauthService.initLoginFlow(); // chuyển hướng login
              return throwError(() => error);
            })
          );
        } else {
          // không có refresh token thì login lại
          oauthService.initLoginFlow();
        }
      }

      return throwError(() => error);
    })
  );
};
