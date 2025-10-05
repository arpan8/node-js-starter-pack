const now = new Date();

export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  createdAt: now,
  updatedAt: now
};
export const mockUsers = [{...mockUser}];

export const mockCreateUserPayload = {
    name: 'John Doe',
    email: 'john@example.com',
}

export const mockUpdateUserPayload = {
    name: 'John Doe',
    email: 'john@example.com',
};

export const mockUserId = "1"

export const mockUserDeleteResponse = {
    message: 'User deleted successfully',
}