import Citation from "@/components/ui/citation";
import { SiteFrame } from "../components/ui/site-frame"
import EroadedPNG from "../assets/eroaded-watersheds.png"
import IndP from "@/components/ui/indented-paragraph";
import ExLink from "@/components/ui/external-link";

type Source = {
  citation: string;
  link: string;
}

const sources: Source[] = [{
  citation: '2001 Inventoried Roadless Areas (Alternative 1 - No action). US Forest Service Land Management Planning, 28 August 2026,',
  link: 'https://www.arcgis.com/home/item.html?id=8eb148842d2240fda62a271b5d9eee1e#overview'
}, {
  citation: 'Alternative 3 - Affected Environment (prohibitions removed). US Forest Service Land Management Planning, 28 August 2026,',
  link: 'https://www.arcgis.com/home/item.html?id=51486a0fb7f645b58af887cb61fb9d76#overview'
}, {
  citation: 'Bonta et al. “Comments on Proposed Roadless Rule Rescission and DEIS.” 6 October 2026,',
  link: 'https://oag.ca.gov/system/files/attachments/press-docs/2026-10-6-states-comment-letter-proposed-roadless-rule-rescission-and-accompanying-deis.pdf'
}, {
  citation: 'cb_2025_us_state_500k. US Census Bureau, 2025,',
  link: 'https://www2.census.gov/geo/tiger/GENZ2025/shp/cb_2025_us_state_5m.zip'
}, {
  citation: 'Forest Service Administrative Regions. US Forest Service Land Management Planning, 28 August 2026,',
  link: 'https://www.arcgis.com/home/item.html?id=4c93d40b15584be8a62f3a553d52eae9#overview'
}, {
  citation: 'National Forest System lands. US Forest Service Land Management Planning, 28 August 2026,',
  link: 'https://www.arcgis.com/home/item.html?id=cb1ffca529914f2aa092099a5499f9c5#overview'
}, {
  citation: 'Nelson, John. "Illuminate terrain with a custom hillshade." Esri, 9 July 2026,',
  link: 'https://learn.arcgis.com/en/projects/illuminate-terrain-with-a-custom-hillshade/'
}, {
  citation: 'Provinces/Territories, Cartographic Boundary File - 2016 Census. Statistics Canada, 22 November 2016,',
  link: 'https://www12.statcan.gc.ca/census-recensement/2011/geo/bound-limit/files-fichiers/2016/lpr_000b16a_e.zip'
}, {
  citation: 'Surface Water Drinking Water Source Areas. Oregon Department of Environmental Quality, 1 October 2025,',
  link: 'https://geohub.oregon.gov/datasets/163438b8162d4013a9852a29a813d6f0/about'
}, {
  citation: 'Surface Water Protection Areas. Washington State Department of Health, 26 October 2026,',
  link: 'https://geo.wa.gov/datasets/4152dbdfe30e4804be29ffd27a6c31e2/about'
}, {
  citation: '“USGS 1 Arc Second DEMs.” TNM Downloader - The National Map, US Geological Survey, 2013, 2018, 2024, 2025, 2026,',
  link: 'https://apps.nationalmap.gov/downloader'
}]

