import { useMutation, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../../queryKeys";
import { createUsersClient } from "../api/users.client";
import { createApiClient } from "../../../apiClient";
import { User } from "../api/users.schemas";

const http = createApiClient("https://api.example.com");
const usersClient = createUsersClient(http);

type CreateUserInput = Pick<User, "name" | "email">;

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateUserInput) => usersClient.create(input),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.users.all });
    },
  });
}
