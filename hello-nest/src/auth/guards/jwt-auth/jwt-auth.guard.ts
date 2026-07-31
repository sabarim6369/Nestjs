//npm g guard auth

//for a better structure 
//nest g guard auth/guards/jwt-auth
//nest g guard auth/guards/roles




import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    const apiKey = request.headers['x-api-key'];
    const userId = request.headers['user-id'];

    // Check API Key
    if (apiKey !== 'secret123') {
      throw new UnauthorizedException('Invalid API Key');
    }

    // Check User
    if (!userId) {
      throw new UnauthorizedException('User ID Missing');
    }

    // Imagine checking a database
    if (userId !== '101') {
      throw new UnauthorizedException('Invalid User');
    }

    return true;
  }
}