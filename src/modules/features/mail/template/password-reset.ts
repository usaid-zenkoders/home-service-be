export const passwordResetTemplate = (code: number): string => `
  <div style="font-family: 'Arial', sans-serif; background-color: #ffffff; padding: 0; margin: 0; box-sizing: border-box;">
    
    <!-- Card -->
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.1);">

      <!-- Body -->
      <div style="padding: 30px 40px;">
        <h2 style="color: #5272CB; font-size: 26px; margin-bottom: 20px; font-weight: bold;">Password Reset Request</h2>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Hello,
        </p>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          You requested a password reset. Please use the verification code below to reset your password:
        </p>

        <div style="text-align: center; margin: 30px 0; background-color: #F1F6FF; padding: 20px; border-radius: 8px;">
          <span style="
            display: inline-block;
            padding: 15px 30px;
            font-size: 32px;
            font-weight: bold;
            color: #ffffff;
            background-color: #5272CB;
            border-radius: 8px;
            letter-spacing: 2px;
          ">${code}</span>
        </div>

        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Enter this code on the reset password page to update your password. The code is valid for the next 5 minutes.
        </p>

        <p style="font-size: 14px; color: #777; line-height: 1.5;">
          If you didn't request a password reset, please ignore this email.
        </p>
      </div>

      <!-- Footer -->
      <div style="background-color: #F4F7FF; padding: 20px 40px; text-align: center; font-size: 14px; color: #777; border-top: 1px solid #e0e0e0;">
        <p style="margin: 0;">Thank you,</p>
        <p style="margin: 0; font-weight: bold; color: #5272CB;">The Home Service Team</p>
        <p style="margin-top: 10px;">&copy; ${new Date().getFullYear()} Home Service. All rights reserved.</p>
      </div>
    </div>
  </div>
`;
