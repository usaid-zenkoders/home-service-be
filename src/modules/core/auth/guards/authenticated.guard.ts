import { AuthGuard } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'

@Injectable()
export class AuthenticatedGuard extends AuthGuard(['user-jwt', 'admin-jwt']) {}
