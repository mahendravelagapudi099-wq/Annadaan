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
        html: `<div style="width:22px;height:22px;border-radius:9999px;background:#2D5A3D;border:3px solid #FAF8F4;box-shadow:0 2px 6px rgba(28,31,29,0.3);"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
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
      className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-[#E6E3DC] dark:border-[#2A2D2A] bg-[#EDF3EE]/40`}
      aria-label="Hyderabad Map"
    />
  );
}
