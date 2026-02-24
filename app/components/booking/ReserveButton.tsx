"use client";

import { useRouter } from "next/navigation";

export default function ReserveButton({
  resourceId,
  from,
  to,
}: {
  resourceId: number;
  from: string;
  to: string;
}) {
  const router = useRouter();

  const handleReserve = async () => {
      const res=  await fetch("http://localhost:4000/graphql", {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
          query: `
          mutation HoldBookingSlot($to: DateTimeISO!, $from: DateTimeISO!, $resourceId: ID!) {
            holdBookingSlot(to: $to, from: $from, resourceId: $resourceId)
          }
          `,
          variables: {
          resourceId: Number(resourceId),
          from,
          to
          }
      })
    });

    const json = await res.json();


    if (json) {
      router.push(`/booking`);
    } else {
      alert("No se pudo reservar el turno");
    }
  };

  return (
    <button
      onClick={handleReserve}
      className="mt-6 w-full bg-black text-white py-3 rounded-lg"
    >
      Reservar ya
    </button>
  );
}