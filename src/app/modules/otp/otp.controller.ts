/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { OTPService } from "./otp.service";
import { sendResponse } from "../../utils/sendResponse";

const verifyOTP = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, otp } = req.body;
    const { accessToken, refreshToken } = await OTPService.verifyOTP(
      email,
      otp
    );

    // const userToken = createUserTokens(user);
    // setAuthCookie(res, userToken);

    res.cookie("accessToken", accessToken, {
      secure: true,
      httpOnly: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 60,
    });

    res.cookie("refreshToken", refreshToken, {
      secure: true,
      httpOnly: true,
      sameSite: "none",
      maxAge: 1000 * 60 * 60 * 24 * 90,
    });

    sendResponse(res, {
      success: true,
      statusCode: 200,
      message: "OTP verified successfully",
      data: {},
    });
  }
);

export const OTPController = {
  verifyOTP,
};
