import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
    name: string
    phone: string
    email: string
    password: string
    tg_link: string
    location: string
    // regionId: number
    // districtId: number
}
