import { ACCOUNT_ROLE } from 'src/types/common'

export interface AdminJWTPayload {
    id: string
    email: string
    role: ACCOUNT_ROLE.ADMIN
}
