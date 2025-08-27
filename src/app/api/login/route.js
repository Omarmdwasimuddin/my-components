import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import { CreateToken } from "@/utility/JWTTokenHelper";
import bcrypt from "bcryptjs";

export async function POST(req) {
    try {
        const { email, password } = await req.json();

        const prisma = new PrismaClient();
        const user = await prisma.user.findUnique({where: { email }});

        if (!user || !(await bcrypt.compare(password, user.password))){
            return NextResponse.json({ status: "fail", message: "Invalid credentials" }, { status: 401 });
        }else {
             let token = await CreateToken(user.email, user.id);
            let expireDuration = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
            const cookieString = `token=${token}; expires=${expireDuration.toUTCString()}; path=/`;
            return NextResponse.json({ status: "success", data: token },{ status: 200, headers: { 'set-cookie': cookieString }});
        }
    } catch (error) {
        return NextResponse.json({status:"fail", data: error.message})
    }
}