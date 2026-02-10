// import { LOGO } from "src/utils/constants";

export const otpVerificationTemplate = (code: number): string => `
  <div style="font-family: 'Arial', sans-serif; background-color: #ffffff; padding: 40px 0;">
    
  

    <!-- Card -->
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.1);">

      <!-- Body -->
      <div style="padding: 30px;">
        <h2 style="color: #5272CB; font-size: 24px; margin-bottom: 20px;">OTP Verification</h2>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Hello,
        </p>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Your OTP verification code is:
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <span style="
            display: inline-block;
            padding: 15px 25px;
            font-size: 28px;
            font-weight: bold;
            color: #ffffff;
            background-color: #5272CB;
            border-radius: 8px;
            letter-spacing: 2px;
          ">${code}</span>
        </div>

        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          Please enter this code to verify your account. This code is valid for the next 5 minutes.
        </p>

        <p style="font-size: 14px; color: #777; line-height: 1.5;">
          If you didn't request this code, please ignore this email. No further action is required.
        </p>
      </div>

      <!-- Footer -->
      <div style="background-color: #F4F7FF; padding: 20px; text-align: center; font-size: 14px; color: #777;">
        <p style="margin: 0;">Thank you,</p>
        <p style="margin: 0; font-weight: bold; color: #5272CB;">The Home Service Team</p>
        <p style="margin-top: 10px;">&copy; ${new Date().getFullYear()} Home Service. All rights reserved.</p>
      </div>
    </div>
  </div>
`;
