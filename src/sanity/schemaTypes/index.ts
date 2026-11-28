import type { SchemaTypeDefinition } from "sanity";
import { faqType } from "./faq";
import { kernStandpuntType } from "./kernStandpunt";
import { lidType } from "./lid";
import { nieuwsberichtType } from "./nieuwsbericht";
import { siteInstellingenType } from "./siteInstellingen";
import { standpuntType } from "./standpunt";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    nieuwsberichtType,
    standpuntType,
    kernStandpuntType,
    lidType,
    faqType,
    siteInstellingenType,
  ],
};
