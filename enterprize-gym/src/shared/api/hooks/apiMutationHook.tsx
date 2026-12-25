import { useMutation } from "@tanstack/react-query";

import type {
  UseMutationOptions,
  UseMutationResult,
} from "@tanstack/react-query";
import type { APP_MUTATION_OPTIONS_INTERFACE } from "../interfaces/apiMutatian";


export default function useAppMutation<TData, TVariables>({
  mutationFn,
  onAppError,
  onError,
  ...options
}: APP_MUTATION_OPTIONS_INTERFACE<TData, TVariables>): UseMutationResult<
  TData,
  Error,
  TVariables,
  void
> {
  const handleError: NonNullable<
    UseMutationOptions<TData, Error, TVariables, void>["onError"]
  > = (error, variables, onMutateResult, context) => {
    onAppError?.(error);

    onError?.(
      error,
      variables,
      onMutateResult,
      context
    );
  };

  return useMutation({
    ...options,
    mutationFn,
    onError: handleError,
  });
}