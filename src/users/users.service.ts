import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client'
import { SignupUserDto } from './dto/signup-user.dto';

const prisma = new PrismaClient()

@Injectable()
export class UsersService {
  
  async signUp(body : SignupUserDto) {
    await prisma.user.create({
      data: { name: body.name, email: body.email },
    })

    return {result : true, message : "User properly created"}
  }

  getAllUsers() {
    return prisma.user.findMany()
  }

  async updateEmail(body : any) {
    const modification = await prisma.user.update({
      where : {id : 1},
      data: {email : body.email}
    })
    return modification
  }
}
