import { IsString, IsNotEmpty, IsEmail } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: "Le nom d'utilisateur doit être une chaîne de caractères." })
  @IsNotEmpty({ message: "Le nom d'utilisateur est obligatoire." })
  username: string;

  @IsString({ message: "L'email doit être une chaîne de caractères." })
  @IsNotEmpty({ message: "L'email est obligatoire." })
  @IsEmail({}, { message: "L'email doit être une adresse email valide." })
  email: string;
}