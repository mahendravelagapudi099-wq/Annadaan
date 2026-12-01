"use client";

import React, { useEffect, useRef } from "react";
import type { LatLng } from "@/lib/geo";
import { HYDERABAD_CENTER } from "@/lib/geo";

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
}

interface MapViewProps {
  center?: LatLng;
  zoom?: number;
  markers?: MapMarker[];
  interactivePin?: boolean;
  onPinChange?: (coords: LatLng) => void;
  heightClass?: string;
}

export function MapView({
  center = HYDERABAD_CENTER,
  zoom = 12,
  markers = [],
  interactivePin = false,
  onPinChange,
  heightClass = "h-64",
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      if (!containerRef.current) return;
      const L = (await import("leaflet")).default;

      if (cancelled || !containerRef.current) return;

      // Clean up any existing instance on re-render
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      const map = L.map(containerRef.current).setView([center.lat, center.lng], zoom);
      mapRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: "annadaan-map-pin",
        html: `<div style="width:24px;height:24px;border-radius:9999px;background:#2E7D32;border:3px solid #FFF8EE;box-shadow:0 2px 6px rgba(0,0,0,0.35);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      const activeMarkers =
        markers.length > 0
          ? markers
          : [{ id: "center", lat: center.lat, lng: center.lng, title: "Selected Location" }];

      let draggableMarker: import("leaflet").Marker | null = null;

      activeMarkers.forEach((m) => {
        const marker = L.marker([m.lat, m.lng], {
          icon: pinIcon,
          draggable: interactivePin,
        }).addTo(map);

        if (m.title) {
          marker.bindPopup(
            `<strong>${m.title}</strong>${m.subtitle ? `<br/><span>${m.subtitle}</span>` : ""}`
          );
        }

        if (interactivePin) {
          draggableMarker = marker;
          marker.on("dragend", () => {
            const pos = marker.getLatLng();
            onPinChange?.({
              lat: Math.round(pos.lat * 10000) / 10000,
              lng: Math.round(pos.lng * 10000) / 10000,
            });
          });
        }
      });

      if (interactivePin) {
        map.on("click", (e: import("leaflet").LeafletMouseEvent) => {
          const coords = {
            lat: Math.round(e.latlng.lat * 10000) / 10000,
            lng: Math.round(e.latlng.lng * 10000) / 10000,
          };
          if (draggableMarker) {
            draggableMarker.setLatLng([coords.lat, coords.lng]);
          }
          onPinChange?.(coords);
        });
      }
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [center.lat, center.lng, zoom, interactivePin, markers, onPinChange]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-[#E5E7EB] dark:border-gray-700 bg-[#E8F5E9]/40`}
      aria-label="Hyderabad Map"
    />
  );
}
