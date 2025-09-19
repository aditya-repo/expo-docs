import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { queryKeys } from "../../../queryKeys";
import { UsersListParams, UsersListResponse } from "../api/users.schemas";
import { createUsersClient } from "../api/users.client";
import { createApiClient } from "../../../apiClient";

const http = createApiClient("https://api.example.com");
const usersClient = createUsersClient(http);

export function useUsers(
  params: UsersListParams
): UseQueryResult<UsersListResponse> {
  return useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => usersClient.list(params),
    staleTime: 10_000,
  });
}