export function EroadedWatersheds() {
  return (
    <SiteFrame>
      <div className="flex flex-col md:gap-10 self-center bg-black p-2 md:p-10 max-w-400 rounded-sm">
        <div className="flex flex-col lg:flex-row gap-5 md:gap-10 self-center lg:items-start lg:top">
          <img className="lg:max-w-1/2 lg:max-h-screen lg:sticky lg:top-0 lg:py-5" src={EroadedPNG}/>
          <div className="px-2 md:px-0">
            <h1 className="text-lg text-center">GEOG 370 Cartography, Fall 2026, Oregon State University</h1>
            <h2 className="text-lg mbe-5 text-center">Explanatory Report</h2>
            <IndP>
              This map is intended to educate a general audience in the Pacific Northwest about the potential impact
              of the revision of the US Forest Service’s 2001 Roadless Rule. The impact is visualized in two ways.
            </IndP>
            <IndP>
              First, the three scenarios in the proposed revision (No Action, Rescind Rule, and Modify Boundaries)
              are presented. Rescind Rule and Modify Boundaries are symbolized by shape and color as categorical data.
              Black areas represent inventoried roadless areas affected by the Rescind Rule scenario while both orange
              and black areas represent inventoried roadless areas affected by both the Rescind Rule and the Modify
              Boundaries scenarios. Orange and black were chosen to contrast the more organic greens and blues of the
              rest of the map.
            </IndP>
            <IndP>
              The second method of impact visualization presents the boundaries of surface drinking watersheds that
              intersect with current Forest Service roadless areas. Data for surface drinking watersheds was obtained
              from Oregon GEOHub and Washington State Geospatial Open Data Portal. Selection was applied to the surface
              drinking watershed datasets to identify watersheds that intersect with roadless areas. Further selection
              eliminated redundant watersheds and watersheds only bordering roadless areas, while aggregation was
              applied for small, clustered watersheds. These affected watersheds are symbolized by shape, color, and
              typography as nominal data. Watershed polygons are transparent with a blue border and a white gradient
              outline. The dark border and light gradient outline help pull the watersheds up in the visual hierarchy
              away from the ground of the map.
            </IndP>
            <IndP>
              The ground of the map contains four elements: Oregon and Washington state borders, US Forest Service
              Lands, a custom hillshade, and an ocean polygon. State borders were obtained from 1:500,000 scale
              shapefiles from the US Census Bureau. Selection was then applied to the state borders dataset to obtain
              the borders for Oregon and Washington. These states are symbolized by shape and color using dark gray
              borders. US Forest Service Lands were obtained from the US Forest Service along with the inventoried
              roadless areas affected in the Rescind Rule and Modify Boundaries scenarios. Selection was then applied
              to all of the USFS datasets to narrow them down to areas in USFS Region 6: Pacific Northwest.
              A transparency of 25% and a Multiply layer blend were applied to the US Forest Service Lands layer to
              visualize the hillshade underneath. A custom hillshade was created using 1 arcsecond DEMs obtained from
              the US Geological Survey. DEMs were selected on the USGS website using the extent of the map layout,
              downloaded, and then merged using the Merge Rasters tool in ArcGIS Pro. A custom hillshade was then
              derived from these DEMs following the process in&nbsp;
              <ExLink href="https://learn.arcgis.com/en/projects/illuminate-terrain-with-a-custom-hillshade/">
                John Nelson's custom hillshade tutorial
              </ExLink>
              &nbsp;with a few key differences.
              First, no edge layer was added to the hillshade, and second, no compression was applied to the exported
              10,000 x 10,000 pixel image. These modifications created a high-resolution image without harsh, jagged
              edges. The hillshade used a dark gray to very light gray hypsometric tint with cubic interpolation
              resampling and a stretch type set to Esri, which emphasizes contrast in moderate values. The hillshade
              was set to an Overlay layer blend on top of a simple light green rectangle polygon to mimic a landscape
              with lower plant density. The ocean polygon was created by applying the Erase tool to a simple light
              blue rectangle polygon. The erase features included the full state borders shapefile as well as a
              province boundary shapefile obtained from Statistics Canada.
            </IndP>
            <IndP>
              This map uses a concordant type relationship with the Public Sans typeface. Public Sans was chosen due
              to its use in the US Web Design System, which is used by the USFS website. Affected watersheds are
              labeled in title case with a bold italic style and the same dark blue as the watershed borders.
              Larger watersheds use 10 pt font size while smaller watersheds use 8 pt font size to direct the
              viewer’s attention to larger watersheds and create intuitive associations in more densely labeled
              areas. Labels were placed inside the watershed boundaries when possible, but most labels were placed
              outside watershed boundaries in order to keep roadless areas unobscured. Label placement focused on
              legibility, association with the respective watershed, appropriate spacing, and layout balance.
              In cases where watershed labels overlaid US Forest Service Lands, a light green halo was applied with
              larger watersheds using a 1 pt halo and smaller watersheds using a 0.7 pt halo. Explanatory textboxes
              used 18 pt for headers and 12 pt for content. Textboxes were positioned in negative spaces to create
              an asymmetrical balance and to serve as informational checkpoints along a diagonal visual path through
              the map. A double alternating scale bar was chosen to give the map a more authoritative weight. 
              No directional indicator was chosen since the orientation of this map should be familiar to a general
              audience.
            </IndP>
            <IndP>
              This map uses the NAD 1983 USFS R6 Albers projected coordinate system. This PCS was chosen for several
              reasons. First, Oregon and Washington are split east and west by UTM Zones 10N and 11N. Second, Oregon
              Statewide Lambert places its standard parallels at 43 and 45.5 degrees North which creates mild
              distortion for all of Washington. Third and most simply, since this map is about roadless areas in
              USFS Region 6, it makes sense to use the projection developed for this specific region and context.
            </IndP>
            <h3 className="my-2 font-bold">Revision and Reflection</h3>
            <IndP>
              During the development of this map, I received a good amount of helpful feedback that helped me refine
              my design. I revised the subtitle of the map to mention drinking water sources due to the advice of
              our TA. Group comments from the design sketch discussion helped me determine that the USFS Region 6
              boundary should not be displayed but should be used for selection. While I did not change the color of
              the “road” part of my “eroaded” pun as suggested by our TA, I did create the custom hillshade in order
              to recolor it to avoid confusion. Finally, both comments from my discussion group and our TA provided
              helpful feedback on the visibility of watershed boundaries leading to a lot of experimentation in
              symbolization and their look in this final map.
            </IndP>
            <IndP>
              Overall, I think this map is well done and has a good alignment of thematic and visual hierarchy.
              With additional time I would like to experiment more with the placement of the explanatory text and
              legend as the current visual path through the map does not fully flow, especially when jumping between
              the legend and the descriptions of the alternatives/scenarios. At the data level, the surface drinking
              watersheds for Oregon and Washington are slightly different with Oregon using larger basins while
              Washington limits their dataset to just “protection areas.” Both datasets do a somewhat poor job of
              including the name of the related watershed, so I did a lot of manual referencing to locate the correct
              names (I hope). I would love to collaborate with those more knowledgeable about hydrology to not only
              describe these watersheds better, but to conduct geospatial and hydrological analysis to determine
              just how impacted these watersheds could be to recission of the Roadless Rule.
            </IndP>
            <h2 className="text-lg my-5 text-center">References</h2>
            {sources.map((source) => (
              <Citation citation={source.citation} link={source.link}/>
            ))}
          </div>
        </div>
      </div>
    </SiteFrame>
  )
}

export default EroadedWatersheds
