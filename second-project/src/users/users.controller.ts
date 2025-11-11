
import { Controller, Get, Post, Put, Delete, Param, Body, Query ,Headers} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

type User = {
  id: number;
  username: string;
  email: string;
  status: string;
};


@Controller('users')
export class UsersController {

    
private users:User[] = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  @Get()
  findAll() {
    return this.users;
  }

 @Get("/:id")
  findOne(@Param("id") id: string): User | object {
    const user = this.users.find(u => u.id === Number(id));
    return user ?? { message: "User not found" };
  }

  @Post("/")
  create(@Body() body: CreateUserDto, @Headers("authorization") authHeader: string): object {
    const newUser: User = {
      id: this.users.length + 1,
      username: body.username,
      email: body.email,
      status: "active", // par défaut, ou tu peux ajouter le champ dans le DTO
    };
    this.users.push(newUser);
    return {
      message: "User created successfully",
      user: newUser,
      authorizationHeader: authHeader ?? "Not provided"
    };
  }

  @Put("/:id")
  update(@Param("id") id: string, @Body() body: CreateUserDto): object {
    const index = this.users.findIndex(u => u.id === Number(id));
    if (index === -1) return { message: "User not found" };

    // On met à jour seulement les champs du DTO
    this.users[index] = { ...this.users[index], ...body };
    return { message: "User updated successfully", user: this.users[index] };
  }

   @Delete("/:id")
  delete(@Param("id") id: string): object {
    const index = this.users.findIndex(u => u.id === Number(id));
    if (index === -1) {
      return { message: "User not found" };
    }
    const deleted = this.users.splice(index, 1);
    return { message: "User deleted successfully", user: deleted[0] };
  }

  @Get("/active/:status")
  findActive(@Param("status") status: string): User[] {
    return this.users.filter(user => user.status === status);
  }


}
