import { SiteFrame } from "./SiteFrame"

type Entry = {
  citation: string;
  link?: string;
  summary: string;
  reflection: string;
}

const entries: Entry[] = [{
  citation: 'Baah, K., Dubey, B., Harvey, R., & McBean, E. (2015). A risk-based approach to sanitary sewer pipe asset management. The Science of the Total Environment, 505, 1011–1017.',
  link: 'https://doi.org/10.1016/j.scitotenv.2014.10.040',
  summary: 'The authors used ArcGIS to create a weighted scoring matrix to assess the consequence of failure (CoF) in sanitary sewer pipes. In addition to factors identified in previous studies, this study added proximity to deteriorated stormwater pipes as a risk factor in the scoring matrix. The scoring matrix was applied to the sanitary sewer system of a medium sized city in southern Ontario, Canada. Data and shapefiles from the city’s ArcGIS geodatabase were used for inputs to the risk factors scoring matrix. The authors then classified the CoF of each pipe using Jenks natural breaks. The results indicated that 6% of the city’s sanitary sewer pipes had a high to very high CoF while 3.5% of pipes had a high risk of failure.',
  reflection: 'This study shows that proactive analysis of a sewer system can help identify areas of investment and repair. Inclusion of proximity to deteriorated stormwater pipes to the scoring matrix is relevant for cities in the Pacific Northwest with separated sewer systems but not applicable to cities with combined sewer systems such as Portland. This study also highlights how existing data within a city’s geodatabase can be used for novel analysis.'
}, {
  citation: 'Baker, A., Brenneman, E., Chang, H., McPhillips, L., & Matsler, M. (2019). Spatial analysis of landscape and sociodemographic factors associated with green stormwater infrastructure distribution in Baltimore, Maryland and Portland, Oregon. The Science of the Total Environment, 664, 461–473.',
  link: 'https://doi.org/10.1016/j.scitotenv.2019.01.417',
  summary: 'Analysis of green stormwater infrastructure (GSI) density at both the census block group (CBG) and census tract scales yielded no common landscape or sociodemographic factors between Portland and Baltimore, but analysis did illuminate distinct spatial patterns and correlations for each city. The authors used ArcMap 10.5 to conduct exploratory regression using data from digital elevation models, impervious surface coverages, land uses, sewer systems, buildings, and censuses. Baltimore’s GSI density was essentially random, but was spatially correlated at the CBG level with areas of low population density, high percentages of green space, and high percentages of impervious surfaces. At the census tract level, Baltimore’s GSI was spatially correlated with high elevations, high percentages of poverty, high tax lot values, small building sizes, and low percentages of monolingual English speakers. Unlike Baltimore, Portland’s GSI density was clustered with notable high clustering in outer Southeast Portland. High sewer system pipe density and low incomes were spatially correlated with GSI across both CBG and census tract scales. The CBG scale also saw spatial relations with low percentages in A/B soil and low percentages of White residents while the census tract scale was spatially correlated with newer buildings.',
  reflection: 'This study demonstrates the real world effects of policies on the distribution of green stormwater infrastructure. The authors emphasize that temporal analysis of policy can assist in understanding spatial relationships, which I found quite eye-opening. This study also shows the importance of scale in spatial relationships since correlations did not always stay the same across the CBG and census tract scales.'
}, {
  citation: 'Kruszyński, W., & Dawidowicz, J. (2020). Computer Modeling of Water Supply and Sewerage Networks as a Tool in an Integrated Water and Wastewater Management System in Municipal Enterprises. Journal of Ecological Engineering, 21(2), 261–266.',
  link: 'https://doi.org/10.12911/22998993/117533',
  summary: 'The authors described the benefits of using hydrodynamic modeling and a GIS for water and wastewater systems. The authors noted that several commercial GIS products (Bentley Systems, MIKE Powered by DHI, and Stanet) are available in their region (Poland) as well as open source alternatives. An anonymous municipality was used to explore the capabilities of integrating hydrodynamic models with GIS. The simulated results showed that the age of water within the system could be reduced by 10.72%. The authors defined a target reduction of 20% in both water age and areas of slow velocities as well as a target reduction of 12% for water loss. The authors predicted a 10% reduction in areas under pressure during rain events in the municipality’s sewer network.',
  reflection: 'In the Pacific Northwest, open source alternatives such as QGIS could be combined with hydrodynamic modeling to improve water and wastewater systems in smaller municipalities. The authors note that careful consideration of software products before integration is crucial for cost-effective improvements. While expansive and detailed consideration might not be within scope or budget for small municipalities, state governments could evaluate various GIS products across all municipalities and provide guidance and recommendations for municipalities at certain scales.'
}, {
  citation: 'Orgoványi, P., & Karches, T. (2024). GIS-Based Model Parameter Enhancement for Urban Water Utility Networks. Urban Science, 8(2), 35.',
  link: 'https://doi.org/10.3390/urbansci8020035',
  summary: 'This study describes a technique for time, labor, and cost-effective modeling of water utility networks. The authors accomplished this by geocoding usage data from a small Central European city’s water utility billing system. The geocoded consumption data was then combined with a base network topology to produce consumption heat maps of the netowrk’s demand nodes using the following methods: arithmetic mean, zone delineation based on streets, manual determination, and Thiessen polygons. The results showed that the Thiessen polygon method had the lowest disparity with the manual method while being significantly less time-consuming.',
  reflection: 'Combining consumption data from the billing system with a water utility network model seems to be significantly time and cost-effective, especially when using Thiessen polygons to determine the areas of influence for each demand node. In the Pacific Northwest, this approach may work well for small municipalities. For larger cities, this technique could serve as an initial model that is then further refined manually.'
}, {
  citation: 'Permatasari, R., Firda, A., Natakusumah, D. K., Yaylacı, M., & Ammarullah, M. I. (2026). Spatial assessment of watershed hydrological characteristics for biosustainable water resource management in Palembang City, Indonesia: a geographic information system (GIS)–analytical hierarchy process (AHP) approach. Geocarto International, 41(1).',
  link: 'https://doi.org/10.1080/10106049.2026.2714596',
  summary: 'The authors assessed the spatial distributions of land use, rainfall, elevation, slope, erosion, and sedimentation within the Palembang City watershed to identify potential areas for biosustainable water resources. Land use data was derived from Landsat 9 Operational Land Imager-2 satellite imagery. Kriging interpolation was applied to rainfall data from the Meteorology, Climatology, and Geophysics Agency of South Sumatra to create a continuous field. Elevation data was obtained from National DEM. Subwatersheds were identified using GIS methods. Soil types and sediment transport were derived from stratified random sampling of soil and sediment in the Palembang City watershed. The results showed the highest potential sites were in the northern and northwestern areas of Palembang and the lowest potential sites were in the northeastern and eastern areas.',
  reflection: 'This study provides expansive detail on the use of a GIS-AHP framework for biosustainable water resource management. The ability of this framework to consider and rank multiple criteria facilitates comprehensive analysis of tropical river basins and could be expanded to other environments such as the Pacific Northwest. However, since AHP rankings are based on judgements from experts, there remains a degree of subjectivity that can influence results.'
}, {
  citation: 'Puchol-Salort, P., O’Keeffe, J., van Reeuwijk, M., & Mijic, A. (2021). An urban planning sustainability framework: Systems approach to blue green urban design. Sustainable Cities and Society, 66, Article 102677.',
  link: 'https://doi.org/10.1016/j.scs.2020.102677',
  summary: 'The authors presented an Urban Planning Sustainability Framework (UPSUF) that was used to evaluate change in Urban Ecosystem Services (UES) in potential development plans for Thamesmead, London. The framework extended the Natural Capital Planning Tool (NCPT) described in a previous study. Spatial and temporal analysis and visualization were limited in NCPT which prompted the authors to incorporate GIS. The authors used QGIS to visualize the land-use classifications of the current site as well as those of the proposed scenarios. The results showed that a traditional development plan would have a negative effect on UES while three scenarios focused on Blue-Green Infrastructure (BGI) would have net-positive effects on UES.',
  reflection: 'This study demonstrates the importance of sustainability in urban development. While the framework described seems promising, it is limited to two types of green infrastructure buildings: buildings with green roofs and buildings with green walls. The framework does however incorporate input and feedback from water companies which produce a Water Resource Management Plan as part of the planning stage. The framework is robust enough that it could be adapted to a Pacific Northwest context. However as the authors note, the framework should be improved to incorporate cost-benefit analysis, future maintenance, and long-term benefits of the BGI in each scenario.'
}, {
  citation: 'Storck, P., Bowling, L., Wetherbee, P., & Lettenmaier, D. (1998). Application of a GIS‐based distributed hydrology model for prediction of forest harvest effects on peak stream flow in the Pacific Northwest. Hydrological Processes, 12(6), 889–904.',
  link: 'https://doi.org/10.1002/(SICI)1099-1085(199805)12:6<889::AID-HYP661>3.0.CO;2-P',
  summary: 'The authors investigated an application of the Distributed Hydrology-Soil-Vegetation Model (DHSVM) in modeling peak stream flows after forest harvesting. Three basins were modeled: North Fork Snoqualmie River, Little Naches River, and Hard and Ware Creek. GIS methods were used in data pre- and post-processing. The model showed forest harvesting contributed to increased early season snow melt in the lower elevations and south facing slopes of the North Fork Snoqualmie River basin. For the Little Naches River basin, the model showed that forest harvesting impacted higher elevations the most. Finally, for the Hard/Ware Creek basin, DHSVM showed forest roads were responsible for a 17.4% increase in peak stream flow for Hard Creek and a 16.2% increase for Ware Creek.',
  reflection: 'This study showcases how GIS has been used in detailed watershed modeling for decades. The model presented shows how GIS can be used in the planning stages of forest management to model the impacts of forest harvesting. The impact of forest harvesting and forest roads is directly relevant to today as the US Forest Service is considering rescinding the 2001 Roadless Rule.'
}, {
  citation: 'Talbot, R., Granek, E., Chang, H., Wood, R., & Brander, S. (2022). Spatial and temporal variations of microplastic concentrations in Portland’s freshwater ecosystems. The Science of the Total Environment, 833, Article 155143.',
  link: 'https://doi.org/10.1016/j.scitotenv.2022.155143',
  summary: 'In order to understand spatial and temporal distributions of freshwater microplastics along an urban-rural gradient, the authors sampled river water from ten sites along the Clackamas River and Johnson Creek watersheds. Samples were taken in August and September of 2020 as well as February of 2021. Data from the samples were then compared to streamflow and precipitation data acquired from USGS and the City of Portland HYDRA Rainfall Network. The authors used ArcHydro Tools to create subwatersheds for each site, and used ArcGIS Desktop 10.8.1 to derive land cover percentages within the subwatersheds as well as within a 500 meter nearstream buffer for each site. Analysis suggested that the nearstream areas may contribute more to microplastic concentrations than subwatersheds, which aligns with previous research.',
  reflection: 'This study notes that little research into freshwater microplastics has been done, especially along wide-ranging urban-rural gradients. While this study contributes to knowledge about microplastics in freshwater resources around Portland, it also raises awareness that more studies should be done to identify potential impacts. The influence of nearstream buffers on microplastic concentrations showcases their importance in future studies and policymaking.'
}, {
  citation: 'Wang, X., & Xie, H. (2018). A Review on Applications of Remote Sensing and Geographic Information Systems (GIS) in Water Resources and Flood Risk Management. Water (Basel), 10(5), 608.',
  link: 'https://doi.org/10.3390/w10050608',
  summary: 'This article summarizes twelve papers and highlights the importance of remote sensing and GIS in the published results. The topics of these papers are grouped into the following categories: water resources mapping and management, rainfall measurements and storm hyetography, rainfall runoff prediction and flood forecasting, and water body and flood mapping. For water resources, remote sensing and GIS have enabled comparison between 3D and 2D areas of glaciers, measurement of soil moisture without damage to soil layer structures, measurement of land subsidence and groudwater drawdown, and accurate and fast turfgrass classification from UAV video. For rainfall measurements and storm hyetography, one study compared two remote sensing products, GPM IMERG and TMPA 3B42V7, with IMERG delivering better results, while another study improved on the Huff curve design storm for use in metropolitan Guangzhou, China. In the rainfall runoff prediction and flood forecasting category, each study developed a new model by combining previous models and techniques to increase the scope and accuracy of modeled events and areas. Finally, studies in water body and flood mapping used remote sensing and GIS to detect flash floods in Jeddah, Saudi Arabia, detect and extract water bodies from various urban areas in China, and map flood inundation in the Guayas watershed in Ecuador.',
  reflection: 'The very high accuracy of UAV video classification seems promising, especially given recent advances in content classification. The ability of remote sensing techniques to acquire data without damage to the landscape is also significant. Lastly, using GIS processing to model rainfall with design storms and hyetographs stood out as extremely important in water resource management. Rainfall models and design storms can help us prepare for reduced rainfall and more intense storms as the climate in the Pacific Northwest changes.'
},];

