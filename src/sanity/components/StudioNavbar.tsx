"use client";

import React from "react";
import type { NavbarProps } from "sanity";
import { ExternalLink, Globe, Newspaper, Scale } from "lucide-react";

/**
 * Compact Democratisch Zaanstad logo voor linksboven in Sanity Studio.
 */
export function StudioLogo() {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "2px 4px",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/logo-dz-official.png?v=2"
        alt="Democratisch Zaanstad"
        style={{
          height: "32px",
          width: "auto",
          display: "block",
          objectFit: "contain",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span
          style={{
            fontFamily:
              "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
            fontWeight: 800,
            fontSize: "13px",
            color: "#174734",
            letterSpacing: "-0.02em",
            whiteSpace: "nowrap",
          }}
        >
          Democratisch Zaanstad
        </span>
        <span
          style={{
            fontFamily: "var(--font-google-sans), sans-serif",
            fontWeight: 600,
            fontSize: "10px",
            color: "#FE5000",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          CMS Beheer
        </span>
      </div>
    </div>
  );
}

/**
 * Aangepaste bovenbalk met herkenbare DZ Groen merkstrook en directe website-snelkoppelingen.
 */
export function StudioNavbar(props: NavbarProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          backgroundColor: "#174734",
          color: "#FFFFFF",
          padding: "8px 16px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          borderBottom: "2px solid #FE5000",
          fontFamily: "var(--font-google-sans), sans-serif",
          fontSize: "13px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              fontFamily:
                "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
              fontWeight: 800,
              letterSpacing: "-0.015em",
            }}
          >
            Democratisch Zaanstad
          </span>
          <span style={{ opacity: 0.45 }}>|</span>
          <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 400 }}>
            Gewoon Gezond Verstand — Beheerportaal
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <a
            href="/nieuws"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              borderRadius: "8px",
              backgroundColor: "rgba(255,255,255,0.12)",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "12px",
            }}
          >
            <Newspaper size={13} aria-hidden="true" />
            <span>Nieuws</span>
          </a>
          <a
            href="/standpunten"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              borderRadius: "8px",
              backgroundColor: "rgba(255,255,255,0.12)",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "12px",
            }}
          >
            <Scale size={13} aria-hidden="true" />
            <span>Standpunten</span>
          </a>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 12px",
              borderRadius: "8px",
              backgroundColor: "#FE5000",
              color: "#FFFFFF",
              textDecoration: "none",
              fontWeight: 700,
              fontSize: "12px",
            }}
          >
            <Globe size={13} aria-hidden="true" />
            <span>Bekijk website</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      {props.renderDefault(props)}
    </div>
  );
}
