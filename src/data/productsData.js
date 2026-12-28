import slipOnFlanges from '../assets/images/products/slip-on-flanges.jpg'
import weldNeckFlanges from '../assets/images/products/weld-neck-flanges.jpg'
import blindFlanges from '../assets/images/products/blind-flanges.jpg'
import socketWeldFlanges from '../assets/images/products/socket-weld-flanges.jpg'
import threadedFlanges from '../assets/images/products/threaded-flanges.jpg'
import ballValves from '../assets/images/products/ball-valves.jpg'
import butterflyValves from '../assets/images/products/butterfly-valves.jpg'
import gateValves from '../assets/images/products/gate-valves.jpg'
import globeValves from '../assets/images/products/globe-valves.jpg'
import checkValves from '../assets/images/products/check-valves.jpg'
import buttweldElbow from '../assets/images/products/buttweld-elbow.jpg'
import stainlessSteelRoundBars from '../assets/images/products/stainless-steel-round-bars.jpg'
import buttweldTee from '../assets/images/products/buttweld-tee.jpg'
import buttweldReducer from '../assets/images/products/buttweld-reducer.jpg'
import buttweldCap from '../assets/images/products/buttweld-cap.jpg'
import buttweldBend from '../assets/images/products/buttweld-bend.jpg'
import buttweldStubEnd from '../assets/images/products/buttweld-stub-end.jpg'
import socketWeldElbow from '../assets/images/products/socket-weld-elbow.jpg'
import socketWeldTee from '../assets/images/products/socket-weld-tee.jpg'
import socketWeldCoupling from '../assets/images/products/socket-weld-coupling.jpg'
import socketWeldUnion from '../assets/images/products/socket-weld-union.jpg'
import socketWeldCap from '../assets/images/products/socket-weld-cap.jpg'
import threadedElbow from '../assets/images/products/threaded-elbow.jpg'
import threadedTee from '../assets/images/products/threaded-tee.jpg'
import threadedCoupling from '../assets/images/products/threaded-coupling.jpg'
import threadedUnion from '../assets/images/products/threaded-union.jpg'
import threadedPlug from '../assets/images/products/threaded-plug.jpg'
import threadedNipple from '../assets/images/products/threaded-nipple.jpg'
import threadedBushing from '../assets/images/products/threaded-bushing.jpg'
import slipOnPlateFlange from '../assets/images/products/slip-on-plate-flange.jpg'
import blindPlateFlange from '../assets/images/products/blind-plate-flange.jpg'
import spectacleBlindFlange from '../assets/images/products/spectacle-blind-flange.jpg'
import plateFlangesDrawing from '../assets/images/products/plate-flanges-as-per-drawing.jpg'
import boilerQualityPlates from '../assets/images/products/boiler-quality-plates.jpg'
import msPlates from '../assets/images/products/ms-plates.jpg'
import ssPlates from '../assets/images/products/ss-plates.jpg'
import csRoundBars from '../assets/images/products/cs-round-bars.jpg'
import alloySteelRoundBars from '../assets/images/products/alloy-steel-round-bars.jpg'
import brightBars from '../assets/images/products/bright-bars.jpg'
import seamlessPipes from '../assets/images/products/seamless-pipes.jpg'
import weldedPipes from '../assets/images/products/welded-pipes.jpg'
import erwPipes from '../assets/images/products/erw-pipes.jpg'
import boilerTubes from '../assets/images/products/boiler-tubes.jpg'
import pigtailSyphon from '../assets/images/products/pigtail-syphon.jpg'
import uTypeSyphon from '../assets/images/products/u-type-syphon.jpg'
import coilSyphon from '../assets/images/products/coil-syphon.jpg'
import straightSyphon from '../assets/images/products/straight-syphon.jpg'
import forgedElbow from '../assets/images/products/forged-elbow.jpg'
import forgedTee from '../assets/images/products/forged-tee.jpg'
import forgedCoupling from '../assets/images/products/forged-coupling.jpg'
import forgedUnion from '../assets/images/products/forged-union.jpg'
import productsHeroImage from '../assets/images/decor/products-hero.jpg'
import { productSubcategories } from './productCategories.js'

