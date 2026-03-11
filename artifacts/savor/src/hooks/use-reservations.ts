import { useMutation } from "@tanstack/react-query";

export type ReservationData = {
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
  requests?: string;
};

// Mock API Call
const submitReservation = async (data: ReservationData): Promise<{ success: boolean; id: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id: Math.random().toString(36).substring(7) });
    }, 1500);
  });
};

export function useCreateReservation() {
  return useMutation({
    mutationFn: submitReservation,
  });
}
