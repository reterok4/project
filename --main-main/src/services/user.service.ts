import repo from '../repositories/user.repository';
import { CreateUserDto } from '../dtos/user.dto';
import { ApiError } from '../utils/ApiError';

class UserService {
    async getAll() { return await repo.getAll(); }
    async getById(id: string) {
        const user = await repo.getById(id);
        if (!user) throw new ApiError(404, 'NOT_FOUND', 'User not found');
        return user;
    }
    async create(data: CreateUserDto) {
        if (!data.name || !data.email) throw new ApiError(400, 'VALIDATION_ERROR', 'Name and email required');
        return await repo.create({ ...data, createdAt: new Date() });
    }
    async delete(id: string) {
        if (!(await repo.delete(id))) throw new ApiError(404, 'NOT_FOUND', 'User not found');
    }
}
export default new UserService();