import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { LoginDto } from 'src/auth/dto/login.dto';

describe('UsersService', () => {
  let service: UsersService;

  const userRepo = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOneBy: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: userRepo,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
  });

  describe('find user by user id', () => {});

  describe('create', () => {
    it('create user', async () => {
      const dto: LoginDto = {
        name: 'Seva',
        email: 'seva@gmail.com',
        userPassword: 'pass',
        role: 'user',
      };
      const user = { ...dto, id: '1' };

      userRepo.create.mockReturnValue(user);
      userRepo.save.mockResolvedValue(user);

      const result = await service.create(dto);

      expect(userRepo.create).toHaveBeenCalledWith(dto);
      expect(userRepo.save).toHaveBeenCalledWith(user);
      expect(result).toEqual(user);
    });
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
