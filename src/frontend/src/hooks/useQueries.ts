import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      website,
    }: { name: string; email: string; website: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitContactForm(name, email, website);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactForms"] });
    },
  });
}

export function useGetAllContactForms() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["contactForms"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactForms();
    },
    enabled: !!actor && !isFetching,
  });
}
