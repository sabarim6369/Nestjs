import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {

    const request = context.switchToHttp().getRequest();

    console.log("========== REQUEST ==========");
    console.log("Method:", request.method);
    console.log("URL:", request.url);

    const start = Date.now();

    return next.handle().pipe(
      tap(() => {
        console.log("Time:", Date.now() - start, "ms");
        console.log("=============================");
      }),
    );
  }
}