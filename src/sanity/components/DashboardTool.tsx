"use client";

import React, { useEffect, useState } from "react";
import { useClient } from "sanity";
import { useRouter } from "sanity/router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileEdit,
  FolderKanban,
  HelpCircle,
  MapPin,
  Megaphone,
  Newspaper,
  Plus,
  Settings,
  Users,
} from "lucide-react";
import { apiVersion } from "../env";

interface RecentDoc {
  _id: string;
  _type: string;
  _updatedAt: string;
  label: string;
}

interface DashboardStats {
  nieuwsGepubliceerd: number;
  nieuwsConcepten: number;
  standpunten: number;
  plaatsen: number;
  leden: number;
  faq: number;
  recent: RecentDoc[];
}

const TYPE_META: Record<string, { label: string; bg: string }> = {
  nieuwsbericht: { label: "Nieuws", bg: "#FE5000" },
  standpunt: { label: "Standpunt", bg: "#174734" },
  kernStandpunt: { label: "Plaats", bg: "#205C44" },
  lid: { label: "Team", bg: "#2B2B2B" },
  faq: { label: "FAQ", bg: "#4A5E56" },
  siteInstellingen: { label: "Instellingen", bg: "#174734" },
};

const DASHBOARD_STYLES = `
  .dz-dash-grid {
    margin-top: 24px;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    align-items: start;
  }

  /* Mobiel: eerst de 6 snelkoppelingen (rechts op desktop), daarna Spiekbrief + Laatst bijgewerkt */
  .dz-dash-col-right {
    order: 1;
  }

  .dz-dash-col-left {
    order: 2;
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  /* Desktop (>= 900px): exact 50% links / 50% rechts onder de groene welkomstbanner */
  @media (min-width: 900px) {
    .dz-dash-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .dz-dash-col-left {
      order: 1;
    }

    .dz-dash-col-right {
      order: 2;
    }
  }

  .dz-dash-row {
    transition: background-color 150ms ease, border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
  }

  .dz-dash-row:hover {
    background-color: #FFFFFF !important;
    border-color: rgba(23, 71, 52, 0.28) !important;
    box-shadow: 0 4px 14px rgba(23, 71, 52, 0.08);
    transform: translateY(-1px);
  }

  .dz-dash-row:focus-visible,
  .dz-dash-btn-primary:focus-visible,
  .dz-dash-btn-outline:focus-visible {
    outline: 3px solid #FE5000;
    outline-offset: 2px;
  }

  .dz-dash-btn-primary {
    transition: background-color 150ms ease, box-shadow 150ms ease;
  }

  .dz-dash-btn-primary:hover {
    background-color: #FE5000 !important;
    box-shadow: 0 6px 16px rgba(254, 80, 0, 0.24) !important;
  }

  .dz-dash-btn-outline {
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
  }

  .dz-dash-btn-outline:hover {
    background-color: #FE5000 !important;
    border-color: #FE5000 !important;
    color: #FFFFFF !important;
  }
`;

function formatDutchDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("nl-NL", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function DashboardTool() {
  const client = useClient({ apiVersion });
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const query = `{
      "nieuwsGepubliceerd": count(*[_type == "nieuwsbericht" && !(_id in path("drafts.**"))]),
      "nieuwsConcepten": count(*[_type == "nieuwsbericht" && _id in path("drafts.**")]),
      "standpunten": count(*[_type == "standpunt" && !(_id in path("drafts.**"))]),
      "plaatsen": count(*[_type == "kernStandpunt" && !(_id in path("drafts.**"))]),
      "leden": count(*[_type == "lid" && !(_id in path("drafts.**"))]),
      "faq": count(*[_type == "faq" && !(_id in path("drafts.**"))]),
      "recent": *[_type in ["nieuwsbericht", "standpunt", "kernStandpunt", "lid", "faq", "siteInstellingen"]] | order(_updatedAt desc)[0...6]{
        _id,
        _type,
        _updatedAt,
        "label": coalesce(titel, thema, wijk, naam, vraag, "Site-instellingen")
      }
    }`;

    client
      .fetch<DashboardStats>(query)
      .then((res) => {
        if (active) {
          setStats(res);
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

  const openNewDoc = (type: string) => {
    router.navigateIntent("create", { type });
  };

  const openExistingDoc = (id: string, type: string) => {
    const cleanId = id.replace(/^drafts\./, "");
    router.navigateIntent("edit", { id: cleanId, type });
  };

  const openSection = (sectionPath: string) => {
    router.navigateUrl({ path: `/studio/beheer/${sectionPath}` });
  };

  const cards = [
    {
      title: "Nieuwsberichten",
      count: stats ? stats.nieuwsGepubliceerd : "—",
      sub:
        stats && stats.nieuwsConcepten > 0
          ? `${stats.nieuwsConcepten} concept${stats.nieuwsConcepten === 1 ? "" : "en"} in bewerking`
          : "Plaats actueel lokaal nieuws",
      icon: Newspaper,
      accent: "#FE5000",
      onClick: () => openSection("nieuwsbericht"),
    },
    {
      title: "Standpunten",
      count: stats ? stats.standpunten : "—",
      sub: "De 11 hoofdthema's voor Zaanstad",
      icon: Megaphone,
      accent: "#174734",
      onClick: () => openSection("standpunt"),
    },
    {
      title: "Standpunten per plaats",
      count: stats ? stats.plaatsen : "—",
      sub: "Assendelft t/m Zaandijk",
      icon: MapPin,
      accent: "#205C44",
      onClick: () => openSection("kernStandpunt"),
    },
    {
      title: "Onze mensen",
      count: stats ? stats.leden : "—",
      sub: "Fractie, bestuur & portretten",
      icon: Users,
      accent: "#174734",
      onClick: () => openSection("lid"),
    },
    {
      title: "Veelgestelde vragen",
      count: stats ? stats.faq : "—",
      sub: "FAQ op de contactpagina",
      icon: HelpCircle,
      accent: "#205C44",
      onClick: () => openSection("faq"),
    },
    {
      title: "Site-instellingen",
      count: "1",
      sub: "Contact, socials, banners & PDF",
      icon: Settings,
      accent: "#2B2B2B",
      onClick: () => openExistingDoc("siteInstellingen", "siteInstellingen"),
    },
  ];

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
      <style dangerouslySetInnerHTML={{ __html: DASHBOARD_STYLES }} />

      <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
        {/* Welkomstbanner op rustig wit vlak — bepaalt de volledige breedte (1180px) */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            color: "#1A2420",
            borderRadius: "24px",
            padding: "28px 32px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            border: "1px solid rgba(23, 71, 52, 0.12)",
            boxShadow: "0 8px 28px rgba(23, 71, 52, 0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "22px",
              flexWrap: "wrap",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-dz-official.png"
              alt="Democratisch Zaanstad"
              style={{
                height: "64px",
                width: "auto",
                display: "block",
                flexShrink: 0,
                filter: "drop-shadow(0 4px 10px rgba(23, 71, 52, 0.12))",
              }}
            />
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: "#174734",
                  backgroundColor: "rgba(23, 71, 52, 0.08)",
                  padding: "4px 10px",
                  borderRadius: "999px",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "999px",
                    backgroundColor: "#FE5000",
                    display: "inline-block",
                  }}
                />
                <span>Gewoon Gezond Verstand</span>
              </div>
              <h1
                style={{
                  margin: "8px 0 6px",
                  fontSize: "28px",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  color: "#174734",
                  fontFamily:
                    "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
                }}
              >
                Welkom in het beheerportaal
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: "15px",
                  color: "#55615C",
                  maxWidth: "560px",
                  lineHeight: 1.5,
                }}
              >
                Beheer hier alle nieuwsberichten, standpunten, teamleden en
                instellingen van Democratisch Zaanstad. Na publicatie verschijnen
                aanpassingen automatisch op de website.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <button
              type="button"
              onClick={() => openNewDoc("nieuwsbericht")}
              className="dz-dash-btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#174734",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "12px",
                padding: "12px 18px",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(23, 71, 52, 0.16)",
              }}
            >
              <Plus size={16} aria-hidden="true" />
              <span>Nieuw nieuwsbericht</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="dz-dash-btn-outline"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#FFFFFF",
                color: "#174734",
                border: "2px solid #174734",
                borderRadius: "12px",
                padding: "10px 16px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              <span>Open website</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 2 kolommen (50% / 50% op desktop), exact even breed als de groene banner */}
        <div className="dz-dash-grid">
          {/* LINKERKOLOM (desktop): Huisstijl-spiekbrief boven, Laatst bijgewerkt daaronder */}
          <div className="dz-dash-col-left">
            {/* 1. Huisstijl-spiekbrief voor redacteuren */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(23, 71, 52, 0.10)",
                borderLeft: "4px solid #FE5000",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.03)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <BookOpen size={18} color="#FE5000" aria-hidden="true" />
                <h2
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#174734",
                    fontFamily:
                      "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
                  }}
                >
                  Huisstijl-spiekbrief voor redacteuren
                </h2>
              </div>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "11px",
                  fontSize: "14px",
                  lineHeight: 1.5,
                  color: "#1A2420",
                }}
              >
                {[
                  {
                    title: "Toon & aanspreekvorm",
                    text: "Schrijf informeel maar respectvol met je / jij / jouw op helder B1-niveau (korte, actieve zinnen zonder ambtelijk jargon).",
                  },
                  {
                    title: "Partijnaam & gebied",
                    text: "Schrijf in teksten altijd voluit Democratisch Zaanstad (niet 'DZ') en gebruik de term dorpen en wijken.",
                  },
                  {
                    title: "Geen emoji's op de website",
                    text: "Gebruik geen emoji's in nieuwsberichten, standpunten of profielteksten (bewaar die voor WhatsApp en sociale media).",
                  },
                  {
                    title: "Foto's & snelheid",
                    text: "Upload foto's bij voorkeur als WebP of JPG onder 400 KB (nieuwsfoto's 16:10 of 16:9, portretten staand 3:4 op 600×800 px) en vul altijd een alt-tekst in.",
                  },
                  {
                    title: "Concept & publiceren",
                    text: "Wijzigingen worden automatisch als concept bewaard. Zodra je op Publish klikt, staat het bericht binnen ongeveer 60 seconden live.",
                  },
                ].map((tip) => (
                  <li
                    key={tip.title}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      color="#FE5000"
                      style={{ marginTop: "3px", flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <div>
                      <strong style={{ color: "#174734" }}>{tip.title}:</strong>{" "}
                      <span style={{ color: "#55615C" }}>{tip.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Laatst bijgewerkt */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(23, 71, 52, 0.10)",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.03)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "16px",
                }}
              >
                <FileEdit size={18} color="#174734" aria-hidden="true" />
                <h2
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#174734",
                    fontFamily:
                      "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
                  }}
                >
                  Laatst bijgewerkt
                </h2>
              </div>

              {loading ? (
                <p style={{ margin: 0, fontSize: "14px", color: "#55615C" }}>
                  Overzicht laden…
                </p>
              ) : stats && stats.recent.length > 0 ? (
                <div
                  style={{ display: "flex", flexDirection: "column", gap: "8px" }}
                >
                  {stats.recent.map((doc) => {
                    const isDraft = doc._id.startsWith("drafts.");
                    const meta = TYPE_META[doc._type] || {
                      label: doc._type,
                      bg: "#55615C",
                    };
                    return (
                      <button
                        key={doc._id}
                        type="button"
                        onClick={() => openExistingDoc(doc._id, doc._type)}
                        className="dz-dash-row"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "12px",
                          width: "100%",
                          textAlign: "left",
                          padding: "11px 14px",
                          borderRadius: "12px",
                          border: "1px solid rgba(23, 71, 52, 0.08)",
                          backgroundColor: "#FAF8F5",
                          cursor: "pointer",
                        }}
                      >
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              flexWrap: "wrap",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                color: "#FFFFFF",
                                backgroundColor: meta.bg,
                                padding: "2px 8px",
                                borderRadius: "999px",
                              }}
                            >
                              {meta.label}
                            </span>
                            {isDraft && (
                              <span
                                style={{
                                  fontSize: "11px",
                                  fontWeight: 700,
                                  color: "#FE5000",
                                  backgroundColor: "rgba(254, 80, 0, 0.10)",
                                  padding: "2px 8px",
                                  borderRadius: "999px",
                                }}
                              >
                                Concept
                              </span>
                            )}
                          </div>
                          <div
                            style={{
                              marginTop: "4px",
                              fontSize: "14px",
                              fontWeight: 700,
                              color: "#1A2420",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {doc.label}
                          </div>
                          <div style={{ fontSize: "12px", color: "#55615C" }}>
                            {formatDutchDate(doc._updatedAt)}
                          </div>
                        </div>
                        <ArrowRight
                          size={15}
                          color="#174734"
                          style={{ flexShrink: 0 }}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p style={{ margin: 0, fontSize: "14px", color: "#55615C" }}>
                  Nog geen recente wijzigingen gevonden.
                </p>
              )}
            </div>
          </div>

          {/* RECHTERKOLOM (desktop) / EERSTE OP MOBIEL: 6 compacte horizontale kaarten onder elkaar */}
          <div className="dz-dash-col-right">
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "24px",
                border: "1px solid rgba(23, 71, 52, 0.10)",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.03)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "16px",
                }}
              >
                <FolderKanban size={18} color="#174734" aria-hidden="true" />
                <h2
                  style={{
                    margin: 0,
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#174734",
                    fontFamily:
                      "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
                  }}
                >
                  Inhoud beheren
                </h2>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {cards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.title}
                      type="button"
                      onClick={card.onClick}
                      className="dz-dash-row"
                      style={{
                        width: "100%",
                        textAlign: "left",
                        backgroundColor: "#FAF8F5",
                        border: "1px solid rgba(23, 71, 52, 0.09)",
                        borderRadius: "14px",
                        padding: "14px 16px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "14px",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "42px",
                          height: "42px",
                          borderRadius: "12px",
                          backgroundColor: `${card.accent}14`,
                          color: card.accent,
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </span>

                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: "15px",
                            fontWeight: 700,
                            color: "#1A2420",
                            lineHeight: 1.25,
                          }}
                        >
                          {card.title}
                        </div>
                        <div
                          style={{
                            marginTop: "2px",
                            fontSize: "13px",
                            color: "#55615C",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {card.sub}
                        </div>
                      </div>

                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "10px",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            minWidth: "34px",
                            textAlign: "center",
                            padding: "4px 10px",
                            borderRadius: "999px",
                            backgroundColor: "#FFFFFF",
                            border: "1px solid rgba(23, 71, 52, 0.12)",
                            fontSize: "15px",
                            fontWeight: 800,
                            color: "#174734",
                            fontFamily:
                              "var(--font-google-sans-flex), var(--font-google-sans), sans-serif",
                          }}
                        >
                          {loading ? "…" : card.count}
                        </span>
                        <ArrowRight
                          size={16}
                          color="#FE5000"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
