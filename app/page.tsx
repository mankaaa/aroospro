"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  QrCode,
  Calendar,
  MapPin,
  Users,
  Clock,
  Download,
  ArrowLeft,
  Check,
  Sparkles,
  Loader,
} from "lucide-react";
import { supabase, type Event, type QRCode } from "../lib/supabase";
import QRCodeLib from "qrcode";

export default function CreateEventPage() {
  const [step, setStep] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [qrCodes, setQrCodes] = useState<QRCode[]>([]);
  const [, setCurrentEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({
    eventName: "",
    eventType: "aroos",
    venue: "",
    date: "",
    time: "",
    numInvites: "",
    customMessage: "",
    theme: "traditional",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Generate unique ID for QR codes
  const generateUniqueId = () => {
    return "INV-" + Math.random().toString(36).substring(2, 11).toUpperCase();
  };

  // Create event in Supabase
  const createEvent = async (): Promise<Event | null> => {
    try {
      const { data, error } = await supabase
        .from("events")
        .insert([
          {
            event_name: formData.eventName,
            event_type: formData.eventType,
            venue: formData.venue,
            date: formData.date,
            time: formData.time,
            custom_message: formData.customMessage,
            theme: formData.theme,
          },
        ])
        .select()
        .single();

      if (error) {
        console.error("Error creating event:", error);
        return null;
      }

      return data;
    } catch (error) {
      console.error("Error creating event:", error);
      return null;
    }
  };

  // Generate QR codes with Supabase integration
  const generateQRCodes = async () => {
    setGenerating(true);
    setStep(4);

    try {
      // First create the event
      const event = await createEvent();
      if (!event) {
        alert(
          "Failed to create event. Please check your Supabase configuration."
        );
        setGenerating(false);
        return;
      }

      setCurrentEvent(event);
      const numCodes = parseInt(formData.numInvites) || 10;
      const codes: QRCode[] = [];

      // Generate QR codes in batches
      for (let i = 0; i < numCodes; i++) {
        const uniqueId = generateUniqueId();
        const checkInUrl = `${window.location.origin}/check-in/${uniqueId}`;

        const qrCodeData: Omit<QRCode, "id" | "created_at"> = {
          event_id: event.id,
          unique_id: uniqueId,
          check_in_url: checkInUrl,
          is_used: false,
          guest_number: i + 1,
        };

        codes.push(qrCodeData as QRCode);

        // Show progress
        if (i % 10 === 0) {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }

      // Insert all QR codes into Supabase
      const { data: insertedCodes, error } = await supabase
        .from("qr_codes")
        .insert(codes)
        .select();

      if (error) {
        console.error("Error inserting QR codes:", error);
        alert("Failed to generate QR codes. Please try again.");
        setGenerating(false);
        return;
      }

      setQrCodes(insertedCodes || []);
      setGenerating(false);
    } catch (error) {
      console.error("Error generating QR codes:", error);
      alert("An error occurred while generating QR codes.");
      setGenerating(false);
    }
  };

  const eventTypes = [
    { id: "aroos", label: "Aroos (Wedding)", icon: "💍" },
    { id: "meher", label: "Meher Ceremony", icon: "🤝" },
    { id: "nikaah", label: "Nikaah", icon: "📿" },
    { id: "reception", label: "Reception", icon: "🎉" },
  ];

  const themes = [
    {
      id: "traditional",
      name: "Traditional Somali",
      colors: "from-amber-500 to-rose-500",
    },
    {
      id: "modern",
      name: "Modern Elegant",
      colors: "from-purple-500 to-pink-500",
    },
    { id: "royal", name: "Royal Gold", colors: "from-yellow-600 to-amber-600" },
    {
      id: "garden",
      name: "Garden Green",
      colors: "from-emerald-500 to-teal-500",
    },
  ];

  const selectedTheme =
    themes.find((t) => t.id === formData.theme) || themes[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-rose-500 rounded-lg flex items-center justify-center">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
                AroosPro
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-gray-900 flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Dashboard</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Create Your Wedding Event
          </h1>
          <p className="text-lg text-gray-600">
            Fill in the details and we&apos;ll generate your digital invitations
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition ${
                      step >= s
                        ? "bg-gradient-to-br from-amber-500 to-rose-500 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {step > s ? <Check className="w-5 h-5" /> : s}
                  </div>
                  <span
                    className={`ml-2 text-sm font-medium hidden sm:inline ${
                      step >= s ? "text-gray-900" : "text-gray-500"
                    }`}
                  >
                    {s === 1
                      ? "Event Details"
                      : s === 2
                      ? "Customization"
                      : "Generate"}
                  </span>
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 sm:w-16 h-1 ${
                      step > s
                        ? "bg-gradient-to-r from-amber-500 to-rose-500"
                        : "bg-gray-200"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Step 1: Basic Details */}
          {step === 1 && (
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Event Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {eventTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() =>
                        setFormData({ ...formData, eventType: type.id })
                      }
                      className={`p-4 rounded-xl border-2 transition text-center ${
                        formData.eventType === type.id
                          ? "border-rose-500 bg-rose-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-3xl mb-2">{type.icon}</div>
                      <div className="text-sm font-medium text-gray-700">
                        {type.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Event Name
                </label>
                <input
                  type="text"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleInputChange}
                  placeholder="e.g., Ahmed & Fatima's Wedding"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Event Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Venue Location
                </label>
                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleInputChange}
                  placeholder="e.g., Grand Palace Hotel, Nairobi"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <Users className="w-4 h-4 inline mr-2" />
                  Number of Invitations
                </label>
                <input
                  type="number"
                  name="numInvites"
                  value={formData.numInvites}
                  onChange={handleInputChange}
                  placeholder="e.g., 200"
                  min="1"
                  max="1000"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-2">
                  Each invitation generates a unique QR code for one guest entry
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Customization */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  <Sparkles className="w-4 h-4 inline mr-2" />
                  Choose Theme
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() =>
                        setFormData({ ...formData, theme: theme.id })
                      }
                      className={`p-4 rounded-xl border-2 transition ${
                        formData.theme === theme.id
                          ? "border-rose-500 bg-rose-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div
                        className={`w-full h-16 rounded-lg bg-gradient-to-r ${theme.colors} mb-3`}
                      />
                      <div className="text-sm font-medium text-gray-700">
                        {theme.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Custom Message (Optional)
                </label>
                <textarea
                  name="customMessage"
                  value={formData.customMessage}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Add a personal message to your guests..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-xl p-6 border border-amber-200">
                <h3 className="font-semibold text-gray-900 mb-3">
                  QR Code Preview
                </h3>
                <div className="bg-white p-6 rounded-lg">
                  <div className="text-center space-y-4">
                    <div
                      className={`inline-block p-4 bg-gradient-to-r ${selectedTheme.colors} rounded-lg`}
                    >
                      <QrCode className="w-24 h-24 text-white" />
                    </div>
                    <div>
                      <div className="font-bold text-lg text-gray-900">
                        {formData.eventName || "Your Event"}
                      </div>
                      <div className="text-sm text-gray-600">
                        {formData.date || "Date"} • {formData.venue || "Venue"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review & Generate */}
          {step === 3 && (
            <div className="text-center space-y-8">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-rose-500 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-10 h-10 text-white" />
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Ready to Generate!
                </h2>
                <p className="text-lg text-gray-600">
                  Review your event details below
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 text-left space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Event Type:</span>
                  <span className="font-semibold text-gray-900">
                    {eventTypes.find((t) => t.id === formData.eventType)?.label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Event Name:</span>
                  <span className="font-semibold text-gray-900">
                    {formData.eventName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date & Time:</span>
                  <span className="font-semibold text-gray-900">
                    {formData.date} at {formData.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Venue:</span>
                  <span className="font-semibold text-gray-900">
                    {formData.venue}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Invitations:</span>
                  <span className="font-semibold text-gray-900">
                    {formData.numInvites} QR Codes
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Theme:</span>
                  <span className="font-semibold text-gray-900">
                    {selectedTheme.name}
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-purple-500 text-white rounded-xl p-6">
                <h3 className="font-bold text-lg mb-2">What happens next?</h3>
                <ul className="text-sm space-y-2 text-left">
                  <li>
                    ✓ {formData.numInvites} unique QR codes will be generated
                  </li>
                  <li>✓ Download as a single PDF or individual images</li>
                  <li>✓ Share via WhatsApp, email, or print</li>
                  <li>✓ Track guest check-ins in real-time</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 4: QR Code Generation Results */}
          {step === 4 && (
            <div className="space-y-8">
              {generating ? (
                <div className="text-center py-12">
                  <Loader className="w-16 h-16 text-rose-500 animate-spin mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Generating QR Codes...
                  </h3>
                  <p className="text-gray-600">
                    Creating {formData.numInvites} unique invitations
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">
                      Successfully Generated!
                    </h2>
                    <p className="text-lg text-gray-600">
                      {qrCodes.length} unique QR codes created for your event
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-xl p-6 border border-amber-200">
                    <h3 className="font-semibold text-gray-900 mb-4">
                      Database Records Created
                    </h3>
                    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                      <div className="mb-2">
                        {/* Sample records in Supabase: */}
                      </div>
                      <pre>{JSON.stringify(qrCodes.slice(0, 3), null, 2)}</pre>
                      {qrCodes.length > 3 && (
                        <div className="mt-2">
                          ... and {qrCodes.length - 3} more records
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    {qrCodes.slice(0, 6).map((code) => (
                      <div
                        key={code.id}
                        className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-rose-300 transition"
                      >
                        <div
                          className={`bg-gradient-to-r ${selectedTheme.colors} p-3 rounded-lg mb-3`}
                        >
                          <QrCodeDisplay url={code.check_in_url} />
                        </div>
                        <div className="text-center">
                          <div className="text-xs font-mono text-gray-500">
                            {code.unique_id}
                          </div>
                          <div className="text-sm font-semibold text-gray-700">
                            Guest #{code.guest_number}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {qrCodes.length > 6 && (
                    <div className="text-center text-gray-600">
                      + {qrCodes.length - 6} more QR codes available
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 px-6 py-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center justify-center space-x-2">
                      <Download className="w-5 h-5" />
                      <span>Download All as PDF</span>
                    </button>
                    <button className="flex-1 px-6 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition">
                      View Dashboard
                    </button>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-900 mb-2">
                      📌 Supabase Setup Required:
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>
                        • Create &apos;events&apos; and &apos;qr_codes&apos;
                        tables
                      </li>
                      <li>
                        • Each QR code links to: aroospro.com/check-in/
                        {`{unique_id}`}
                      </li>
                      <li>• Scanner page validates against is_used field</li>
                      <li>• Real-time updates when codes are scanned</li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="flex justify-between items-center mt-12 pt-8 border-t border-gray-200">
              <button
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  step === 1
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Previous
              </button>

              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="px-8 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-lg font-semibold hover:shadow-lg transition"
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={generateQRCodes}
                  className="px-8 py-3 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center space-x-2"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Invitations</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Real QR Code Display Component
function QrCodeDisplay({ url }: { url: string }) {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");

  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const dataUrl = await QRCodeLib.toDataURL(url, {
          width: 200,
          margin: 1,
          color: {
            dark: "#000000",
            light: "#FFFFFF",
          },
        });
        setQrCodeDataUrl(dataUrl);
      } catch (error) {
        console.error("Error generating QR code:", error);
      }
    };

    if (url) {
      generateQRCode();
    }
  }, [url]);

  if (!qrCodeDataUrl) {
    return (
      <div className="bg-white p-2 rounded flex items-center justify-center h-32">
        <Loader className="w-6 h-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="bg-white p-2 rounded">
      <Image
        src={qrCodeDataUrl}
        alt="QR Code"
        width={200}
        height={200}
        className="w-full h-auto"
      />
    </div>
  );
}
