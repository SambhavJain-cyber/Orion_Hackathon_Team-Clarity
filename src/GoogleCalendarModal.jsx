import React, { useEffect, useState } from "react";
import { Calendar, CheckCircle, AlertTriangle, ExternalLink, Loader2 } from "lucide-react";

const STATUS_INITIAL = {
  loading: true,
  configured: false,
  calendarId: null,
  timezone: "UTC",
  reason: null,
  startDate: null,
  repeatWeeks: null
};

export default function GoogleCalendarModal({ open, onClose, onDontShowAgain }) {
  const [status, setStatus] = useState(STATUS_INITIAL);

  useEffect(() => {
    if (!open) {
      return;
    }

    let cancelled = false;
    setStatus(STATUS_INITIAL);

    async function loadStatus() {
      try {
        const res = await fetch("/api/google-calendar/status");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const body = await res.json();
        if (!cancelled) {
          setStatus({ loading: false, ...body });
        }
      } catch (error) {
        if (!cancelled) {
          setStatus({
            loading: false,
            configured: false,
            calendarId: null,
            timezone: "UTC",
            reason: error.message
          });
        }
      }
    }

    loadStatus();
    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) {
    return null;
  }

  const configured = Boolean(status.configured);
  const title = configured ? "Google Calendar Connected" : "Connect to Google Calendar";
  const description = configured
    ? "Your timetable updates will sync to the configured Google Calendar."
    : "Keep every class in sync by connecting the server to a Google Calendar using a service account.";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className={`rounded-full p-2 ${configured ? "bg-emerald-100" : "bg-blue-100"}`}>
              <Calendar className={`h-6 w-6 ${configured ? "text-emerald-600" : "text-blue-600"}`} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
              <p className="text-sm text-gray-500">{description}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 px-6 py-5">
          {status.loading ? (
            <div className="flex items-center justify-center gap-2 text-gray-500">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Checking server configuration…</span>
            </div>
          ) : configured ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              <div className="mb-2 flex items-center gap-2 text-emerald-700">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Google Calendar is ready!</span>
              </div>
              <ul className="space-y-1 text-sm">
                {status.calendarId ? (
                  <li><strong>Calendar ID:</strong> {status.calendarId}</li>
                ) : null}
                {status.timezone ? (
                  <li><strong>Timezone:</strong> {status.timezone}</li>
                ) : null}
                {status.startDate ? (
                  <li><strong>Term Start:</strong> {status.startDate}</li>
                ) : null}
                {status.repeatWeeks ? (
                  <li><strong>Repeats for:</strong> {status.repeatWeeks} weeks</li>
                ) : null}
              </ul>
              <p className="mt-3 text-sm">You can trigger a manual sync from the dashboard at any time.</p>
            </div>
          ) : (
            <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-4 text-yellow-900">
              <div className="mb-2 flex items-center gap-2 text-yellow-700">
                <AlertTriangle className="h-5 w-5" />
                <span className="font-semibold">Google Calendar is not configured yet.</span>
              </div>
              <ol className="list-decimal space-y-2 pl-5 text-sm">
                <li>Create a <strong>service account</strong> in Google Cloud and download the JSON credentials.</li>
                <li>Share the target calendar with the service-account email, granting “Make changes to events”.</li>
                <li>Provide the credentials to the server via environment variables (see README for options).</li>
                <li>Restart the backend and use the dashboard’s “Sync Google Calendar” button.</li>
              </ol>
              {status.reason ? (
                <p className="mt-3 text-sm text-yellow-700">Status check message: {status.reason}</p>
              ) : null}
            </div>
          )}

          <a
            href="https://github.com/SambhavJain-cyber/Orion_Hackathon_Team-Clarity#google-calendar-integration"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <ExternalLink className="h-4 w-4" />
            View detailed setup guide
          </a>
        </div>

        <div className="flex flex-col gap-2 border-t border-gray-200 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onDontShowAgain}
            className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Don&apos;t show again
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
