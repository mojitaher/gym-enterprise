import type {
  MutationFunction,
  UseMutationOptions,
} from "@tanstack/react-query";

export interface APP_MUTATION_OPTIONS_INTERFACE<
  TData,
  TVariables
> extends Omit<
  UseMutationOptions<TData, Error, TVariables, void>,
  "mutationFn"
> {
  mutationFn: MutationFunction<TData, TVariables>;
  onAppError?: (error: Error) => void;
}