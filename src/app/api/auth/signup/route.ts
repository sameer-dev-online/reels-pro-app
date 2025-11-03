import { NextRequest, NextResponse } from "next/server";
import { dbConnection } from "@/lib/dbConnection";
import { userModel } from "@/Models/user";
import { signupSchema } from "@/zodSchemas/signup";

export async function POST(req: NextRequest) {
  const { email, password, confirmPassword, fullName } = await req.json();
  const result = signupSchema.safeParse({ email, password, confirmPassword, fullName });
  if (!result.success) {
    return NextResponse.json({
      success: false,
      status: 404,
      message: result.error.issues[0] || "Credentials are required for signup",
    }, {status: 400});
  }
  await dbConnection();
  const existingUser = await userModel.findOne({ email });
  if (existingUser) {
    return NextResponse.json({
      success: false,
      status: 400,
      message: "This email address is existing in use. try diffrent one.",
    }, {
      status: 400
    });
  
  }
  const createUser = await userModel.create({
    email,
    password,
    fullName
  });

  // Convert to plain object
  const userObj = createUser.toObject();

  // Remove password before sending
  const { password: _password, ...userWithoutPassword } = userObj;
  if (!createUser) {
    return NextResponse.json({
      success: false,
      status: 500,
      message: "signup failed due to server issue.",
    }, {status:500});
  }
  return NextResponse.json({
    success: true,
    status: 200,
    message: "Registered successfully.",
    data: userWithoutPassword,
  },{status: 200});
}
