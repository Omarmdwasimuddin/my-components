import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";



export async function POST(req) {
    try {
        const reqBody = await req.json();

        if(reqBody.password){
            reqBody.password = await bcrypt.hash(reqBody.password, 10);
        }

        const prisma = new PrismaClient();
        const result = await prisma.user.create({
            data: reqBody
        })

        return NextResponse.json({status:"success", data: result})
    } catch (error) {
        return NextResponse.json({status:"fail", data: error.message})
    }
}