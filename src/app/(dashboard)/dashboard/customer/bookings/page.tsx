
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { api } from "@/lib/api";

type Booking = {
  _id: string;
  serviceName: string;
  serviceImage: string;
  vendorName: string;
  vendorEmail: string;
  eventDate: string;
  eventLocation: string;
  message: string;
  status: string;
  createdAt: string;
};

const CustomerBookingsPage = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);

  useEffect(() => {
    const getBookings = async () => {
      try {
        const result = await api.get<{ data: Booking[] }>(
          "/api/bookings/my-bookings"
        );

        setBookings(result.data || []);
      } catch {
        setError("Could not load bookings");
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);

  const cancelBooking = async (id: string) => {
    try {
      await api.put(`/api/bookings/${id}/cancel`, {});

      setBookings((prev) =>
        prev.map((booking) =>
          booking._id === id
            ? { ...booking, status: "cancelled" }
            : booking
        )
      );
    } catch {
      setError("Could not cancel booking");
    }
  };

  const bookingDetails = bookings.find(
    (booking) => booking._id === selectedBooking
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-[#245C45]">
        My Bookings
      </h1>

      <p className="mt-2 text-gray-600">
        View and manage your wedding service bookings.
      </p>

      {loading && <p className="mt-5">Loading bookings...</p>}

      {error && <p className="mt-5 text-red-500">{error}</p>}

      {!loading && bookings.length === 0 && (
        <p className="mt-5 text-gray-500">No bookings found.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Service</th>
                <th className="p-3">Vendor</th>
                <th className="p-3">Event Date</th>
                <th className="p-3">Location</th>
                <th className="p-3">Request Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr key={booking._id} className="border-t">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      {booking.serviceImage ? (
                        <Image
                          src={booking.serviceImage}
                          alt={booking.serviceName}
                          width={60}
                          height={60}
                          className="h-14 w-14 rounded-md object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-md bg-gray-200 text-xs">
                          No Image
                        </div>
                      )}

                      <span className="font-medium">
                        {booking.serviceName}
                      </span>
                    </div>
                  </td>

                  <td className="p-3">{booking.vendorName}</td>

                  <td className="p-3">{booking.eventDate}</td>

                  <td className="p-3">{booking.eventLocation}</td>

                  <td className="p-3">
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-3 capitalize">{booking.status}</td>

                  <td className="p-3">
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => setSelectedBooking(booking._id)}
                        className="rounded-md bg-[#245C45] px-3 py-1 text-white"
                      >
                        View Details
                      </button>

                      {booking.status === "pending" && (
                        <button
                          onClick={() => cancelBooking(booking._id)}
                          className="rounded-md bg-red-500 px-3 py-1 text-white"
                        >
                          Cancel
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

      {bookingDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#245C45]">
                Booking Details
              </h2>

              <button
                onClick={() => setSelectedBooking(null)}
                className="text-2xl text-gray-500 hover:text-red-500"
              >
                &times;
              </button>
            </div>

            {bookingDetails.serviceImage && (
              <Image
                src={bookingDetails.serviceImage}
                alt={bookingDetails.serviceName}
                width={500}
                height={250}
                className="mb-4 h-44 w-full rounded-lg object-cover"
              />
            )}

            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Service:</strong> {bookingDetails.serviceName}
              </p>

              <p>
                <strong>Vendor Name:</strong> {bookingDetails.vendorName}
              </p>

              <p>
                <strong>Vendor Email:</strong> {bookingDetails.vendorEmail}
              </p>

              <p>
                <strong>Event Date:</strong> {bookingDetails.eventDate}
              </p>

              <p>
                <strong>Event Location:</strong> {bookingDetails.eventLocation}
              </p>

              <p>
                <strong>Message:</strong> {bookingDetails.message || "No message"}
              </p>

              <p className="capitalize">
                <strong>Booking Status:</strong> {bookingDetails.status}
              </p>
            </div>

            <button
              onClick={() => setSelectedBooking(null)}
              className="mt-6 w-full rounded-md bg-[#245C45] py-2 text-white hover:bg-[#173F31]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerBookingsPage;