// TODO: remove 
while (entries.length < 15) entries.push({
  citation: 'Lorem ipsum dolor sit amet consectetur adipiscing elit quisque faucibus ex sapien vitae pellentesque sem placerat in id cursus mi pretium tellus duis convallis tempus leo eu aenean sed diam.',
  link: 'https://ottomaris.com',
  summary: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Ex sapien vitae pellentesque sem placerat in id. Pretium tellus duis convallis tempus leo eu aenean. Urna tempor pulvinar vivamus fringilla lacus nec metus. Iaculis massa nisl malesuada lacinia integer nunc posuere. Semper vel class aptent taciti sociosqu ad litora. Conubia nostra inceptos himenaeos orci varius natoque penatibus. Dis parturient montes nascetur ridiculus mus donec rhoncus. Nulla molestie mattis scelerisque maximus eget fermentum odio. Purus est efficitur laoreet mauris pharetra vestibulum fusce.',
  reflection: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Consectetur adipiscing elit quisque faucibus ex sapien vitae. Ex sapien vitae pellentesque sem placerat in id. Placerat in id cursus mi pretium tellus duis. Pretium tellus duis convallis tempus leo eu aenean.'
});

export function Geog560AnnoBib() {
  return (
    <SiteFrame>
      <div className="flex flex-col gap-5 self-center bg-black px-10 md:px-20 py-10 max-w-300 rounded-sm">
        <h1 className="text-lg text-center">Annotated Bibliography</h1>
        <div className="text-center">
          <h2 className="text-lg">Uses of GIS in Water Resource Management in the Pacific Northwest</h2>
          <h3 className="text-sm">Compiled by Jane Ottomaris Hedge</h3>
          <h3 className="text-sm">GEOG 560 GIScience I: Introduction to Geographic Information Science, Fall 2026, Oregon State University</h3>
        </div>
        <ul className="flex flex-col gap-5">
        {entries.map((entry) => (
          <li className="text-base">
            <p className="ps-5 md:ps-10 -indent-5 md:-indent-10">{entry.citation}<a className="hover:bg-muted hover:text-blue-400 focus:bg-muted focus:text-blue-400 rounded-sm px-1" href={entry.link}>{entry.link}</a></p>
            <div className="ms-5 md:ms-10 mbs-2">
              <p>Summary: <span className="text-muted-foreground">{entry.summary}</span></p>
              <p className="mbs-2">Reflection: <span className="text-muted-foreground">{entry.reflection}</span></p>
            </div>
          </li>
        ))}
        </ul>
      </div>
    </SiteFrame>
  )
}

export default Geog560AnnoBib
