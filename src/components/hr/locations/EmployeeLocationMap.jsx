import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { FiMapPin, FiRefreshCw } from "react-icons/fi";
import PropTypes from "prop-types";
import { locationsAPI } from "../../../services/api";
import "leaflet/dist/leaflet.css";

const INDIA_CENTER = [20.5937, 78.9629];

const formatCapturedAt = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown" : date.toLocaleString();
};

function FitLocations({ locations }) {
  const map = useMap();
  const lastFit = useRef("");

  useEffect(() => {
    const signature = locations
      .map((location) => `${location.user_id}:${location.latitude}:${location.longitude}`)
      .join("|");
    if (!signature || signature === lastFit.current) return;
    lastFit.current = signature;

    if (locations.length === 1) {
      map.setView([locations[0].latitude, locations[0].longitude], 12);
    } else if (locations.length > 1) {
      const bounds = locations.map((location) => [location.latitude, location.longitude]);
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 13 });
    }
  }, [locations, map]);

  return null;
}

FitLocations.propTypes = {
  locations: PropTypes.arrayOf(
    PropTypes.shape({
      user_id: PropTypes.number.isRequired,
      latitude: PropTypes.number.isRequired,
      longitude: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default function EmployeeLocationMap() {
  const [locations, setLocations] = useState([]);
  const [kafkaStatus, setKafkaStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      const [locationResponse, kafkaResponse] = await Promise.all([
        locationsAPI.getCurrent(),
        locationsAPI.getKafkaStatus(),
      ]);
      setLocations(Array.isArray(locationResponse.data) ? locationResponse.data : []);
      setKafkaStatus(kafkaResponse.data);
      setError("");
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          requestError.message ||
          "Unable to load employee locations."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      if (!active) return;
      await loadData();
    };

    refresh();
    const intervalId = window.setInterval(refresh, 30000);
    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [loadData]);

  const mapCenter = useMemo(() => {
    if (!locations.length) return INDIA_CENTER;
    return [locations[0].latitude, locations[0].longitude];
  }, [locations]);

  return (
    <section className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">
            Attendance · Privacy-first live view
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Employee locations</h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Only opted-in employees with an active shift appear. Positions are refreshed every
            30 seconds and are not retained as a location history.
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-white disabled:opacity-60"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </header>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="glass-frame rounded-2xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Active locations</p>
          <p className="mt-1 text-2xl font-bold">{locations.length}</p>
        </div>
        <div className="glass-frame rounded-2xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Kafka location events</p>
          <p className="mt-1 text-sm font-semibold">
            {kafkaStatus?.configured
              ? kafkaStatus.publisher_started
                ? `Publisher started · ${kafkaStatus.topic}`
                : `Configured, publisher starting · ${kafkaStatus.topic}`
              : "Not configured — set KAFKA_BOOTSTRAP_SERVERS on the backend"}
          </p>
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}

      <div className="glass-frame overflow-hidden rounded-2xl p-2 sm:p-3">
        <MapContainer
          center={mapCenter}
          zoom={locations.length ? 11 : 4}
          scrollWheelZoom
          className="h-[55vh] min-h-[360px] w-full rounded-xl"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitLocations locations={locations} />
          {locations.map((location) => (
            <CircleMarker
              key={location.user_id}
              center={[location.latitude, location.longitude]}
              radius={9}
              pathOptions={{ color: "#2563eb", fillColor: "#3b82f6", fillOpacity: 0.8 }}
            >
              <Popup>
                <div className="min-w-40">
                  <p className="font-semibold">{location.name || location.employee_id || "Employee"}</p>
                  {location.employee_id && <p className="text-xs">ID: {location.employee_id}</p>}
                  <p className="mt-1 text-xs">Updated: {formatCapturedAt(location.captured_at)}</p>
                  <p className="text-xs">Accuracy: ±{Math.round(location.accuracy_m)} m</p>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
        {!loading && locations.length === 0 && (
          <div className="flex items-center justify-center gap-2 px-4 py-3 text-sm text-slate-600">
            <FiMapPin aria-hidden="true" />
            No fresh opted-in locations from active shifts.
          </div>
        )}
      </div>
      <p className="text-xs text-slate-500">
        Map tiles are provided by OpenStreetMap. For production or high traffic, use a hosted tile
        provider or self-host tiles in line with its usage policy.
      </p>
    </section>
  );
}
