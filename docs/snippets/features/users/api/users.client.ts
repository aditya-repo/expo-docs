import { AxiosInstance } from "axios";
import {
  UsersListParams,
  UsersListParamsSchema,
  UsersListResponse,
  UsersListResponseSchema,
  User,
  UserSchema,
} from "./users.schemas";

export function createUsersClient(http: AxiosInstance) {
  return {
    async list(params: UsersListParams): Promise<UsersListResponse> {
      const parsedParams = UsersListParamsSchema.parse(params);
      const { data } = await http.get("/users", { params: parsedParams });
      return UsersListResponseSchema.parse(data);
    },
    async getById(id: string): Promise<User> {
      const { data } = await http.get(`/users/${id}`);
      return UserSchema.parse(data);
    },
    async create(input: Pick<User, "name" | "email">): Promise<User> {
      const { data } = await http.post("/users", input);
      return UserSchema.parse(data);
    },
  };
}
