"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Check, X, Loader, QrCode } from "lucide-react";
import { supabase, type QRCode, type Event } from "../../../lib/supabase";

export default function CheckInPage() {
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState<QRCode | null>(null);
  const [event, setEvent] = useState<Event | null>(null);
  const [status, setStatus] = useState<
    "loading" | "valid" | "used" | "invalid"
  >("loading");
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const checkQRCode = async () => {
      if (!params.id) return;

      try {
        // Fetch QR code data
        const { data: qrData, error: qrError } = await supabase
          .from("qr_codes")
          .select("*, events(*)")
          .eq("unique_id", params.id)
          .single();

        if (qrError || !qrData) {
          setStatus("invalid");
          setLoading(false);
          return;
        }

        setQrCode(qrData);
        setEvent(qrData.events);

        if (qrData.is_used) {
          setStatus("used");
        } else {
          setStatus("valid");
        }
      } catch (error) {
        console.error("Error checking QR code:", error);
        setStatus("invalid");
      } finally {
        setLoading(false);
      }
    };

    checkQRCode();
  }, [params.id]);

  const handleCheckIn = async () => {
    if (!qrCode || qrCode.is_used) return;

    setChecking(true);
    try {
      const { error } = await supabase
        .from("qr_codes")
        .update({
          is_used: true,
          scanned_at: new Date().toISOString(),
        })
        .eq("id", qrCode.id);

      if (error) {
        console.error("Error updating QR code:", error);
        alert("Failed to check in. Please try again.");
      } else {
        setQrCode({ ...qrCode, is_used: true });
        setStatus("used");
      }
    } catch (error) {
      console.error("Error checking in:", error);
      alert("An error occurred during check-in.");
    } finally {
      setChecking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-16 h-16 text-rose-500 animate-spin mx-auto mb-4" />
          <p className="text-lg text-gray-600">Verifying invitation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50">
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Header */}
          <div className="mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              AroosPro Check-In
            </h1>
          </div>

          {status === "invalid" && (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                <X className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Invalid Invitation
                </h2>
                <p className="text-gray-600">
                  This QR code is not valid or has expired.
                </p>
              </div>
            </div>
          )}

          {status === "used" && (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Already Checked In
                </h2>
                <p className="text-gray-600">
                  This invitation has already been used.
                </p>
                {qrCode && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">
                      Guest #{qrCode.guest_number}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      Used:{" "}
                      {qrCode.scanned_at
                        ? new Date(qrCode.scanned_at).toLocaleString()
                        : "Unknown"}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {status === "valid" && event && qrCode && (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Welcome to
                </h2>
                <h3 className="text-xl font-semibold text-rose-600 mb-4">
                  {event.event_name}
                </h3>

                <div className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-lg p-4 mb-6">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{event.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Venue:</span>
                      <span className="font-medium">{event.venue}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Guest #:</span>
                      <span className="font-medium">{qrCode.guest_number}</span>
                    </div>
                  </div>
                </div>

                {event.custom_message && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6">
                    <p className="text-sm text-purple-800 italic">
                      &ldquo;{event.custom_message}&rdquo;
                    </p>
                  </div>
                )}

                <button
                  onClick={handleCheckIn}
                  disabled={checking}
                  className="w-full px-6 py-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {checking ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      <span>Checking In...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-5 h-5" />
                      <span>Check In Now</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
