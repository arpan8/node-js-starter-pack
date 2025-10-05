import userService from '../../services/user.service'
import { prismaMock } from '../__mocks__/prisma.mock';
import { mockCreateUserPayload, mockUserDeleteResponse, mockUpdateUserPayload, mockUser, mockUserId, mockUsers } from '../__mocks__/user.mock';


describe('UserService', () => {

  it('should return all users', async () => {
    prismaMock.user.findMany.mockResolvedValue(mockUsers);
    const result = await userService.getAllUsers();
    //console.log('should return all users', result)
    expect(result).toEqual({success: true, data: mockUsers});
    expect(prismaMock.user.findMany).toHaveBeenCalledTimes(1);
  });

  it('should return a user by id', async () => {
    prismaMock.user.findUnique.mockResolvedValue(mockUser);
    const result = await userService.getUserById("1");
    //console.log('should return a user by id', result)
    expect(result).toEqual({success: true, data: mockUser});
  });

  it('should create a new user', async () => {
    prismaMock.user.create.mockResolvedValue(mockUser);
    const result = await userService.createUser(mockCreateUserPayload);
    //console.log('should create a new user', result)
    expect(result).toEqual({success: true, data: mockUser});
  });

  it('should update a user', async () => {
    prismaMock.user.update.mockResolvedValue(mockUser);
    const result = await userService.updateUser(mockUserId, mockUpdateUserPayload);
    //console.log('should update a user', result)
     expect(result).toEqual({success: true, data: mockUser});
  });

  it('should delete a user', async () => {
    prismaMock.user.delete.mockResolvedValue(mockUser);
    const result = await userService.deleteUser("1");
    //console.log('should delete a user', result)
    expect(result).toEqual({success: true, data: mockUserDeleteResponse});
  });
});
