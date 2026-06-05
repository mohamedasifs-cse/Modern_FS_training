'use server'

import { prisma } from "@/lib/prisma"
import { createToken } from "./jwt"
import { cookies } from 'next/headers'
import bcrypt from 'bcrypt'
import { redirect } from "next/navigation"

export default async function login(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    const user = await prisma.users.findUnique({ where: { email } })

    if (!user) {
        throw new Error("No User Found")
    }

    const isMatch = await bcrypt.compare(password, user?.password)

    if (!isMatch) {
        throw new Error("Invalid Credentials")
    }

    const token = createToken(user)

    const cookieStore = await cookies()
    cookieStore.set("token", token, { httpOnly: true, secure: true })
    console.log(token)
    redirect("/")
}

