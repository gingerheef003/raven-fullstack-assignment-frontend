import { preprocessMathpixMarkdown, cleanMathpixMarkdown } from './markdownUtils';

// Load the actual manual.mmd file from the public directory
export const loadManualContent = async (): Promise<string> => {
  try {
    // Try to load the actual manual.mmd file
    const response = await fetch('/manual.mmd');
    
    if (!response.ok) {
      throw new Error(`Failed to load manual.mmd: ${response.status} ${response.statusText}`);
    }
    
    const rawContent = await response.text();
    
    // Preprocess Mathpix markdown
    const processedContent = preprocessMathpixMarkdown(rawContent);
    const cleanedContent = cleanMathpixMarkdown(processedContent);
    
    return cleanedContent;
  } catch (error) {
    console.error('Error loading manual.mmd:', error);
    
    // Fallback to sample content if file loading fails
    return `# CONTROL VALVE SOURCEBOOK

## OIL & GAS

© 2013 Fisher Controls International LLC. All rights reserved.

This Oil and Gas Control Valve Sourcebook is intended to be a resource to aid in the understanding of control valve applications for the oil and gas industry. Under no circumstances should this information alone be used to select a control valve. All valve considerations should be reviewed with your Fisher sales office or representative as part of any valve selection or specification activity.

## Table of Contents

- Preface: Oil and Gas Value Stream
- Section 1: Control Valve Sizing and Selection
  - Chapter 1: Control Valve Selection
  - Chapter 2: Actuator Selection
  - Chapter 3: Liquid Valve Sizing
  - Chapter 4: Gas Valve Sizing
  - Chapter 5: Control Valve Noise
  - Chapter 6: Control Valve Cavitation and Flashing
- Section 2: Oil and Gas Control Valve Applications
  - Chapter 7: Onshore Oil and Gas Production
  - Chapter 8: Offshore Oil and Gas Production
  - Chapter 9: Natural Gas Treatment
  - Chapter 10: Fractionation
  - Chapter 11: Oil and Gas Transportation
  - Chapter 12: Natural Gas Storage
  - Chapter 13: LNG Liquefaction
  - Chapter 14: LNG Receiving Terminals

## Preface

This Oil and Gas Control Valve Sourcebook is intended to be a resource to aid in the understanding of control valve applications for the oil and gas industry. Under no circumstances should this information alone be used to select a control valve. All valve considerations should be reviewed with your Fisher sales office or representative as part of any valve selection or specification activity.

Section I of this book covers control valve sizing and selection basics. If not familiar with control valve terminology it is recommended that this section be reviewed before moving on to Section II. Section II covers the basics of oil and gas production and transportation processes with a focus on common control valve applications.

## Chapter 1: Control Valve Selection

Picking a control valve for a particular application used to be straightforward. Usually only one general type of valve was considered, a sliding-stem valve. Each manufacturer offered a product suitable for the job, and the choice among them depended upon such obvious matters as cost, delivery, vendor relationships and user preference.

Today, control valve selection is considerably more complex, especially for engineers with limited experience or those who have not kept up with changes in the control valve industry.

For many applications, an assortment of sliding-stem and rotary valve styles are available. Some are touted as "universal" valves for almost any size and service, while others are claimed to be optimum solutions for narrowly defined needs. Even the most knowledgeable user may wonder whether they are really getting the most for their money in the control valves they have been specifying.

Like most decisions, selection of a control valve involves a great number of variables. Presented here is an overview of the selection process. The discussion includes categorization of available valve types and a set of criteria to be considered in the selection process.

### General Categories of Control Valves

"Control valve" in this discussion means any power-operated valve, whether used for throttling or for on-off control. Other valve varieties such as motorized gate valves, louvers, pinch valves and self-operated regulators are not considered here.

The major valve types, sliding-stem and rotary, are further divided into a total of nine subcategories according to relative performance and cost. Despite variations found within each category, such as cage-guiding versus stem-guiding, all valves within a given subcategory may be considered very much alike in the early stages of the selection process.

Selecting a valve involves narrowing down to one of these nine subcategories and then comparing specific valves in that group.

### Sliding-Stem Valves

The most versatile of control valves are the sliding-stem designs. Globe, angle, and Y-pattern valves can be purchased in sizes ranging from NPS 1/2-6. More choices of materials, end connections and control characteristics are included here than in any other product family.

Globe valves are available in cage-guided, post-guided and stem-guided designs, with flanged, screwed or weld ends. Economical cast iron as well as carbon steel, stainless steel and other high-performance body materials are available. Available valve body pressure ratings range to ASME CL4500 or API 10,000.

The globe valve's precise throttling capabilities, overall performance and general sturdiness make them a bargain despite their slight cost premium. With the globe valve, the buyer gets a rugged, dependable unit intended for long, trouble-free service.

Sliding-stem valves are ruggedly built to handle field conditions such as piping stress, vibration, and temperature changes. In sizes through NPS 3-4, incremental costs over rotary valves are low in contrast to the increments in benefits received.

For many extreme service conditions, sliding-stem valves are the only suitable choice. These situations include high pressures and temperatures, excessive noise, and the potential for cavitation. Due to process demands, these applications require the rugged construction of the sliding-stem design.

### Ball Valves

There are two subcategories of ball valves. The through-bore or full-ball type is used typically for high pressure drop throttling and on-off applications in sizes to NPS 24. Full port designs exhibit high flow capacity and low susceptibility to wear by erosive streams. However, sluggish flow response in the first 20% of ball travel may make full-bore ball valves unsuitable for some throttling applications.

Another popular kind of ball valve is the segmented-ball style. This subcategory utilizes a reduced bore, and the edge of the ball segment has a contoured notch shape for better throttling control and higher rangeability. Intended primarily for modulating service, segmented-ball valves are generally higher in overall control performance than full-ball products.

Segmented-ball valves with their splined shaft connections are engineered to eliminate lost motion, which is detrimental to performance. The use of heavy-duty metal and fluoroplastic sealing elements allows wide temperature and fluid applicability. Their straight-through flow design achieves high capacity with sizes ranging through NPS 24 and pressure ratings to ASME CL600. Price is generally lower than that of globe valves.

### General Selection Criteria

Most of the considerations that guide the selection of valve type and brand are rather basic. However, there are some matters that may be overlooked by users whose familiarity is mainly limited to just one or a few valve types. The following provides a checklist of important criteria:

1. **Pressure Ratings** - Body pressure ratings ordinarily are considered according to ASME pressure classes
2. **Temperature Considerations** - Required temperature capabilities are also a foregone conclusion
3. **Material Selection** - Material compatibility and durability is a more complex consideration
4. **Flow Characteristic** - The pattern in which the flow at constant pressure drop changes according to valve position
5. **Rangeability** - The ratio of maximum and minimum controllable flow rates
6. **Pressure Drop** - The maximum pressure drop a valve can tolerate
7. **Noise and Cavitation** - Considerations that often are grouped together
8. **End Connections** - The three common methods of installing control valves
9. **Shutoff Capability** - Some consideration must be given to a valve's shutoff capability
10. **Flow Capacity** - The criterion of capacity or size can be an overriding constraint

### Conclusion

We may simplify the process of selection as follows:

For most general applications, it makes sense both economically as well as technically to use sliding-stem valves for lower flow ranges, ball valves for intermediate capacities, and high performance butterfly valves for the very largest required flows.

For sizes less than NPS 3, general-purpose sliding-stem valves provide an exceptional value. For a minimal price premium over rotary products, they offer unparalleled performance, flexibility and service life. In NPS 3 size and larger, the premium for these devices over rotary products is warranted. For severe service applications the most frequently used and often the only available product is the sliding-stem valve.

Applications ranging from NPS 4 to NPS 6 are best served by such transitional valve styles as the eccentric plug valve or the ball valve. These products have minimal body material and therefore lower cost. They also offer higher capacity levels than globe designs.

In sizes NPS 8 and larger, applications tend to have lower pressures and pressure drops than in smaller valve sizes. This gives rise to the possibility of using high-performance butterfly valves. These valves are economical, can offer tight shutoff as well as provide good control capability, not to mention capacity benefits well beyond those of globe and high-performance rotary valves.

Special considerations may require out of the ordinary valve solutions. There are valve designs and special trims available to handle high noise applications, cavitation, high pressure, high temperature and combinations of these conditions.

After going through all the criteria for a given application, the selection process may point to several types of valves. From there on, selection becomes a matter of price versus capability, coupled with the inevitable personal and institutional preferences. Since no single control valve package is cost-effective over the full range of applications, it is important to keep an open mind to alternative choices.`;
  }
};
