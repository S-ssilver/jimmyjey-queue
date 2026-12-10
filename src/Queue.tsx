
import { useState, useEffect } from "react";
import { supabase } from "./lib/supabase";

type Ticket = {
  number: number;
  position: number;
  status: string;
};

export default function Queue({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [barber, setBarber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState<Ticket | null>(null);

  // Restore saved ticket after refresh
  useEffect(() => {
    const savedTicket = localStorage.getItem("jimmyjey_ticket");

    if (savedTicket) {
      const ticketNumber = Number(savedTicket);

      if (Number.isFinite(ticketNumber)) {
        loadTicket(ticketNumber);
      } else {
        localStorage.removeItem("jimmyjey_ticket");
      }
    }
  }, []);

  // Load ticket details from Supabase
  async function loadTicket(ticketNumber: number) {
    const { data, error } = await supabase.rpc("get_queue_ticket", {
      p_ticket_number: ticketNumber,
    });

    if (error) {
      console.error("Could not load ticket:", error.message);
      return;
    }

    if (data && data.length > 0) {
      setTicket({
        number: data[0].ticket_number,
        position: data[0].queue_position,
        status: data[0].status,
      });
    } else {
      localStorage.removeItem("jimmyjey_ticket");
    }
  }

  // Automatically refresh ticket every 5 seconds
  useEffect(() => {
    if (!ticket) return;

    const interval = setInterval(() => {
      loadTicket(ticket.number);
    }, 5000);

    return () => clearInterval(interval);
  }, [ticket?.number]);

  async function joinQueue(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error } = await supabase.rpc("join_queue", {
      p_customer_name: name,
      p_phone_number: phone,
      p_service: service,
      p_preferred_barber: barber || null,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data && data.length > 0) {
      const newTicket = {
        number: data[0].ticket_number,
        position: data[0].queue_position,
        status: "waiting",
      };

      setTicket(newTicket);

      localStorage.setItem(
        "jimmyjey_ticket",
        String(newTicket.number)
      );
    }
  }

  if (ticket) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl bg-neutral-900 border border-neutral-800 p-8 text-center">
          <div className="text-red-500 font-bold tracking-widest mb-3">
            JIMMYJEY BARBERS & SPA
          </div>

          <h1 className="text-3xl font-bold mb-3">
            Your Queue Ticket
          </h1>

          <div className="bg-red-600 rounded-xl p-6 mb-5">
            <p className="text-sm uppercase tracking-widest">Your ticket</p>
            <p className="text-5xl font-bold mt-2">
              #{ticket.number}
            </p>
          </div>

          <div className="bg-neutral-800 rounded-xl p-5 mb-5">
            <p className="text-neutral-400">Your queue position</p>
            <p className="text-3xl font-bold mt-2">
              {ticket.position || "-"}
            </p>
          </div>

          <div className="rounded-xl border border-neutral-700 p-4">
            <p className="text-neutral-400 text-sm">Current status</p>
            <p className="text-xl font-bold text-red-500 mt-2">
              {ticket.status.replace("_", " ").toUpperCase()}
            </p>
          </div>

          {ticket.status === "called" && (
            <p className="text-green-400 font-bold mt-5">
              Your turn! Please approach the barber.
            </p>
          )}

          {ticket.status === "in_service" && (
            <p className="text-blue-400 mt-5">
              Your service is now in progress.
            </p>
          )}

          {ticket.status === "completed" && (
            <p className="text-green-400 mt-5">
              Your service is complete. Thank you for visiting!
            </p>
          )}

          <p className="text-neutral-500 text-xs mt-6">
            Your ticket updates automatically every 5 seconds.
          </p>

          <button
            onClick={() => {
              localStorage.removeItem("jimmyjey_ticket");
              setTicket(null);
            }}
            className="mt-6 text-red-500 hover:text-red-400"
          >
            Leave queue / Get new ticket
          </button>

          <button
            onClick={onBack}
            className="block mx-auto mt-4 text-neutral-400 hover:text-white"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6">
      <div className="max-w-xl mx-auto pt-10">
        <button onClick={onBack} className="text-red-500 mb-8">
          ← Back to home
        </button>

        <div className="text-red-500 font-bold tracking-widest mb-3">
          JIMMYJEY BARBERS & SPA
        </div>

        <h1 className="text-4xl font-bold mb-3">
          Join the Queue
        </h1>

        <p className="text-neutral-400 mb-8">
          Choose your service and get your digital queue ticket.
        </p>

        <form
          onSubmit={joinQueue}
          className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-5"
        >
          <div>
            <label className="block mb-2 text-sm">Your full name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-lg bg-neutral-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Phone number</label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="07XXXXXXXX"
              className="w-full rounded-lg bg-neutral-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Select service</label>
            <select
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-lg bg-neutral-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
            >
              <option value="">Choose a service</option>
              <option value="Barbering">Barbering</option>
              <option value="Hair & Salon">Hair & Salon</option>
              <option value="Spa & Massage">Spa & Massage</option>
              <option value="Beauty Services">Beauty Services</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm">
              Preferred barber or stylist (optional)
            </label>
            <input
              value={barber}
              onChange={(e) => setBarber(e.target.value)}
              placeholder="Enter staff name"
              className="w-full rounded-lg bg-neutral-800 p-3 outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm break-words">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 rounded-lg p-4 font-bold"
          >
            {loading ? "Joining queue..." : "Get My Queue Ticket"}
          </button>
        </form>
      </div>
    </div>
  );
}
