import { UsersService } from './users.service';
import { NotFoundException } from '@nestjs/common';
import { User } from './user.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { LoginDto } from 'src/auth/dto/login.dto';
import { RegisterDto } from 'src/auth/dto/register.dto';

describe('UsersService', () => {
  let service: UsersService;
  const userRepo = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    softDelete: jest.fn(),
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

  describe('create', () => {
    it('create user', async () => {
      const dto: RegisterDto = {
        name: 'seva',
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

  describe('findByEmail', () => {
    it('found user by id', async () => {
      const user = { id: '1', email: 'seva@gmail.com' };
      userRepo.findOne.mockResolvedValue(user);

      const result = await service.findByEmail('seva@gmail.com');

      expect(result).toEqual(user);
    });

    it('user not found', async () => {
      userRepo.findOne.mockResolvedValue(undefined);

      await expect(service.findByEmail('sevaaaaaa@gmail.com')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('findById', () => {
    it('found by user id', async () => {
      const user = { id: '1', email: 'seva@gmail.com' };
      userRepo.findOne.mockResolvedValue(user);

      const result = await service.findById('1');

      expect(result).toEqual(user);
    });

    it('should throw NotFoundException if user not found', async () => {
      userRepo.findOne.mockResolvedValue(undefined);

      await expect(service.findById('2')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findAll', () => {
    it('All users', async () => {
      const users = [{ id: '1' }, { id: '2' }];
      userRepo.find.mockResolvedValue(users);

      const result = await service.findAll();
      expect(userRepo.find).toHaveBeenCalled();
      expect(result).toEqual(users);
    });
  });

  describe('remove', () => {
    it('delete user', async () => {
      userRepo.softDelete.mockResolvedValue({ affected: 1 });

      await expect(service.remove('1')).resolves.toBeUndefined();
    });

    it('should throw if event not found', async () => {
      userRepo.softDelete.mockResolvedValue({ affected: 0 });

      await expect(service.remove('1')).rejects.toThrow(NotFoundException);
    });
  });
});