// General product content for each official catalogue product. It describes
// product function and common applications only. Technical values such as
// material, dimensions and ratings are confirmed per enquiry and are not
// published until the company confirms them.
const productContent = {
  'slip-on-flanges': {
    description:
      'Slip On Flanges are forged flanges with a bore that lets the pipe slide through the flange before welding. They connect pipe runs to equipment, valves and other flanged components in industrial piping, and are manufactured in-house under IBR.',
    overview:
      'The pipe passes through the flange bore and is welded on both sides. This makes alignment simpler before welding and gives a bolted joint that can be opened for maintenance.',
    applications: [
      'Pump, valve and equipment connections in industrial piping',
      'Fabrication of flanged pipe spools',
      'Process and utility pipework in manufacturing plants',
    ],
    additionalInformation:
      'Slip On Flange is a forged flange in our IBR-approved manufactured range. The pipe is welded to the flange, and the flange is then bolted to a matching flange. Materials and dimensions are confirmed for each order.',
  },
  'weld-neck-flanges': {
    description:
      'Weld Neck Flanges are forged flanges with a tapered neck that is butt welded to the pipe. They provide a flanged connection for industrial piping and are manufactured in-house under IBR.',
    overview:
      'The tapered hub blends the flange into the pipe wall and moves the joint away from the pipe end. The flange is welded to the pipe before it is bolted to a matching flange.',
    applications: [
      'Flanged joints in process piping systems',
      'Connections to vessels, pumps and equipment nozzles',
      'Piping spools in engineering and manufacturing plants',
    ],
    additionalInformation:
      'Weld Neck Flange belongs to our IBR-approved forged flange range. It is joined to the pipe by butt welding and to the mating flange by bolts. Product material and dimensions are confirmed against the enquiry.',
  },
  'blind-flanges': {
    description:
      'Blind Flanges are solid forged discs with bolt holes and no bore. They close or isolate pipe ends, nozzles and flanged openings in industrial piping, and are manufactured in-house under IBR.',
    overview:
      'A Blind Flange bolts against a matching flange to seal an opening. It can close piping that is not in service, blank off nozzles during maintenance or leave a connection ready for future use.',
    applications: [
      'End closure of pipes and headers',
      'Blanking of equipment nozzles and valves',
      'Isolation of pipe sections during maintenance',
    ],
    additionalInformation:
      'Blind Flange is part of our forged flange range manufactured under IBR. The flange seals an opening when bolted to the mating flange. Materials and dimensions are supplied as per the confirmed requirement.',
  },
  'socket-weld-flanges': {
    description:
      'Socket Weld Flanges are forged flanges with a socket that receives the pipe end. The pipe is welded inside the flange socket, giving a compact bolted connection for industrial piping. They are manufactured in-house under IBR.',
    overview:
      'The pipe enters the socket in the flange and is welded at the outer corner. This arrangement helps align the pipe and flange before welding and suits layouts where a socket weld connection is preferred.',
    applications: [
      'Compact flanged connections on small-bore lines',
      'Instrument ports and equipment connections',
      'Piping spools where socket weld joints fit the layout',
    ],
    additionalInformation:
      'Socket Weld Flange is a forged flange from our IBR-approved manufacturing range. The pipe is inserted into the flange socket and welded in place before bolting. Material and dimensions follow the confirmed order requirement.',
  },
  'threaded-flanges': {
    description:
      'Threaded Flanges are forged flanges with internal threads that match the pipe end. They make a bolted pipe connection without welding and are manufactured in-house under IBR.',
    overview:
      'The flange screws onto a threaded pipe and then bolts to a matching flange. This helps where welding is not practical or where a connection may need to be opened and remade.',
    applications: [
      'Utility and service pipe connections',
      'Equipment and instrument connections',
      'Maintenance and replacement work in existing piping',
    ],
    additionalInformation:
      'Threaded Flange is a forged flange manufactured in-house under IBR. It joins to the pipe by matching threads and to the mating flange by bolts. Materials and dimensions are confirmed for each enquiry.',
  },
  'buttweld-elbow': {
    description:
      'Buttweld Elbows are pipe fittings with ends prepared for butt welding. They change the direction of a pipe run in industrial piping and are manufactured in-house under IBR.',
    overview:
      'A buttweld elbow is welded end-to-end into the pipe line. It turns the flow path to follow the piping layout while keeping a continuous welded joint at each end.',
    applications: [
      'Direction changes in process piping',
      'Boiler and steam piping systems',
      'Pipe spool and skid fabrication',
    ],
    additionalInformation:
      'Buttweld Elbow forms part of our IBR-approved buttweld fittings range. Both ends are butt welded to the adjoining pipe. Materials, sizes and dimensions are confirmed against the order.',
  },
  'buttweld-tee': {
    description:
      'Buttweld Tees are pipe fittings with a main run and a branch outlet, both prepared for butt welding. They create branch connections in industrial pipework and are manufactured in-house under IBR.',
    overview:
      'The tee is welded into the main pipe run and connects a branch line at the outlet. It provides a permanent welded branch for distributing flow within a piping system.',
    applications: [
      'Branch connections off main pipe runs',
      'Distribution headers and manifolds',
      'Process piping in industrial plants',
    ],
    additionalInformation:
      'Buttweld Tee belongs to our IBR-approved buttweld fittings range. All ends are butt welded to the connecting pipes. Material and dimensions are confirmed for each enquiry.',
  },
  'buttweld-reducer': {
    description:
      'Buttweld Reducers join two pipes of different sizes in a single welded fitting. They provide a gradual size change in industrial piping and are manufactured in-house under IBR.',
    overview:
      'A reducer is butt welded between a larger pipe and a smaller pipe. It carries the flow through a tapered body, allowing the piping system to change size between sections.',
    applications: [
      'Size transitions between pipe runs',
      'Connections at pumps, vessels and equipment',
      'Distribution piping with varying line sizes',
    ],
    additionalInformation:
      'Buttweld Reducer is part of our IBR-approved buttweld fittings range. It is welded to pipes at both ends. Material, size and end configuration are confirmed with the order.',
  },
  'buttweld-cap': {
    description:
      'Buttweld Caps are rounded pipe fittings prepared at the open end for butt welding. They close the end of a pipe permanently or until the line is extended, and are manufactured in-house under IBR.',
    overview:
      'The cap is welded onto the open end of a pipe or spool to seal it. It gives a clean welded end closure and can also be used on spare branches and future connection points.',
    applications: [
      'Permanent closure of pipe and header ends',
      'Sealing spare branches and future extension points',
      'Closing pipe spools for fabrication and transport',
    ],
    additionalInformation:
      'Buttweld Cap belongs to our IBR-approved buttweld fittings range. The open end is welded to the pipe for a closed end. Material and dimensions are confirmed for each order.',
  },
  'buttweld-bend': {
    description:
      'Buttweld Bends are pipe fittings with a curved body and ends prepared for butt welding. They change the direction of a pipe run along a gentle curve and are manufactured in-house under IBR.',
    overview:
      'A bend is butt welded into the pipe line where the layout needs a gradual change of direction. The curved body carries the flow around the turn and gives a smooth pipe route.',
    applications: [
      'Gradual direction changes in piping layouts',
      'Boiler and process piping systems',
      'Pipe spools and skid piping',
    ],
    additionalInformation:
      'Buttweld Bend is part of our IBR-approved buttweld fittings range. Both ends are butt welded to adjacent pipes. Materials, dimensions and bend geometry are confirmed against the requirement.',
  },
  'buttweld-stub-end': {
    description:
      'Buttweld Stub Ends are pipe fittings with one end prepared for butt welding and a flared edge that works with a lap joint flange. They form a bolted connection in industrial piping and are manufactured in-house under IBR.',
    overview:
      'The stub end is welded to the pipe while a loose flange ring is placed behind its flared edge. The ring can turn for bolt alignment and can be separated from the pipe part.',
    applications: [
      'Lap joint flanged connections in process piping',
      'Connections where a loose ring helps bolt-hole alignment',
      'Pump, vessel and equipment connections',
    ],
    additionalInformation:
      'Buttweld Stub End belongs to our IBR-approved buttweld fittings range. It is butt welded to the pipe and used with a matching lap joint flange. Material and dimensions are confirmed for the enquiry.',
  },
  'socket-weld-elbow': {
    description:
      'Socket Weld Elbows are forged fittings with female sockets at both ends. They change the direction of a pipe run at a welded socket joint and are manufactured in-house under IBR.',
    overview:
      'The pipe ends are inserted into the elbow sockets and welded around the joint. This gives a compact turn in the line with good alignment before welding.',
    applications: [
      'Direction changes in small-bore piping',
      'Utility and instrument lines',
      'Equipment connections in manufacturing plants',
    ],
    additionalInformation:
      'Socket Weld Elbow is part of our IBR-approved socket weld fittings range. Pipes are welded into the sockets at both ends. Material and dimensions are confirmed for each order.',
  },
  'socket-weld-tee': {
    description:
      'Socket Weld Tees are forged fittings with three female sockets for branching a pipe run. Pipes are inserted and welded in the sockets to make a compact branch connection. They are manufactured in-house under IBR.',
    overview:
      'The tee sits in the line with sockets for the main pipe and the branch pipe. Each pipe end is inserted and welded, producing a neat branch outlet for smaller pipework.',
    applications: [
      'Branch connections on small-bore lines',
      'Distribution manifolds and headers',
      'Instrument and utility piping',
    ],
    additionalInformation:
      'Socket Weld Tee belongs to our IBR-approved socket weld fittings range. Main and branch pipes are welded into the socket ends. Material and dimensions are confirmed with the enquiry.',
  },
  'socket-weld-coupling': {
    description:
      'Socket Weld Couplings are forged fittings with a socket at each end. They join two pipes in a straight run using welded socket joints and are manufactured in-house under IBR.',
    overview:
      'The two pipe ends meet inside the coupling and are welded around each socket. The coupling keeps the run straight and provides a compact joint between pipe lengths.',
    applications: [
      'Joining pipe lengths in straight runs',
      'Utility and service lines in small-bore sizes',
      'Extensions and repairs in existing pipework',
    ],
    additionalInformation:
      'Socket Weld Coupling is part of our IBR-approved socket weld fittings range. It joins pipes by welding each pipe end into its socket. Material and dimensions are confirmed for each order.',
  },
  'socket-weld-union': {
    description:
      'Socket Weld Unions are forged fittings with socket ends and a central nut that can be opened. They connect pipes and allow the joint to be taken apart for access or maintenance. They are manufactured in-house under IBR.',
    overview:
      'Each pipe is welded into one end of the union, and the nut joins the two halves. The union can be unscrewed to separate the connection without cutting the pipe.',
    applications: [
      'Connections at pumps, valves and equipment',
      'Piping that needs regular dismantling for servicing',
      'Utility and instrument pipework',
    ],
    additionalInformation:
      'Socket Weld Union belongs to our IBR-approved socket weld fittings range. Pipe ends are welded to the union sockets, and the nut forms the joint. Material and dimensions are confirmed with the order.',
  },
  'socket-weld-cap': {
    description:
      'Socket Weld Caps are forged fittings with a female socket that fits over a pipe end. They close the pipe end with a weld around the socket and are manufactured in-house under IBR.',
    overview:
      'The pipe end is placed in the cap socket and welded around the edge. The cap seals the end of a line and can be used on spare branches or pipe ends awaiting extension.',
    applications: [
      'Closing pipe and branch ends',
      'Spare connections kept for future use',
      'Fabrication of small-bore pipe spools',
    ],
    additionalInformation:
      'Socket Weld Cap is part of our IBR-approved socket weld fittings range. It is welded to the pipe end at the socket. Material and dimensions are confirmed against the enquiry.',
  },
  'threaded-elbow': {
    description:
      'Threaded Elbows are pipe fittings with female threads at both ends. They change the direction of a pipe run with a screwed joint and need no welding. They are manufactured in-house under IBR.',
    overview:
      'The elbow screws directly onto the threaded ends of two pipes. It provides a simple way to turn a pipe run and can be removed or replaced during maintenance.',
    applications: [
      'Direction changes in utility piping',
      'Instrument and equipment connections',
      'Maintenance and modification of existing pipework',
    ],
    additionalInformation:
      'Threaded Elbow belongs to our IBR-approved threaded fittings range. It joins pipes by matching threads at both ends. Material and dimensions are confirmed for the requirement.',
  },
  'threaded-tee': {
    description:
      'Threaded Tees are pipe fittings with three female threaded ends for making a branch connection. They connect pipes by threads without welding and are manufactured in-house under IBR.',
    overview:
      'The tee joins a main pipe and a branch pipe with threaded ends. It is useful for adding a branch to utility or service pipework where a screwed joint is suitable.',
    applications: [
      'Branch connections in utility and service piping',
      'Instrument and equipment pipework',
      'Small distribution lines in plants',
    ],
    additionalInformation:
      'Threaded Tee is part of our IBR-approved threaded fittings range. The main pipe and branch pipe screw into the tee ends. Material and dimensions are confirmed with each order.',
  },
  'threaded-coupling': {
    description:
      'Threaded Couplings are short pipe fittings with female threads at both ends. They join two pipes end to end and are manufactured in-house under IBR.',
    overview:
      'A threaded coupling brings two threaded pipe ends together in a straight run. It can also extend an existing line or replace a damaged joint during maintenance.',
    applications: [
      'Joining threaded pipe lengths',
      'Extensions and repairs in utility piping',
      'Service lines in industrial facilities',
    ],
    additionalInformation:
      'Threaded Coupling belongs to our IBR-approved threaded fittings range. Pipes screw into both ends of the coupling. Material and dimensions are confirmed for each enquiry.',
  },
  'threaded-union': {
    description:
      'Threaded Unions are pipe fittings with threaded ends and a central nut. They join two pipes and allow the connection to be opened without turning the pipes. They are manufactured in-house under IBR.',
    overview:
      'Each pipe screws into one end of the union, and the central nut pulls the two parts together. The nut can be loosened to separate the line for maintenance or equipment removal.',
    applications: [
      'Removable connections at equipment and valves',
      'Service pipework needing joints that can be opened',
      'Pipework that needs regular access for maintenance',
    ],
    additionalInformation:
      'Threaded Union is part of our IBR-approved threaded fittings range. Pipes are threaded into the union ends and the nut forms the joint. Material and dimensions are confirmed with the order.',
  },
  'threaded-plug': {
    description:
      'Threaded Plugs are pipe fittings with external threads used to close a threaded opening. They seal spare ports, branches and pipe ends and are manufactured in-house under IBR.',
    overview:
      'The plug screws into a female threaded opening to close it. It can later be removed to reconnect the port for a gauge or additional pipework.',
    applications: [
      'Closing spare branches and threaded ports',
      'Sealing equipment and manifold openings',
      'Temporary and permanent closure of utility connections',
    ],
    additionalInformation:
      'Threaded Plug belongs to our IBR-approved threaded fittings range. It is screwed into a matching female threaded opening. Material and dimensions are confirmed for the requirement.',
  },
  'threaded-nipple': {
    description:
      'Threaded Nipples are short pipe pieces with external threads at both ends. They join two female threaded connections and are manufactured in-house under IBR.',
    overview:
      'A nipple bridges two female threaded fittings or connects an equipment port to a pipe or fitting. It provides a short threaded link in utility and instrument pipework.',
    applications: [
      'Connecting equipment ports to pipework',
      'Instrument, gauge and valve connections',
      'Short extensions in threaded pipe runs',
    ],
    additionalInformation:
      'Threaded Nipple is part of our IBR-approved threaded fittings range. Both ends have external threads for mating with female connections. Material and dimensions are confirmed for each order.',
  },
  'threaded-bushing': {
    description:
      'Threaded Bushings are pipe fittings with external threads and a smaller female threaded bore. They reduce a larger threaded opening to accept a smaller threaded connection and are manufactured in-house under IBR.',
    overview:
      'The bushing screws into a larger port and gives a smaller threaded opening. It is used where a gauge, valve or small fitting must connect to a bigger equipment port.',
    applications: [
      'Reducing equipment and vessel ports for smaller connections',
      'Gauge and instrument connections',
      'Utility and service pipework',
    ],
    additionalInformation:
      'Threaded Bushing belongs to our IBR-approved threaded fittings range. It reduces a threaded opening size in one fitting. Material and dimensions are confirmed with the enquiry.',
  },
  'slip-on-plate-flange': {
    description:
      'Slip On Plate Flanges are flat plate flanges with a bore that slides over the pipe end before welding. They make a bolted pipe connection and are manufactured in-house under IBR.',
    overview:
      'The pipe passes through the bore of the plate and is welded to it. The flange then bolts to a matching flange, giving a straightforward bolted connection for industrial pipework.',
    applications: [
      'Piping connections in utility and process lines',
      'Equipment and valve connections',
      'Flanged pipe spools and maintenance work',
    ],
    additionalInformation:
      'Slip On Plate Flange is part of our IBR-approved plate flange range. The pipe slides into the bore and is welded in place. Materials and dimensions are confirmed against the requirement.',
  },
  'blind-plate-flange': {
    description:
      'Blind Plate Flanges are solid plate flanges with bolt holes and no bore. They seal pipe ends, equipment nozzles and flanged openings and are manufactured in-house under IBR.',
    overview:
      'A blind plate flange is bolted to a matching flange to close off an opening. It can isolate a pipe section for maintenance or blank a nozzle that is not in use.',
    applications: [
      'Closing pipe ends and headers',
      'Blanking equipment nozzles and valves',
      'Isolating lines during maintenance work',
    ],
    additionalInformation:
      'Blind Plate Flange belongs to our IBR-approved plate flange range. It is bolted to a mating flange to seal the opening. Material, dimensions and hole pattern are confirmed for each order.',
  },
  'spectacle-blind-flange': {
    description:
      'Spectacle Blind Flanges have two plates joined together, one with a bore and one solid. They let a line be switched between open and isolated without removing the flange. They are manufactured in-house under IBR.',
    overview:
      'The two plates share a common bolt connection. One side has an opening for normal flow, and the other is solid. By loosening the bolts and turning the plate, the line can be opened or fully isolated during shutdowns.',
    applications: [
      'Line isolation during plant shutdowns',
      'Process piping that needs frequent open and closed positions',
      'Equipment isolation in industrial plants',
    ],
    additionalInformation:
      'Spectacle Blind Flange is part of our IBR-approved plate flange range. It is bolted between two flanges and turned to open or isolate the line. Material and dimensions are confirmed against the enquiry.',
  },
  'plate-flanges-as-per-drawing': {
    description:
      'Plate Flanges as per Drawing are machined plate flanges made to the dimensions and hole pattern in the customer drawing. They serve custom or replacement flange connections and are manufactured in-house under IBR.',
    overview:
      'The flange is machined from plate to match the supplied drawing, including the outline, bore and bolt holes. This helps where a project needs a custom or replacement flange.',
    applications: [
      'Custom connections in plant and equipment piping',
      'Replacement flanges for existing equipment',
      'Project-specific flange requirements',
    ],
    additionalInformation:
      'Plate Flanges as per Drawing come from our IBR-approved plate flange range. The flange is made to the confirmed customer drawing. Drawing details, material and quantity are confirmed before production.',
  },
  'boiler-quality-plates': {
    description:
      'Boiler Quality Plates are steel plates used in the fabrication of boilers and related equipment. They are supplied through our Premium Trading Division for industrial fabrication and boiler work.',
    overview:
      'These plates provide a steel raw material for boiler shells, drums and other fabricated parts. They are selected against the plate specification confirmed for the order.',
    applications: [
      'Boiler manufacturing and fabrication',
      'Boiler repair and maintenance work',
      'Engineering fabrication for industrial projects',
    ],
    additionalInformation:
      'Boiler Quality Plates are supplied through our Premium Trading Division. Plate material, thickness and test requirements are confirmed against the enquiry before supply. No grade or specification is published until confirmed.',
  },
  'ms-plates': {
    description:
      'MS Plates are mild steel plates used across general engineering, fabrication and structural work. They are supplied through our Premium Trading Division against each confirmed requirement.',
    overview:
      'Mild steel plates are a common raw material for cutting, bending and welding. They are used to make brackets, base plates, covers, structural members and general fabricated components.',
    applications: [
      'General engineering fabrication',
      'Structural and support components',
      'Equipment guards, covers and base plates',
    ],
    additionalInformation:
      'MS Plates are supplied through our Premium Trading Division. Plate thickness and size are confirmed for each enquiry before supply. No grade is published until it is confirmed for the order.',
  },
  'ss-plates': {
    description:
      'SS Plates are stainless steel plates used for fabrication where a clean, corrosion-resistant surface is needed. They are supplied through our Premium Trading Division for industrial and engineering work.',
    overview:
      'Stainless steel plates are cut, formed and welded into equipment parts, panels and fabricated components. The surface is easy to clean, which suits many process and utility applications.',
    applications: [
      'Process plant and equipment fabrication',
      'Industrial panels, covers and components',
      'Utility and engineering fabrication',
    ],
    additionalInformation:
      'SS Plates are supplied through our Premium Trading Division. Stainless steel grade, thickness and finish are confirmed with the enquiry before supply. No grade is published until it is confirmed.',
  },
  'stainless-steel-round-bars': {
    description:
      'SS Round Bars are solid round bars of stainless steel used for machining and fabrication of engineering components. They are supplied through our Premium Trading Division.',
    overview:
      'Round bars are a starting stock for turned and machined parts. Stainless steel round bars are chosen where the component needs a clean surface and resistance to rust in normal service.',
    applications: [
      'Machining of turned industrial components',
      'Fasteners and hardware',
      'Fabrication and maintenance work',
    ],
    additionalInformation:
      'SS Round Bar is supplied through our Premium Trading Division. Diameter, grade and condition are confirmed for each requirement before supply. Dimensions are not listed until they are confirmed.',
  },
  'cs-round-bars': {
    description:
      'CS Round Bars are solid carbon steel round bars used for machining, fabrication and general engineering components. They are supplied through our Premium Trading Division.',
    overview:
      'Carbon steel round bars are a common stock for turned parts, studs and general mechanical components. They are cut and machined to size for use in industrial equipment, structures and maintenance work.',
    applications: [
      'Machining of mechanical components',
      'Fasteners, studs and general hardware',
      'Equipment repair and general fabrication',
    ],
    additionalInformation:
      'CS Round Bar is supplied through our Premium Trading Division. Grade, diameter and condition are confirmed for each enquiry before supply. No grade is published until confirmed.',
  },
  'alloy-steel-round-bars': {
    description:
      'Alloy Steel Round Bars are solid round bars made from alloy steel for engineering components that need alloy steel properties. They are supplied through our Premium Trading Division.',
    overview:
      'Alloy steel round bars are used where a plain carbon steel bar does not meet the design requirement. The bars are machined or formed into parts for machinery, tools and industrial equipment.',
    applications: [
      'Machining of engineering and machinery parts',
      'Components for industrial equipment',
      'Tooling and maintenance work',
    ],
    additionalInformation:
      'Alloy Steel Round Bar is supplied through our Premium Trading Division. Alloy grade, diameter and heat treatment condition are confirmed with the enquiry before supply. No grade or condition is published until confirmed.',
  },
  'bright-bars': {
    description:
      'Bright Bars are steel round bars with a smooth, bright surface finish. They are used for machining of clean, finished components and are supplied through our Premium Trading Division.',
    overview:
      'Bright bars are produced with a bright surface rather than a dark mill scale. The smooth finish helps with machining and gives a neat appearance to finished parts.',
    applications: [
      'Precision machining of shafts and pins',
      'Components for machinery and equipment',
      'General engineering and maintenance work',
    ],
    additionalInformation:
      'Bright Bar is supplied through our Premium Trading Division. Material, diameter and finish are confirmed for each order before supply. Size data is not listed until it is confirmed.',
  },
  'boiler-tubes': {
    description:
      'Boiler Tubes are steel tubes used in boiler systems and related heat transfer equipment. They are supplied through our Premium Trading Division for boiler manufacturing, repair and maintenance work.',
    overview:
      'Boiler tubes carry water or steam inside a boiler and transfer heat from the combustion gases. Tubes are selected against the boiler design and the specification confirmed for the order.',
    applications: [
      'Boiler manufacturing and assembly',
      'Boiler retubing and repair work',
      'Heat transfer equipment in industrial plants',
    ],
    additionalInformation:
      'Boiler Tubes are supplied through our Premium Trading Division. Tube material, diameter, thickness and length are confirmed against the boiler requirement before supply. No specification is published until confirmed.',
  },
  'seamless-pipes': {
    description:
      'Seamless Pipes & Tubes are steel pipes and tubes formed without a longitudinal weld seam. They are used for conveying fluids and gases in suitable industrial systems and are supplied through our Premium Trading Division.',
    overview:
      'Seamless pipes and tubes have a continuous wall around the full circumference. This makes them a common choice for process piping, mechanical tubing and engineering applications where a seamless product is required.',
    applications: [
      'Industrial process piping',
      'Engineering and equipment fabrication',
      'Fluid and gas conveyance in suitable systems',
    ],
    additionalInformation:
      'Seamless Pipes & Tubes are supplied through our Premium Trading Division. Material, size, wall thickness and length are confirmed with each enquiry before supply. No grade or dimension is published until confirmed.',
  },
  'welded-pipes': {
    description:
      'Welded Pipes & Tubes are steel pipes and tubes produced with a longitudinal weld seam. They serve general piping, fabrication and structural applications and are supplied through our Premium Trading Division.',
    overview:
      'Welded pipes are made by forming steel strip or plate into a tube and joining the edges with a weld. They are used in general engineering, utility lines and fabrication work where a welded pipe suits the requirement.',
    applications: [
      'General utility and industrial piping',
      'Fabrication of structures and supports',
      'Fluid conveyance in general utility piping',
    ],
    additionalInformation:
      'Welded Pipes & Tubes are supplied through our Premium Trading Division. Material, size, wall thickness and length are confirmed for each requirement before supply. No specification is published until confirmed.',
  },
  'erw-pipes': {
    description:
      'ERW Pipes & Tubes are steel pipes and tubes made by electric resistance welding. The weld seam is formed along the length of the pipe, and the product is supplied through our Premium Trading Division for industrial piping and fabrication.',
    overview:
      'ERW pipes are produced by rolling steel strip into a tube and joining the edges with electric resistance welding. They are used in general piping, engineering structures and fabrication across many industries.',
    applications: [
      'Industrial piping and utility lines',
      'Engineering and structural fabrication',
      'Conveyance in suitable piping systems',
    ],
    additionalInformation:
      'ERW Pipes & Tubes are supplied through our Premium Trading Division. Material, size, wall thickness and length are confirmed with the enquiry before supply. No grade or dimension is published until confirmed.',
  },
  'ball-valves': {
    description:
      'Ball Valves are valves that use a rotating ball with a bore to control flow. They provide quick opening and closing of a line and are supplied through our Premium Trading Division for industrial piping.',
    overview:
      'Turning the lever a quarter turn moves the ball so the bore lines up with the pipe or turns away from it. The bore gives a clear passage when open and blocks flow when closed.',
    applications: [
      'Flow isolation in process and utility piping',
      'Section isolation at equipment and pumps',
      'Quick shut-off points in industrial lines',
    ],
    additionalInformation:
      'Ball Valve is supplied through our Premium Trading Division. Body material, size, end connection and pressure rating are confirmed for each enquiry before supply. No rating is published until confirmed.',
  },
  'butterfly-valves': {
    description:
      'Butterfly Valves are valves with a disc that turns inside the pipe bore to control flow. They are compact and used for isolation and flow control in industrial piping. They are supplied through our Premium Trading Division.',
    overview:
      'A lever turns the disc a quarter turn from fully open to closed. The valve sits within the pipe run and takes little space in the piping layout.',
    applications: [
      'Isolation and flow control in utility piping',
      'Equipment and process line isolation',
      'Retrofit and maintenance work in existing pipelines',
    ],
    additionalInformation:
      'Butterfly Valve is supplied through our Premium Trading Division. Body material, size, connection type and rating are confirmed with the enquiry before supply. No specification is published until confirmed.',
  },
  'gate-valves': {
    description:
      'Gate Valves are isolation valves with a gate that moves up and down to open or close the flow path. They are supplied through our Premium Trading Division for industrial piping.',
    overview:
      'The handwheel raises the gate to open the line and lowers it into the seat to close. Gate valves are normally used either fully open or fully closed, not for regulating flow.',
    applications: [
      'Isolation of process and utility lines',
      'Header and manifold isolation',
      'Plant maintenance and sectional shut-off',
    ],
    additionalInformation:
      'Gate Valve is supplied through our Premium Trading Division. Body material, size, end connection and rating are confirmed for each requirement before supply. No specification is published until confirmed.',
  },
  'globe-valves': {
    description:
      'Globe Valves are valves with a plug that moves against a seat to regulate or isolate flow. They are supplied through our Premium Trading Division for process and utility piping.',
    overview:
      'Turning the handwheel moves the plug toward or away from the seat. The flow path changes direction inside the body, which makes the valve useful for throttling as well as shut-off.',
    applications: [
      'Flow regulation in process lines',
      'Utility and service piping',
      'Connections where control of flow rate is needed',
    ],
    additionalInformation:
      'Globe Valve is supplied through our Premium Trading Division. Body material, size, end connection and rating are confirmed with the enquiry before supply. No specification is published until confirmed.',
  },
  'check-valves': {
    description:
      'Check Valves are valves that allow flow in one direction and close to prevent reverse flow. They are supplied through our Premium Trading Division for industrial piping systems.',
    overview:
      'The valve opens under forward flow and closes when the flow tries to reverse. It works automatically without a handwheel or actuator, protecting equipment and keeping the flow path one way.',
    applications: [
      'Prevention of reverse flow in process and utility lines',
      'Protection of pumps and compressors',
      'Discharge and transfer piping',
    ],
    additionalInformation:
      'Check Valve is supplied through our Premium Trading Division. Body material, size, end connection and rating are confirmed for each enquiry before supply. No specification is published until confirmed.',
  },
  'pigtail-syphon': {
    description:
      'A Pigtail Syphon is a pressure gauge accessory with a coiled pigtail pipe that traps condensate between the process line and the gauge. This liquid barrier helps protect pressure measuring instruments from hot process media in steam service.',
    overview:
      'The pigtail shape forms a loop where condensate can collect. The trapped condensate helps keep hot steam away from the pressure gauge and reduce heat at the instrument connection. The syphon is installed between the process tapping and the gauge.',
    applications: [
      'Steam pressure gauge installations',
      'Industrial pressure measurement systems',
      'Boiler instrumentation, where suitable for the application',
    ],
    additionalInformation:
      'Pigtail Syphon is listed in the Syphons category. Its coiled shape is intended to form a condensate barrier in suitable pressure gauge installations. Availability, material, dimensions, end connections and service suitability are confirmed for each enquiry; no material grade or rating is published until confirmed.',
  },
  'u-type-syphon': {
    description:
      'A U-Type Syphon is a pressure gauge syphon with a U-shaped pipe that creates a low point for condensate to collect. It helps form a liquid barrier between hot process media and the pressure gauge in suitable steam and instrumentation service.',
    overview:
      'The U-shaped bend gives the syphon a low section where condensate can settle. The trapped liquid helps reduce the transfer of heat from the process to the gauge and supports stable pressure measurement. It is fitted between the process connection and the instrument.',
    applications: [
      'Steam pressure measurement systems',
      'Industrial pressure gauge installations',
      'Process instrumentation applications where a condensate barrier is suitable',
    ],
    additionalInformation:
      'U-Type Syphon is part of the Syphons category. The U-shaped configuration is intended for suitable pressure gauge installations. Availability, material, size, end connections and service suitability are confirmed for each enquiry; no material grade or rating is published until confirmed.',
  },
  'coil-syphon': {
    description:
      'A Coil Syphon is a pressure gauge syphon with a coiled pipe section. The coil provides a compact path where condensate can collect and help protect the pressure gauge from hot process media in suitable instrumentation systems.',
    overview:
      'The coiled pipe creates several turns in a small space. Condensate can collect within the coil and act as a barrier between the process and the instrument. The coil syphon is installed between the pressure tapping and the gauge in suitable applications.',
    applications: [
      'Pressure gauge connections in steam and process lines',
      'Steam instrumentation',
      'Industrial process measurement applications where a coil syphon is suitable',
    ],
    additionalInformation:
      'Coil Syphon belongs to the Syphons category. The coiled configuration is intended for suitable pressure and steam instrumentation. Availability, material, dimensions, end connections and service suitability are confirmed for each enquiry; no material grade or rating is published until confirmed.',
  },
  'straight-syphon': {
    description:
      'A Straight Syphon is a pressure gauge syphon with a straight pipe configuration installed between the process tapping and the pressure gauge. It provides a simple arrangement where a straight syphon is suitable for the installation.',
    overview:
      'The straight body gives a direct connection between the process point and the gauge assembly. In suitable installations, it can hold condensate and help reduce heat transfer to the pressure instrument. Layout and connection requirements are checked for each application.',
    applications: [
      'Pressure gauge installations',
      'Industrial instrumentation',
      'Steam-related pressure measurement applications where a straight syphon is suitable',
    ],
    additionalInformation:
      'Straight Syphon is part of the Syphons category. The straight configuration serves suitable pressure gauge installations. Availability, material, dimensions, end connections and service suitability are confirmed for each enquiry; no material grade or rating is published until confirmed.',
  },
  'forged-elbow': {
    description:
      'A Forged Elbow is a forged pipe fitting with a bend that changes the direction of a piping connection. It joins compatible piping components in suitable industrial piping systems.',
    overview:
      'The elbow turns the flow path within a compact forged body. It is fitted at a change of direction between compatible piping components. Size, end connection and material are confirmed against the requirement.',
    applications: [
      'Direction changes in industrial piping connections',
      'Process piping systems',
      'Instrumentation connections',
      'Suitable pressure-related piping applications',
    ],
    additionalInformation:
      'Forged Elbow is listed in the Forged Fittings category. Product type: forged pipe fitting for a change of direction. Connection category: forged fitting; the end connection type is confirmed on enquiry. Material, dimensions, pressure and temperature ratings, and availability are confirmed for each enquiry and are not published until confirmed. No specific certification is claimed for this entry.',
  },
  'forged-tee': {
    description:
      'A Forged Tee is a forged pipe fitting with a main run and a branch outlet that makes a three-way connection. It is used to branch or distribute flow in suitable industrial piping systems.',
    overview:
      'The tee connects two inline piping components and a branch at one junction. It is selected for suitable piping arrangements, with the size, end connection and material confirmed against the requirement.',
    applications: [
      'Branch connections in industrial piping systems',
      'Process piping',
      'Instrumentation connections',
      'Suitable fluid distribution connections',
    ],
    additionalInformation:
      'Forged Tee is listed in the Forged Fittings category. Product type: forged pipe fitting with three connections. General function: branch or distribute flow. Connection category: forged fitting; the end connection type is confirmed on enquiry. Material, dimensions, pressure and temperature ratings, and availability are confirmed for each enquiry and are not published until confirmed. No specific certification is claimed for this entry.',
  },
  'forged-coupling': {
    description:
      'A Forged Coupling is a forged pipe fitting that joins two compatible piping components in a straight connection. It is used for inline joining in suitable industrial piping arrangements.',
    overview:
      'The coupling connects two compatible ends in line within a short forged body. It is fitted where piping components need to be joined or extended, and the size, end connection and material are confirmed for the requirement.',
    applications: [
      'Inline joints in industrial piping connections',
      'Process piping',
      'Instrumentation systems',
      'Suitable piping assemblies',
    ],
    additionalInformation:
      'Forged Coupling is listed in the Forged Fittings category. Product type: forged pipe fitting for an inline connection. General function: joins two compatible piping components. Connection category: forged fitting; the end connection type is confirmed on enquiry. Material, dimensions, pressure and temperature ratings, and availability are confirmed for each enquiry and are not published until confirmed. No specific certification is claimed for this entry.',
  },
  'forged-union': {
    description:
      'A Forged Union is a forged pipe fitting that makes a detachable connection between two compatible piping components. It allows the joint to be opened for access, maintenance or removal in suitable piping arrangements.',
    overview:
      'The union joins two compatible piping components with a central nut. The nut can be unscrewed to separate the joint when access or maintenance is needed. Size, end connection and material are confirmed for the requirement.',
    applications: [
      'Connections that may need to be opened in industrial piping systems',
      'Process piping',
      'Instrumentation connections',
      'Suitable piping assemblies requiring a detachable connection',
    ],
    additionalInformation:
      'Forged Union is listed in the Forged Fittings category. Product type: forged pipe fitting for a detachable connection. General function: connects and separates two compatible piping components. Connection category: forged fitting; the end connection type is confirmed on enquiry. Material, dimensions, pressure and temperature ratings, service suitability and availability are confirmed for each enquiry and are not published until confirmed. No specific certification is claimed for this entry.',
  },
}

