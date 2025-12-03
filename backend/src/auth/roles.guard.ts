import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common'

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private requiredRole: 'ADMIN' | 'USER' = 'ADMIN') {}
  
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest()
    const user = req.user
    
    if (!user) return false
    if (user.role !== this.requiredRole) {
      throw new ForbiddenException('Insufficient permissions')
    }
    
    return true
  }
}
