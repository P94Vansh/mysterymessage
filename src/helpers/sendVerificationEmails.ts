import { resend } from "@/lib/resend";
import VerificationEmail from "../../emails/verificationEmails";
import { ApiResponse } from "@/types/ApiResponse";
export async function sendVerificationEmail(email:string,username:string,verfiyCode:string):Promise<ApiResponse>{
    try {
    await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>',
      to: email,
      subject: 'Mystery message | Verfication code',
      react:  VerificationEmail({username,otp:verfiyCode}),
    });
        return {success:true,message:'Verfication email send successfully'}
    } catch (emailError) {
        console.error("Error sending verification Email",emailError)
        return {success:false,message:'Failed to send verification email'}
    }
} 