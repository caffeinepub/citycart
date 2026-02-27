import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { InvestorLead, Registration } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllRegistrations(password: string, enabled: boolean) {
  const { actor, isFetching } = useActor();
  return useQuery<Registration[]>({
    queryKey: ["registrations", password],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRegistrations(password);
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

export function useGetAllInvestorLeads(password: string, enabled: boolean) {
  const { actor, isFetching } = useActor();
  return useQuery<InvestorLead[]>({
    queryKey: ["investorLeads", password],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInvestorLeads(password);
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

export function useSubmitRegistration() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      fullName,
      mobileNumber,
      email,
      roleText,
      area,
    }: {
      fullName: string;
      mobileNumber: string;
      email: string;
      roleText: string;
      area: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitRegistration(
        fullName,
        mobileNumber,
        email,
        roleText,
        area,
      );
    },
  });
}

export function useSubmitInvestorLead() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      fullName,
      email,
      phoneNumber,
      investmentRangeText,
      message,
    }: {
      fullName: string;
      email: string;
      phoneNumber: string;
      investmentRangeText: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitInvestorLead(
        fullName,
        email,
        phoneNumber,
        investmentRangeText,
        message,
      );
    },
  });
}
