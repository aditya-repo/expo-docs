import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
});

export const UsersListParamsSchema = z.object({
  search: z.string().optional(),
});

export const UsersListResponseSchema = z.object({
  items: z.array(UserSchema),
  total: z.number(),
});

export type User = z.infer<typeof UserSchema>;
export type UsersListParams = z.infer<typeof UsersListParamsSchema>;
export type UsersListResponse = z.infer<typeof UsersListResponseSchema>;
