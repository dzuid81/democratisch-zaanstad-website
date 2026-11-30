import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Democratisch Zaanstad Beheer")
    .items([
      S.listItem()
        .title("Site-instellingen")
        .id("siteInstellingen")
        .child(
          S.document()
            .schemaType("siteInstellingen")
            .documentId("siteInstellingen")
            .title("Site-instellingen")
        ),
      S.divider(),
      S.documentTypeListItem("nieuwsbericht").title("Nieuwsberichten"),
      S.documentTypeListItem("standpunt").title("Standpunten (per thema)"),
      S.documentTypeListItem("kernStandpunt").title("Standpunten per plaats"),
      S.documentTypeListItem("lid").title("Onze mensen (Fractie & Bestuur)"),
      S.documentTypeListItem("faq").title("Veelgestelde vragen (FAQ)"),
    ]);
