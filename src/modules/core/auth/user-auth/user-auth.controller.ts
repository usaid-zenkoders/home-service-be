// NestJS
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Headers,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";

// Services

// DTOs

// Guards

// Types
import { AuthenticatedRequest, AuthorizationHeader } from "src/types/common";
import { VERIFICATION_STEP } from "src/types/user/enums";

@ApiTags("Auth - User")
@Controller("auth/user")
export class UserAuthController {
  //     constructor(private readonly authService: UserAuthService) {}
  //     /**
  //      * @description User User signup
  //      * @param {SignUpDto} payload
  //      * @returns {ReturnType<typeof this.authService.signUp>}
  //      */
  //     @ApiOperation({ summary: 'User signup' })
  //     @ApiResponse({
  //         status: HttpStatus.CREATED,
  //         description: 'User created successfully.',
  //         example: {
  //             message: 'User created successfully',
  //             user: {
  //                 id: 'USER_UUID',
  //                 email: 'john@yopmail.com',
  //                 phoneNumber: null,
  //                 verificationStep: VERIFICATION_STEP.EMAIL_VERIFICATION,
  //             },
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.INTERNAL_SERVER_ERROR,
  //         description: 'Internal Server Error',
  //         example: {
  //             statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
  //             message: 'Internal server error',
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.BAD_REQUEST,
  //         description: 'Invalid Payload or Validation Error',
  //         example: {
  //             message: ['Email is already registered'],
  //             error: 'Bad Request',
  //             statusCode: HttpStatus.BAD_REQUEST,
  //         },
  //     })
  //     @Post('/sign-up')
  //     signUp(@Body() payload: SignUpDto): ReturnType<typeof this.authService.signUp> {
  //         return this.authService.signUp(payload)
  //     }
  //     /**
  //      * @description User User Sign In
  //      * @param {SignInDto} payload
  //      * @returns {ReturnType<typeof this.authService.signIn>} payload
  //      */
  //     @ApiOperation({ summary: 'User Sign In' })
  //     @ApiResponse({
  //         status: HttpStatus.OK,
  //         description: 'Logged In Successfully',
  //         example: {
  //             token: null,
  //             user: {
  //                 id: 'UUID',
  //                 email: 'john@yopmail.com',
  //                 phoneNumber: null,
  //                 verificationStep: 'Email Verification',
  //                 isEmailVerified: false,
  //                 profile: null,
  //             },
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.INTERNAL_SERVER_ERROR,
  //         description: 'Internal Server Error',
  //         example: {
  //             statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
  //             message: 'Internal server error',
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.BAD_REQUEST,
  //         description: 'Invalid Credentials or Payload',
  //         example: {
  //             message: 'Invalid Credentials',
  //             statusCode: HttpStatus.BAD_REQUEST,
  //         },
  //     })
  //     @Post('/sign-in')
  //     signIn(
  //         @Body() payload: SignInDto,
  //         @Headers('x-platform') platform?: string,
  //     ): ReturnType<typeof this.authService.signIn> {
  //         return this.authService.signIn(payload, platform)
  //     }
  //     /**
  //      * @description Setup User User Profile - FIRST STEP
  //      * @param {CreateProfileDTO} createProfileDto
  //      * @param {AuthenticatedRequest} req
  //      * @returns {ReturnType<typeof this.authService.userProfileSetup>}
  //      */
  //     @ApiOperation({ summary: 'Setup User Profile - FIRST STEP' })
  //     @UseGuards(UserJwtGuard)
  //     @ApiBearerAuth(AuthorizationHeader.BEARER)
  //     @Post('/profile-setup')
  //     async userProfileSetup(
  //         @Body() createProfileDto: CreateProfileDTO,
  //         @Req() { user }: AuthenticatedRequest,
  //     ): ReturnType<typeof this.authService.userProfileSetup> {
  //         return await this.authService.userProfileSetup(createProfileDto, user.id)
  //     }
  //     /**
  //      * @description Complete User Profile - SECOND STEP
  //      * @param {CompleteProfileDTO} completeProfileDTO
  //      * @param {AuthenticatedRequest} req
  //      * @returns {ReturnType<typeof this.authService.userCompleteProfile>}
  //      */
  //     @ApiOperation({
  //         summary: 'Complete User Profile - SECOND STEP',
  //     })
  //     @UseGuards(UserJwtGuard)
  //     @ApiBearerAuth(AuthorizationHeader.BEARER)
  //     @Post('/complete-profile')
  //     async userCompleteProfile(
  //         @Body() completeProfileDTO: CompleteProfileDTO,
  //         @Req() { user }: AuthenticatedRequest,
  //     ): ReturnType<typeof this.authService.userCompleteProfile> {
  //         return await this.authService.userCompleteProfile(completeProfileDTO, user.id)
  //     }
  //     /**
  //      * @description Update User Profile
  //      * @param {UpdateProfileDTO} UpdateProfileDTO
  //      * @param {AuthenticatedRequest} req
  //      * @returns {ReturnType<typeof this.authService.userUpdateProfile>}
  //      */
  //     @ApiOperation({
  //         summary: 'Update User Profile',
  //     })
  //     @UseGuards(UserJwtGuard)
  //     @ApiBearerAuth(AuthorizationHeader.BEARER)
  //     @Post('/update-profile')
  //     async userUpdateProfile(
  //         @Body() updateProfileDTO: UpdateProfileDTO,
  //         @Req() { user }: AuthenticatedRequest,
  //     ): ReturnType<typeof this.authService.userUpdateProfile> {
  //         return await this.authService.userUpdateProfile(updateProfileDTO, user.id)
  //     }
  //     /**
  //      * @description Reset User User Password
  //      * @param email
  //      * @param otpCode
  //      * @param new_password
  //      */
  //     @ApiOperation({ summary: 'Reset password' })
  //     // @ApiBody({ type: ResetPasswordDto })
  //     @Post('/reset-password')
  //     @UsePipes(ValidationPipe)
  //     @HttpCode(HttpStatus.OK)
  //     async resetPassword(
  //         @Body() { email, otpCode, newPassword }: ResetPasswordDto,
  //     ): ReturnType<typeof this.authService.resetPassword> {
  //         return await this.authService.resetPassword({
  //             email,
  //             otpCode,
  //             newPassword,
  //         })
  //     }
  //     /**
  //      * @description Change  User Password
  //      * @param old_password
  //      * @param new_password
  //      */
  //     @ApiOperation({ summary: 'Change password' })
  //     @ApiBearerAuth(AuthorizationHeader.BEARER)
  //     @ApiResponse({
  //         status: HttpStatus.NOT_FOUND,
  //         description: 'User not found',
  //         example: {
  //             message: 'User not found',
  //             statusCode: HttpStatus.NOT_FOUND,
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.BAD_REQUEST,
  //         description: 'Incorrect old password | Old Password cannot be same as the new password',
  //         example: {
  //             message: 'Incorrect old password | Old Password cannot be same as the new password',
  //             statusCode: HttpStatus.BAD_REQUEST,
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.OK,
  //         description: 'Password has been changed successfully',
  //         example: {
  //             statusCode: HttpStatus.OK,
  //             message: 'Password has been changed successfully',
  //         },
  //     })
  //     @UseGuards(UserJwtGuard)
  //     @Post('/change-password')
  //     @UsePipes(ValidationPipe)
  //     @HttpCode(HttpStatus.OK)
  //     async changePassword(
  //         @Body() { oldPassword, newPassword }: ChangePasswordDto,
  //         @Req() { user }: AuthenticatedRequest,
  //     ): ReturnType<typeof this.authService.changePassword> {
  //         return await this.authService.changePassword({
  //             oldPassword,
  //             newPassword,
  //             userId: user.id,
  //         })
  //     }
  //     /**
  //      * @description Verify email address using OTP (for Sign Up)
  //      * @param otpCode
  //      * @param type
  //      */
  //     @ApiOperation({ summary: 'Verify otp for email address' })
  //     @ApiResponse({
  //         status: HttpStatus.OK,
  //         description: 'OTP has been verified.',
  //     })
  //     @Post('/verify-email')
  //     @UsePipes(ValidationPipe)
  //     @HttpCode(HttpStatus.OK)
  //     async verifyEmail(@Body() { otpCode, email }: VerifyEmailDTO): ReturnType<typeof this.authService.verifyEmail> {
  //         return await this.authService.verifyEmail({
  //             email,
  //             otpCode,
  //         })
  //     }
  //     // ============================================= LOGOUT A USER =============================================
  //     @ApiOperation({ summary: 'Logout a user' })
  //     @ApiBearerAuth(AuthorizationHeader.BEARER)
  //     @UseGuards(UserJwtGuard)
  //     @UsePipes(ValidationPipe)
  //     @Post('logout')
  //     async Logout(@Body() { fcmToken }: LogoutDto, @Req() { user }: AuthenticatedRequest): Promise<{ message: string }> {
  //         return await this.authService.logout({ fcmToken }, user.id)
  //     }
  //     // ============================================= MARK TUTORIAL AS COMPLETED =============================================
  //     @ApiOperation({ summary: 'Mark tutorial as completed for mobile user' })
  //     @ApiResponse({
  //         status: HttpStatus.OK,
  //         description: 'Tutorial marked as completed',
  //         example: {
  //             message: 'Tutorial completed successfully',
  //             hasCompletedTutorial: true,
  //         },
  //     })
  //     @ApiResponse({
  //         status: HttpStatus.NOT_FOUND,
  //         description: 'User not found',
  //         example: {
  //             message: 'User not found',
  //             statusCode: HttpStatus.NOT_FOUND,
  //         },
  //     })
  //     @ApiBearerAuth(AuthorizationHeader.BEARER)
  //     @UseGuards(UserJwtGuard)
  //     @Patch('complete-tutorial')
  //     @HttpCode(HttpStatus.OK)
  //     async completeTutorial(@Req() { user }: AuthenticatedRequest): Promise<{
  //         message: string
  //         hasCompletedTutorial: boolean
  //     }> {
  //         return await this.authService.completeTutorial(user.id)
  //     }
  // }
}
