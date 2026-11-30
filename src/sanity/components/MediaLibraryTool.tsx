"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useClient } from "sanity";
import { Check, Copy, ExternalLink, FileText, Image as ImageIcon, Search } from "lucide-react";
import { apiVersion } from "../env";

interface MediaAsset {
  _id: string;
  _type: "sanity.imageAsset" | "sanity.fileAsset";
  url: string;
  originalFilename?: string;
  size?: number;
  mimeType?: string;
  _createdAt: string;
  dimensions?: {
    width?: number;
    height?: number;
  };
  usedByCount: number;
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "Onbekend";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function MediaLibraryTool() {
  const client = useClient({ apiVersion });
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "images" | "files">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const query = `*[_type in ["sanity.imageAsset", "sanity.fileAsset"]] | order(_createdAt desc) {
      _id,
      _type,
      url,
      originalFilename,
      size,
      mimeType,
      _createdAt,
      "dimensions": metadata.dimensions,
      "usedByCount": count(*[references(^._id)])
    }`;

    client
      .fetch<MediaAsset[]>(query)
      .then((res) => {
        if (active) {
          setAssets(res || []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [client]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return assets.filter((item) => {
      if (filter === "images" && item._type !== "sanity.imageAsset") return false;
      if (filter === "files" && item._type !== "sanity.fileAsset") return false;
      if (!q) return true;
      const name = (item.originalFilename || item._id).toLowerCase();
      return name.includes(q);
    });
  }, [assets, filter, search]);

  const handleCopy = async (asset: MediaAsset) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset._id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === asset._id ? null : prev));
      }, 2000);
    } catch {
      // Negeer als klembord niet beschikbaar is
    }
  };

  return (
    <div
      style={{
        minHeight: "100%",
        backgroundColor: "#F6F3EE",
        color: "#1A2420",
        padding: "28px 20px 48px",
        fontFamily: "var(--font-google-sans), sans-serif",
      }}
    >
      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "20px",
            padding: "24px",
            border: "1px solid rgba(23, 71, 52, 0.10)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: "24px",
                fontWeight: 800,
                color: "#174734",
                fontFamily:
                  "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
              }}
            >
              Mediabibliotheek
            </h1>
            <p style={{ margin: "4px 0 0", fontSize: "14px", color: "#55615C" }}>
              Alle geüploade foto&apos;s en PDF-bestanden in Sanity. Advies volgens de
              huisstijl: houd webfoto&apos;s onder 400 KB.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <Search
                size={15}
                color="#55615C"
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Zoek op bestandsnaam…"
                style={{
                  padding: "9px 12px 9px 34px",
                  borderRadius: "10px",
                  border: "1px solid rgba(23, 71, 52, 0.2)",
                  backgroundColor: "#FAF8F5",
                  fontSize: "13px",
                  color: "#1A2420",
                  minWidth: "220px",
                }}
              />
            </div>

            <div style={{ display: "inline-flex", gap: "6px" }}>
              {[
                { key: "all", label: `Alles (${assets.length})` },
                {
                  key: "images",
                  label: `Foto's (${assets.filter((a) => a._type === "sanity.imageAsset").length})`,
                },
                {
                  key: "files",
                  label: `Bestanden (${assets.filter((a) => a._type === "sanity.fileAsset").length})`,
                },
              ].map((tab) => {
                const active = filter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key as "all" | "images" | "files")}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "10px",
                      border: active
                        ? "1px solid #174734"
                        : "1px solid rgba(23, 71, 52, 0.18)",
                      backgroundColor: active ? "#174734" : "#FFFFFF",
                      color: active ? "#FFFFFF" : "#174734",
                      fontSize: "12px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {loading ? (
          <p style={{ marginTop: "24px", fontSize: "14px", color: "#55615C" }}>
            Mediabibliotheek laden…
          </p>
        ) : filtered.length === 0 ? (
          <div
            style={{
              marginTop: "24px",
              backgroundColor: "#FFFFFF",
              borderRadius: "18px",
              padding: "40px 24px",
              textAlign: "center",
              color: "#55615C",
              border: "1px solid rgba(23, 71, 52, 0.10)",
            }}
          >
            Geen mediabestanden gevonden voor deze selectie.
          </div>
        ) : (
          <div
            style={{
              marginTop: "20px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
              gap: "16px",
            }}
          >
            {filtered.map((asset) => {
              const isImage = asset._type === "sanity.imageAsset";
              const isOversized = isImage && (asset.size || 0) > 400 * 1024;
              const isCopied = copiedId === asset._id;

              return (
                <div
                  key={asset._id}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: "1px solid rgba(23, 71, 52, 0.10)",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
                  }}
                >
                  <div
                    style={{
                      height: "170px",
                      background:
                        "linear-gradient(180deg, #EDE8E0 0%, #DFD8CC 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    {isImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`${asset.url}?w=460&auto=format`}
                        alt={asset.originalFilename || "Afbeelding"}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
                    ) : (
                      <FileText size={40} color="#174734" aria-hidden="true" />
                    )}

                    <span
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "10px",
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "3px 8px",
                        borderRadius: "999px",
                        backgroundColor: isOversized ? "#FE5000" : "#174734",
                        color: "#FFFFFF",
                      }}
                    >
                      {formatBytes(asset.size)}
                    </span>
                  </div>

                  <div
                    style={{
                      padding: "14px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                      flex: 1,
                    }}
                  >
                    <div
                      title={asset.originalFilename || asset._id}
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#1A2420",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      {isImage ? (
                        <ImageIcon size={13} color="#174734" aria-hidden="true" />
                      ) : (
                        <FileText size={13} color="#174734" aria-hidden="true" />
                      )}
                      <span
                        style={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {asset.originalFilename || asset._id}
                      </span>
                    </div>

                    <div style={{ fontSize: "12px", color: "#55615C" }}>
                      {isImage && asset.dimensions?.width && asset.dimensions?.height
                        ? `${asset.dimensions.width} × ${asset.dimensions.height} px · `
                        : ""}
                      Gebruikt in {asset.usedByCount}{" "}
                      {asset.usedByCount === 1 ? "item" : "items"}
                    </div>

                    <div
                      style={{
                        marginTop: "auto",
                        paddingTop: "6px",
                        display: "flex",
                        gap: "8px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleCopy(asset)}
                        style={{
                          flex: 1,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "5px",
                          padding: "7px 10px",
                          borderRadius: "8px",
                          border: "1px solid rgba(23, 71, 52, 0.2)",
                          backgroundColor: isCopied ? "#174734" : "#FAF8F5",
                          color: isCopied ? "#FFFFFF" : "#174734",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {isCopied ? (
                          <>
                            <Check size={13} aria-hidden="true" />
                            <span>Gekopieerd</span>
                          </>
                        ) : (
                          <>
                            <Copy size={13} aria-hidden="true" />
                            <span>Kopieer URL</span>
                          </>
                        )}
                      </button>

                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open bestand in nieuw venster"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "7px 10px",
                          borderRadius: "8px",
                          border: "1px solid rgba(23, 71, 52, 0.2)",
                          backgroundColor: "#FFFFFF",
                          color: "#174734",
                          textDecoration: "none",
                        }}
                      >
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
