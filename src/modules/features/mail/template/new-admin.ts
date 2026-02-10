import { LOGO } from "src/utils/constants";

export const adminInviteTemplate = (email: string, appUrl: string): string => `
  <div style="font-family: 'Arial', sans-serif; background-color: #ffffff; padding: 40px 0;">

    <!-- Card -->
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 16px rgba(0,0,0,0.1);">

  
      <!-- Body -->
      <div style="padding: 30px;">
        <h2 style="color: #5272CB; font-size: 24px; margin-bottom: 20px; text-align: center;">Welcome to Home Service Admin Dashboard!</h2>
        
        <p style="font-size: 16px; color: #555; line-height: 1.6;">Hello,</p>
        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          You have been invited as an admin for our web application. Your admin email is:
        </p>

        <div style="text-align: center; margin: 20px 0;">
          <span style="
            display: inline-block;
            padding: 12px 24px;
            font-size: 16px;
            font-weight: bold;
            color: #ffffff;
            background-color: #5272CB;
            border-radius: 8px;
            letter-spacing: 1px;
          ">${email}</span>
        </div>

        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          You can access the admin panel using the button below:
        </p>

        <div style="text-align: center; margin: 20px 0;">
          <a href="${appUrl}" style="
            display: inline-block;
            padding: 12px 24px;
            font-size: 16px;
            font-weight: bold;
            color: #ffffff;
            background-color: #5272CB;
            border-radius: 8px;
            text-decoration: none;
          ">Go to Admin Panel</a>
        </div>

        ${
          appUrl
            ? `
          <p style="font-size: 16px; color: #555; line-height: 1.6;">
            Please set a new password using the button below:
          </p>
          <div style="text-align: center; margin: 20px 0;">
            <a href="${appUrl}" style="
              display: inline-block;
              padding: 12px 24px;
              font-size: 16px;
              font-weight: bold;
              color: #ffffff;
              background-color: #5272CB;
              border-radius: 8px;
              text-decoration: none;
            ">Set Your Password</a>
          </div>
          <p style="font-size: 14px; color: #777; line-height: 1.5;">
            If you did not request this, please ignore this email.
          </p>
        `
            : ""
        }

        <p style="font-size: 16px; color: #555; line-height: 1.6;">
          We are excited to have you on board and look forward to working together!
        </p>
      </div>

      <!-- Footer -->
      <div style="background-color: #F4F7FF; padding: 20px; text-align: center; font-size: 14px; color: #777;">
        <p style="margin: 0;">Best regards,</p>
        <p style="margin: 0; font-weight: bold; color: #5272CB;">The Home Service Team</p>
        <p style="margin-top: 10px;">&copy; ${new Date().getFullYear()} Home Service. All rights reserved.</p>
      </div>

    </div>
  </div>
`;
