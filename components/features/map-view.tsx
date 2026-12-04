"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { SCHOOL_COORDS } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";

export function MapView({ className }: { className?: string }) {
  const [MapInner, setMapInner] = useState<React.ComponentType | null>(null);
  const t = useTranslations("contactPage");

  useEffect(() => {
    let mounted = true;
    (async () => {
      const leaflet = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      const { MapContainer, TileLayer, Marker, Popup } = await import("react-leaflet");

      const icon = leaflet.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
      });

      function Inner() {
        return (
          <MapContainer
            center={[SCHOOL_COORDS.lat, SCHOOL_COORDS.lng]}
            zoom={14}
            scrollWheelZoom={false}
            className="h-full w-full rounded-2xl"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[SCHOOL_COORDS.lat, SCHOOL_COORDS.lng]} icon={icon}>
              <Popup>
                <strong>{SCHOOL_COORDS.label}</strong>
                <br />
                {siteConfig.address}
              </Popup>
            </Marker>
          </MapContainer>
        );
      }

      if (mounted) setMapInner(() => Inner);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className={className}>
      {MapInner ? (
        <MapInner />
      ) : (
        <div className="flex h-full min-h-[280px] items-center justify-center rounded-2xl bg-muted text-sm text-muted-foreground">
          {t("map")}
        </div>
      )}
    </div>
  );
}
