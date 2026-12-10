
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

type QueueEntry = {
  id: string;
  ticket_number: number;
  customer_name: string;
  phone_number: string;
  service: string;
  preferred_barber: string | null;
  status: string;
  created_at: string;
};

export default function Staff() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [entries, setEntries] = useState<QueueEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setLoggedIn(true);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setLoggedIn(!!session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      setLoggedIn(true);
    }
  }

  async function loadQueue() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("queue_entries")
      .select("*")
      .order("ticket_number", { ascending: true });

    if (error) {
      setError(error.message);
    } else {
      setEntries(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    if (loggedIn) {
      loadQueue();
    }
  }, [loggedIn]);

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("queue_entries")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      loadQueue();
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    setLoggedIn(false);
    setEntries([]);
  }

  const waiting = entries.filter((entry) => entry.status === "waiting");
  const active = entries.filter(
    (entry) => entry.status === "called" || entry.status === "in_service"
  );
  const completed = entries.filter((entry) => entry.status === "completed");

  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
        <form
          onSubmit={login}
          className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-8"
        >
          <p className="text-red-500 font-bold tracking-widest mb-3">
            JIMMYJEY BARBERS & SPA
          </p>

          <h1 className="text-3xl font-bold mb-2">Staff Login</h1>
          <p className="text-neutral-400 mb-6">
            Sign in to manage the customer queue.
          </p>

          <label className="block text-sm mb-2">Email address</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-neutral-800 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-red-600"
          />

          <label className="block text-sm mb-2">Password</label>
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-neutral-800 rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-red-600"
          />

          {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

          <button className="w-full bg-red-600 hover:bg-red-700 rounded-lg p-4 font-bold">
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-red-500 font-bold tracking-widest">
              JIMMYJEY BARBERS & SPA
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              Staff Dashboard
            </h1>
            <p className="text-neutral-400 mt-2">
              Manage today's customer queue
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadQueue}
              className="bg-neutral-800 hover:bg-neutral-700 rounded-lg px-4 py-3"
            >
              Refresh
            </button>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 rounded-lg px-4 py-3"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-neutral-400">Waiting</p>
            <p className="text-3xl font-bold mt-2">{waiting.length}</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-neutral-400">In Progress</p>
            <p className="text-3xl font-bold mt-2">{active.length}</p>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-neutral-400">Completed</p>
            <p className="text-3xl font-bold mt-2">{completed.length}</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-950 text-red-300 rounded-xl p-4 mb-6 break-words">
            {error}
          </div>
        )}

        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-neutral-800">
            <h2 className="text-xl font-bold">Customer Queue</h2>
          </div>

          {loading ? (
            <p className="p-6 text-neutral-400">Loading queue...</p>
          ) : entries.length === 0 ? (
            <p className="p-6 text-neutral-400">No queue entries yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-neutral-800 text-neutral-400 text-sm">
                  <tr>
                    <th className="p-4">Ticket</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Preferred Staff</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {entries.map((entry) => (
                    <tr key={entry.id} className="border-t border-neutral-800">
                      <td className="p-4 font-bold text-red-500">
                        #{entry.ticket_number}
                      </td>
                      <td className="p-4">
                        <div>{entry.customer_name}</div>
                        <div className="text-xs text-neutral-500">
                          {entry.phone_number}
                        </div>
                      </td>
                      <td className="p-4">{entry.service}</td>
                      <td className="p-4">
                        {entry.preferred_barber || "Any staff"}
                      </td>
                      <td className="p-4 capitalize">{entry.status.replace("_", " ")}</td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-2 min-w-40">
                          {entry.status === "waiting" && (
                            <button
                              onClick={() => updateStatus(entry.id, "called")}
                              className="bg-red-600 hover:bg-red-700 rounded px-3 py-2 text-sm"
                            >
                              Call
                            </button>
                          )}

                          {entry.status === "called" && (
                            <button
                              onClick={() => updateStatus(entry.id, "in_service")}
                              className="bg-blue-600 hover:bg-blue-700 rounded px-3 py-2 text-sm"
                            >
                              Start Service
                            </button>
                          )}

                          {(entry.status === "called" ||
                            entry.status === "in_service") && (
                            <button
                              onClick={() => updateStatus(entry.id, "completed")}
                              className="bg-green-700 hover:bg-green-800 rounded px-3 py-2 text-sm"
                            >
                              Complete
                            </button>
                          )}

                          {entry.status === "waiting" && (
                            <button
                              onClick={() => updateStatus(entry.id, "skipped")}
                              className="bg-neutral-700 hover:bg-neutral-600 rounded px-3 py-2 text-sm"
                            >
                              Skip
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
