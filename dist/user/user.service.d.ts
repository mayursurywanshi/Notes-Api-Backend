import { RegisterDto } from 'src/auth/dto/register.dto';
import { PrismaService } from 'src/prisma.service';
export declare class UserService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
    getUserByEmail(email: string): Promise<{
        name: string;
        email: string;
        password: string;
        id: number;
        updated_at: Date;
        created_at: Date;
    } | null>;
    createUser(registerDto: RegisterDto): Promise<{
        name: string;
        email: string;
        password: string;
        id: number;
        updated_at: Date;
        created_at: Date;
    }>;
}