// Adds a catalogue product. Content comes from productContent above; technical
// values stay empty until the company confirms them.
const createCatalogueProduct = ({
  id,
  slug,
  name,
  category,
  division = null,
  image = null,
  imageAlt = '',
  homepageFeatured = false,
  availability = null,
  illustrativeImage = false,
}) => {
  const content = productContent[slug] ?? {}

  return {
    id,
    slug,
    name,
    category,
    division,
    subcategory: productSubcategories[slug] ?? category,
    quoteEnabled: true,
    homepageFeatured,
    availability,
    illustrativeImage,
    description:
      content.description ?? 'Product information for this item is shared on enquiry.',
    overview:
      content.overview ??
      'Contact our team for details about this product and its intended application.',
    image,
    imageAlt,
    gallery: [],
    material: null,
    dimensions: null,
    applications: content.applications ?? [],
    specifications: [],
    additionalInformation:
      content.additionalInformation ??
      'Contact our team for additional product information and availability.',
    relatedProducts: [],
  }
}

export const productsHero = {
  title: 'Industrial Piping Products',
  description:
    'IBR-approved piping components manufactured in-house, and a complete range of plates, round bars, pipes, tubes and valves supplied through our Premium Trading Division.',
  image: productsHeroImage,
  imageAlt: 'Assorted stainless steel piping components on a dark workshop table',
}

