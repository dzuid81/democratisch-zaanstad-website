import type { StructureResolver } from "sanity/structure";
import {
  CheckCircle2,
  FileEdit,
  HelpCircle,
  MapPin,
  Megaphone,
  Newspaper,
  Settings,
  Tag,
  Users,
} from "lucide-react";

const NIEUWS_CATEGORIEEN = [
  "Wonen",
  "Veiligheid",
  "Verkeer",
  "Economie",
  "Groen & Erfgoed",
  "Zorg",
  "Jeugd & Sport",
  "Duurzaamheid",
  "Bestuur",
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Democratisch Zaanstad Beheer")
    .items([
      // 1. Nieuwsberichten met slimme mappen & categoriefilters
      S.listItem()
        .id("nieuwsbericht")
        .title("Nieuwsberichten")
        .icon(Newspaper)
        .child(
          S.list()
            .title("Nieuwsberichten")
            .items([
              S.documentTypeListItem("nieuwsbericht")
                .id("alle-nieuwsberichten")
                .title("Alle nieuwsberichten")
                .icon(Newspaper),
              S.listItem()
                .id("nieuws-concepten")
                .title("Concepten (nog niet live)")
                .icon(FileEdit)
                .child(
                  S.documentList()
                    .title("Concept-nieuwsberichten")
                    .schemaType("nieuwsbericht")
                    .filter(
                      '_type == "nieuwsbericht" && _id in path("drafts.**")'
                    )
                ),
              S.listItem()
                .id("nieuws-gepubliceerd")
                .title("Gepubliceerde berichten")
                .icon(CheckCircle2)
                .child(
                  S.documentList()
                    .title("Gepubliceerde nieuwsberichten")
                    .schemaType("nieuwsbericht")
                    .filter(
                      '_type == "nieuwsbericht" && !(_id in path("drafts.**"))'
                    )
                ),
              S.divider(),
              S.listItem()
                .id("nieuws-per-categorie")
                .title("Per categorie")
                .icon(Tag)
                .child(
                  S.list()
                    .title("Nieuws per categorie")
                    .items(
                      NIEUWS_CATEGORIEEN.map((categorie) =>
                        S.listItem()
                          .id(
                            `cat-${categorie
                              .toLowerCase()
                              .replace(/[^a-z0-9]+/g, "-")}`
                          )
                          .title(categorie)
                          .icon(Tag)
                          .child(
                            S.documentList()
                              .title(`Nieuws — ${categorie}`)
                              .schemaType("nieuwsbericht")
                              .filter(
                                '_type == "nieuwsbericht" && categorie == $categorie'
                              )
                              .params({ categorie })
                          )
                      )
                    )
                ),
            ])
        ),

      // 2. Standpunten
      S.documentTypeListItem("standpunt")
        .id("standpunt")
        .title("Standpunten (11 thema's)")
        .icon(Megaphone),

      S.documentTypeListItem("kernStandpunt")
        .id("kernStandpunt")
        .title("Standpunten per plaats")
        .icon(MapPin),

      S.divider(),

      // 3. Organisatie & contact
      S.documentTypeListItem("lid")
        .id("lid")
        .title("Onze mensen (Fractie & Bestuur)")
        .icon(Users),

      S.documentTypeListItem("faq")
        .id("faq")
        .title("Veelgestelde vragen (FAQ)")
        .icon(HelpCircle),

      S.divider(),

      // 4. Algemene site-instellingen (singleton)
      S.listItem()
        .id("siteInstellingen")
        .title("Site-instellingen")
        .icon(Settings)
        .child(
          S.document()
            .schemaType("siteInstellingen")
            .documentId("siteInstellingen")
            .title("Site-instellingen")
        ),
    ]);
