import jwt from "jsonwebtoken"

type User={
    id:number,
    name:string,
    email:string
}


export function createToken(user:any){
    return jwt.sign({ user }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
}

export function verifyToken(token:string){
    return jwt.verify(token, process.env.JWT_SECRET as string);
}


