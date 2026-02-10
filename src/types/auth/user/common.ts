import { USER_ROLES, VERIFICATION_STEP } from 'src/types/user/enums'

export interface UserJWTPayload {
    id: string
    email: string
    isEmailVerified: boolean
    verificationStep: VERIFICATION_STEP
    role: USER_ROLES
    emailVerifiedAt: Date | null
    deletedAt: Date | null
    googleEmail: string | undefined | null
    googleAuthSetup: boolean
    profile: {
        id: string | null
        firstName: string
        lastName: string
        middleName: string
        profilePicture: string
        dateOfBirth: Date | undefined
        zipCode: string
        gender: string
        phoneNumber: string
        code: string
        ethnicity: string
        interests: string[]
    }
}
