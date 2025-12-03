import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import * as jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'replace_me_with_a_strong_secret'

@Injectable()
export class JwtGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest()
    const auth = req.headers['authorization'] || ''
    const token = auth.toString().replace(/^Bearer\s+/i, '')
    
    if (!token) throw new UnauthorizedException('No token provided')
    
    try {
      const payload = jwt.verify(token, JWT_SECRET as any)
      req.user = payload
      return true
    } catch (err) {
      throw new UnauthorizedException('Invalid token')
    }
  }
}