export const catalogueIntro = {
  eyebrow: 'Product Catalogue',
  title: 'Explore Our Product Catalogue',
  content:
    'Our catalogue lists only the official KHIZAR FORGE AND FITTINGS range. Manufactured products are made in-house under Indian Boiler Regulations (IBR). Trading products are supplied through our Premium Trading Division.',
}

export const productEnquiryMessage =
  'Tell us the product you need and our team will help with your enquiry.'

export const productsData = [
  // Manufactured By Us — Under IBR: Forged Flanges
  createCatalogueProduct({
    id: 'product-5',
    slug: 'slip-on-flanges',
    name: 'Slip On Flange',
    category: 'Forged Flanges',
    division: 'manufactured',
    image: slipOnFlanges,
    imageAlt: 'Stainless steel slip-on pipe flanges on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-6',
    slug: 'weld-neck-flanges',
    name: 'Weld Neck Flange',
    category: 'Forged Flanges',
    division: 'manufactured',
    image: weldNeckFlanges,
    imageAlt: 'Stainless steel weld neck pipe flanges on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-7',
    slug: 'blind-flanges',
    name: 'Blind Flange',
    category: 'Forged Flanges',
    division: 'manufactured',
    image: blindFlanges,
    imageAlt: 'Solid stainless steel blind flanges with bolt holes on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-8',
    slug: 'socket-weld-flanges',
    name: 'Socket Weld Flange',
    category: 'Forged Flanges',
    division: 'manufactured',
    image: socketWeldFlanges,
    imageAlt: 'Stainless steel socket weld pipe flanges on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-10',
    slug: 'threaded-flanges',
    name: 'Threaded Flange',
    category: 'Forged Flanges',
    division: 'manufactured',
    image: threadedFlanges,
    imageAlt: 'Stainless steel threaded pipe flanges on a clean studio background',
  }),

  // Manufactured By Us — Under IBR: Buttweld Fittings
  createCatalogueProduct({
    id: 'product-18',
    slug: 'buttweld-elbow',
    name: 'Buttweld Elbow',
    category: 'Buttweld Fittings',
    division: 'manufactured',
    image: buttweldElbow,
    imageAlt: 'Stainless steel butt weld 90 degree elbow pipe fitting with plain bevelled ends on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-31',
    slug: 'buttweld-tee',
    name: 'Buttweld Tee',
    category: 'Buttweld Fittings',
    division: 'manufactured',
    image: buttweldTee,
    imageAlt: 'Stainless steel butt weld equal tee pipe fitting with three plain bevelled ends on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-32',
    slug: 'buttweld-reducer',
    name: 'Buttweld Reducer',
    category: 'Buttweld Fittings',
    division: 'manufactured',
    image: buttweldReducer,
    imageAlt: 'Stainless steel buttweld concentric reducer pipe fitting on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-33',
    slug: 'buttweld-cap',
    name: 'Buttweld Cap',
    category: 'Buttweld Fittings',
    division: 'manufactured',
    image: buttweldCap,
    imageAlt: 'Stainless steel buttweld pipe caps on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-34',
    slug: 'buttweld-bend',
    name: 'Buttweld Bend',
    category: 'Buttweld Fittings',
    division: 'manufactured',
    image: buttweldBend,
    imageAlt: 'Stainless steel buttweld pipe bend on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-35',
    slug: 'buttweld-stub-end',
    name: 'Buttweld Stub End',
    category: 'Buttweld Fittings',
    division: 'manufactured',
    image: buttweldStubEnd,
    imageAlt: 'Stainless steel butt weld lap joint stub end with loose flange ring on a clean studio background',
  }),

  // Manufactured By Us — Under IBR: Socket Weld Fittings
  createCatalogueProduct({
    id: 'product-36',
    slug: 'socket-weld-elbow',
    name: 'Socket Weld Elbow',
    category: 'Socket Weld Fittings',
    division: 'manufactured',
    image: socketWeldElbow,
    imageAlt: 'Stainless steel socket weld 90 degree elbow pipe fitting with two female socket ends on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-37',
    slug: 'socket-weld-tee',
    name: 'Socket Weld Tee',
    category: 'Socket Weld Fittings',
    division: 'manufactured',
    image: socketWeldTee,
    imageAlt: 'Stainless steel socket weld equal tee pipe fitting with three female socket ends on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-38',
    slug: 'socket-weld-coupling',
    name: 'Socket Weld Coupling',
    category: 'Socket Weld Fittings',
    division: 'manufactured',
    image: socketWeldCoupling,
    imageAlt: 'Stainless steel socket weld pipe couplings on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-39',
    slug: 'socket-weld-union',
    name: 'Socket Weld Union',
    category: 'Socket Weld Fittings',
    division: 'manufactured',
    image: socketWeldUnion,
    imageAlt: 'Stainless steel socket weld union pipe fitting on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-40',
    slug: 'socket-weld-cap',
    name: 'Socket Weld Cap',
    category: 'Socket Weld Fittings',
    division: 'manufactured',
    image: socketWeldCap,
    imageAlt: 'Stainless steel socket weld pipe caps on a clean studio background',
  }),

  // Manufactured By Us — Under IBR: Threaded Fittings
  createCatalogueProduct({
    id: 'product-41',
    slug: 'threaded-elbow',
    name: 'Threaded Elbow',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedElbow,
    imageAlt: 'Threaded stainless steel 90 degree elbow pipe fitting with two female threaded ends on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-42',
    slug: 'threaded-tee',
    name: 'Threaded Tee',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedTee,
    imageAlt: 'Threaded stainless steel equal tee pipe fitting with three female threaded ends on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-43',
    slug: 'threaded-coupling',
    name: 'Threaded Coupling',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedCoupling,
    imageAlt: 'Threaded stainless steel inline pipe couplings with female threaded ends on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-44',
    slug: 'threaded-union',
    name: 'Threaded Union',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedUnion,
    imageAlt: 'Threaded stainless steel pipe union fitting on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-45',
    slug: 'threaded-plug',
    name: 'Threaded Plug',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedPlug,
    imageAlt: 'Threaded stainless steel pipe plugs on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-46',
    slug: 'threaded-nipple',
    name: 'Threaded Nipple',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedNipple,
    imageAlt: 'Threaded stainless steel pipe nipples on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-47',
    slug: 'threaded-bushing',
    name: 'Threaded Bushing',
    category: 'Threaded Fittings',
    division: 'manufactured',
    image: threadedBushing,
    imageAlt: 'Threaded stainless steel pipe bushings on a clean studio background',
  }),

  // Manufactured By Us — Under IBR: Plate Flanges
  createCatalogueProduct({
    id: 'product-65',
    slug: 'slip-on-plate-flange',
    name: 'Slip On Plate Flange',
    category: 'Plate Flanges',
    division: 'manufactured',
    image: slipOnPlateFlange,
    imageAlt: 'Stainless steel slip-on plate flanges with a centre bore and bolt holes on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-66',
    slug: 'blind-plate-flange',
    name: 'Blind Plate Flange',
    category: 'Plate Flanges',
    division: 'manufactured',
    image: blindPlateFlange,
    imageAlt: 'Solid stainless steel blind plate flange with bolt holes and no centre bore on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-48',
    slug: 'spectacle-blind-flange',
    name: 'Spectacle Blind Flange',
    category: 'Plate Flanges',
    division: 'manufactured',
    image: spectacleBlindFlange,
    imageAlt: 'Stainless steel spectacle blind flange with a solid blind end and an open ring end on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-49',
    slug: 'plate-flanges-as-per-drawing',
    name: 'Plate Flanges as per Drawing',
    category: 'Plate Flanges',
    division: 'manufactured',
    image: plateFlangesDrawing,
    imageAlt: 'Custom machined stainless steel plate flange on a clean studio background',
  }),

  // Supplied By Us — Premium Trading Division: Plate
  createCatalogueProduct({
    id: 'product-50',
    slug: 'boiler-quality-plates',
    name: 'Boiler Quality Plates',
    category: 'Plate',
    division: 'trading',
    image: boilerQualityPlates,
    imageAlt: 'Stack of thick boiler quality steel plates on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-51',
    slug: 'ms-plates',
    name: 'MS Plates',
    category: 'Plate',
    division: 'trading',
    image: msPlates,
    imageAlt: 'Stack of mild steel plates on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-52',
    slug: 'ss-plates',
    name: 'SS Plates',
    category: 'Plate',
    division: 'trading',
    image: ssPlates,
    imageAlt: 'Stack of brushed stainless steel plates on a clean studio background',
  }),

  // Supplied By Us — Premium Trading Division: Round Bar
  createCatalogueProduct({
    id: 'product-27',
    slug: 'stainless-steel-round-bars',
    name: 'SS Round Bar',
    category: 'Round Bar',
    division: 'trading',
    image: stainlessSteelRoundBars,
    imageAlt: 'Bundle of solid stainless steel round bars on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-53',
    slug: 'cs-round-bars',
    name: 'CS Round Bar',
    category: 'Round Bar',
    division: 'trading',
    image: csRoundBars,
    imageAlt: 'Bundle of carbon steel round bars on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-54',
    slug: 'alloy-steel-round-bars',
    name: 'Alloy Steel Round Bar',
    category: 'Round Bar',
    division: 'trading',
    image: alloySteelRoundBars,
    imageAlt: 'Bundle of alloy steel round bars on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-55',
    slug: 'bright-bars',
    name: 'Bright Bar',
    category: 'Round Bar',
    division: 'trading',
    image: brightBars,
    imageAlt: 'Bundle of polished bright steel round bars on a clean studio background',
  }),

  // Supplied By Us — Premium Trading Division: Pipes & Tubes
  createCatalogueProduct({
    id: 'product-59',
    slug: 'boiler-tubes',
    name: 'Boiler Tubes',
    category: 'Pipes & Tubes',
    division: 'trading',
    image: boilerTubes,
    imageAlt: 'Bundle of steel boiler tubes on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-56',
    slug: 'seamless-pipes',
    name: 'Seamless Pipes & Tubes',
    category: 'Pipes & Tubes',
    division: 'trading',
    image: seamlessPipes,
    imageAlt: 'Bundle of seamless steel pipes on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-57',
    slug: 'welded-pipes',
    name: 'Welded Pipes & Tubes',
    category: 'Pipes & Tubes',
    division: 'trading',
    image: weldedPipes,
    imageAlt: 'Stack of hollow welded steel pipes with a visible weld seam on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-58',
    slug: 'erw-pipes',
    name: 'ERW Pipes & Tubes',
    category: 'Pipes & Tubes',
    division: 'trading',
    image: erwPipes,
    imageAlt: 'Bundle of ERW steel pipes on a clean studio background',
  }),

  // Supplied By Us — Premium Trading Division: Valves
  createCatalogueProduct({
    id: 'product-11',
    slug: 'ball-valves',
    name: 'Ball Valve',
    category: 'Valves',
    division: 'trading',
    image: ballValves,
    imageAlt: 'Stainless steel ball valve with lever handle on a clean studio background',
    homepageFeatured: true,
  }),
  createCatalogueProduct({
    id: 'product-13',
    slug: 'butterfly-valves',
    name: 'Butterfly Valve',
    category: 'Valves',
    division: 'trading',
    image: butterflyValves,
    imageAlt: 'Stainless steel butterfly valve with lever handle on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-14',
    slug: 'gate-valves',
    name: 'Gate Valve',
    category: 'Valves',
    division: 'trading',
    image: gateValves,
    imageAlt: 'Industrial gate valve with handwheel on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-15',
    slug: 'globe-valves',
    name: 'Globe Valve',
    category: 'Valves',
    division: 'trading',
    image: globeValves,
    imageAlt: 'Stainless steel globe valve with handwheel on a clean studio background',
  }),
  createCatalogueProduct({
    id: 'product-16',
    slug: 'check-valves',
    name: 'Check Valve',
    category: 'Valves',
    division: 'trading',
    image: checkValves,
    imageAlt: 'Stainless steel flanged swing check valve with bolted top cover on a clean studio background',
  }),

  // Supplied By Us — Premium Trading Division: Boiler Parts & Accessories
  // Official information names this category only. No individual products are
  // listed here until the company confirms them.

  // Syphons: division and availability are not confirmed. These entries use
  // general product information and illustrative product renders only.
  createCatalogueProduct({
    id: 'product-67',
    slug: 'pigtail-syphon',
    name: 'Pigtail Syphon',
    category: 'Syphons',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: pigtailSyphon,
    imageAlt:
      'Illustrative product render of a stainless steel Pigtail Syphon with a pigtail curl and threaded ends on a light grey background',
  }),
  createCatalogueProduct({
    id: 'product-68',
    slug: 'u-type-syphon',
    name: 'U-Type Syphon',
    category: 'Syphons',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: uTypeSyphon,
    imageAlt:
      'Illustrative product render of a stainless steel U-Type Syphon with a U-shaped bend and threaded ends on a light grey background',
  }),
  createCatalogueProduct({
    id: 'product-69',
    slug: 'coil-syphon',
    name: 'Coil Syphon',
    category: 'Syphons',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: coilSyphon,
    imageAlt:
      'Illustrative product render of a stainless steel Coil Syphon with a coiled tube and threaded end on a light grey background',
  }),
  createCatalogueProduct({
    id: 'product-70',
    slug: 'straight-syphon',
    name: 'Straight Syphon',
    category: 'Syphons',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: straightSyphon,
    imageAlt:
      'Illustrative product render of a stainless steel Straight Syphon tube with threaded ends on a light grey background',
  }),

  // Forged Fittings: proposed catalogue entries. Manufacturing division,
  // material and availability are not confirmed; content uses general
  // product information only.
  createCatalogueProduct({
    id: 'product-71',
    slug: 'forged-elbow',
    name: 'Forged Elbow',
    category: 'Forged Fittings',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: forgedElbow,
    imageAlt:
      'Illustrative product render of a forged steel elbow pipe fitting with two female threaded socket openings on a light grey background',
  }),
  createCatalogueProduct({
    id: 'product-72',
    slug: 'forged-tee',
    name: 'Forged Tee',
    category: 'Forged Fittings',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: forgedTee,
    imageAlt:
      'Illustrative product render of a forged steel tee pipe fitting with three female threaded socket openings on a light grey background',
  }),
  createCatalogueProduct({
    id: 'product-73',
    slug: 'forged-coupling',
    name: 'Forged Coupling',
    category: 'Forged Fittings',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: forgedCoupling,
    imageAlt:
      'Illustrative product render of a forged steel coupling pipe fitting with two female threaded socket openings on a light grey background',
  }),
  createCatalogueProduct({
    id: 'product-74',
    slug: 'forged-union',
    name: 'Forged Union',
    category: 'Forged Fittings',
    availability: 'Enquire for Availability',
    illustrativeImage: true,
    image: forgedUnion,
    imageAlt:
      'Illustrative product render of a forged steel union pipe fitting with a central hex nut and two female threaded socket openings on a light grey background',
  }),
]

// Curated homepage selection: 8 official products from different categories.
export const HOMEPAGE_PRODUCT_LIMIT = 8

export const homepageFeaturedProducts = productsData
  .filter((product) => product.homepageFeatured)
  .slice(0, HOMEPAGE_PRODUCT_LIMIT)

export function getProductBySlug(slug) {
  return productsData.find((product) => product.slug === slug)
}
