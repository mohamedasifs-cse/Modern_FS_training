'use server'

import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation";
import bcrypt from "bcrypt"

export default async function signup(formData: FormData) {
    const username = formData.get("username") as string;
    const email = formData.get("email") as string;
    const password = await bcrypt.hash(formData.get("password") as string, 10);

     await prisma.users.create({
        data: {
            name:username,
            email,
            password
        }
    })
   
    redirect("/login")
}