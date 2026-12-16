import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Photograph Credits",
  description: "The photographers and licences behind the photographs used on Eavesbook, all from Wikimedia Commons.",
  alternates: { canonical: "/credits" },
};

const CREDITS = [
  { by: "Shixart1985", page: "https://commons.wikimedia.org/wiki/File:Wooden_house_with_porch_and_garden_in_countryside.jpg", licence: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0" },
  { by: "Kellshan", page: "https://commons.wikimedia.org/wiki/File:House_with_spring_flowers-2018.jpg", licence: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
  { by: "Shixart1985", page: "https://commons.wikimedia.org/wiki/File:Lawn_mower_on_the_grass_closeup.jpg", licence: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0" },
  { by: "NPS Photo", page: "https://commons.wikimedia.org/wiki/File:After_Repair-_Gutter_at_Historic_Gymnasium_(3d72a48e-155d-4519-3ed2-1889be2eb425).JPG", licence: "Public domain", url: "https://creativecommons.org/publicdomain/mark/1.0/" },
  { by: "anoldent", page: "https://commons.wikimedia.org/wiki/File:Asheville_NC_January_2022_Winter_-_house_in_snow.jpg", licence: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0" },
  { by: "Lukeroberts", page: "https://commons.wikimedia.org/wiki/File:Modern-Trade-Painter.jpg", licence: "CC BY-SA 2.5", url: "https://creativecommons.org/licenses/by-sa/2.5" },
  { by: "Nikolai Twin", page: "https://commons.wikimedia.org/wiki/File:Smoke_detector_Z.jpg", licence: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
  { by: "Jon Sullivan", page: "https://commons.wikimedia.org/wiki/File:Chimney_red.jpg", licence: "Public domain", url: "https://creativecommons.org/publicdomain/mark/1.0/" },
  { by: "Downtowngal", page: "https://commons.wikimedia.org/wiki/File:Tankless_water_heaters.jpg", licence: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0" },
];

export default function CreditsPage() {
  return (
    <LegalPage title="Photograph credits" path="/credits">
      <p>Every photograph on this site comes from Wikimedia Commons under the licence shown. Photographs were resized and cropped to fit the layout.</p>
      <ul>
        {CREDITS.map((c) => (
          <li key={c.page}>
            <a href={c.page} target="_blank" rel="noopener">
              {c.by}
            </a>
            ,{" "}
            <a href={c.url} target="_blank" rel="noopener">
              {c.licence}
            </a>
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
