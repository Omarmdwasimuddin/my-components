import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";


export async function POST(req) {
    try {
        const {name, slug} = await req.json()
        const prisma = new PrismaClient();
        const Category = await prisma.category.create({
            data: {
                name, slug
            }
        });

        return NextResponse.json({status:"success", data: Category})
    } catch (error) {
        return NextResponse.json({status:"fail", data: error.message})
    }
}


export async function GET(req) {
    try {
        const prisma = new PrismaClient();
        const Category = await prisma.category.findMany({})
        return NextResponse.json({status:"success", data: Category})
    } catch (error) {
        return NextResponse.json({status:"fail", data: error.message})
    }
}