import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from "next/server";




export async function POST(req) {
    try {
        const {name,slug,description,image,price,stock,categoryId} = await req.json();

        const prisma = new PrismaClient();
        const Product = await prisma.product.create({
            data: {
                name,
                slug, 
                description: description || null, 
                image: image || null, 
                price: parseFloat(price), 
                stock: parseInt(stock) || 0,
                categoryId
            }
        })

        return NextResponse.json({status:"success", data: Product})
    } catch (error) {
        return NextResponse.json({status:"fail", data: error.message})
    }
}


export async function GET(req) {
    try {

        const prisma = new PrismaClient();
        const Product = await prisma.product.findMany({})

        return NextResponse.json({status:"success", data: Product})
    } catch (error) {
        return NextResponse.json({status:"fail", data: error.message})
    }
}


export async function DELETE(req,res) {
    try{
        let headerList=headers();
        let user_id=parseInt(headerList.get('id'));

        let reqBody=await req.json();

        const prisma=new PrismaClient();
        const result=await prisma.product.deleteMany({
            where: {
                AND: [
                    { userId: user_id },
                    { id: parseInt(reqBody['id']) },
                ],
            },
        })
        return NextResponse.json({status:"success",data:result})
    }
    catch (e) {
        return  NextResponse.json({status:"fail",data:e})
    }
}