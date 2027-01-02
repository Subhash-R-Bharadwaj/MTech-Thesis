const timelineEvents = [
  {
    id: 56,
    date: "14/12/2026 - present",
    title: "Transient Grating",
    content:
      "THG Detection, Spectrogram, Pump-probe Shadowgraphy, Pump-probe Self Diffraction Analysis",
  },
  {
    id: 55,
    date: "07/12/2026-11/12/2026",
    title: "Studying and Algorithm Optimization",
    content:
      "Understanding broadband wavelength effects in interference nad interactions. Incorporating into algorithm for better reconstruction of mask geometry. Using data from OPTICS LAB GUI simulation.",
  },
  {
    id: 54,
    date: "27/11/2026 - 04/12/2026",
    title: "Sem III Review",
    content: "Went to Pune for review.",
  },
  {
    id: 53,
    date: "26/11/2026",
    title: "Fringes with Astrella",
    content:
      "Got beamtime thanks to Prashant sir. Mukesh helped align and setup Astrella beam with my setup at low energies using HWP and NPBS. He left and Prashant sir came to check at 13:00. Told me that the alignment is garbage and all my readings and data will have aberrations. He spoke of Fresnel-Fraunhofer transition, optical image measurement of apertures and more. Spent time in lab till 18:00 trying to align and collect data but found it very difficult without stage and also 1st time.",
  },
  {
    id: 52,
    date: "23/11/2026 - 25/11/2026",
    title: "Data Analysis",
    content:
      "Optmizing algorithm to return reconstructed geometry using calibration data. Working decently for CW monocromatic",
  },
  {
    id: 51,
    date: "19/11/2026 - 20/11/2026",
    title: "Data Analysis",
    content:
      "Got physical pixel calibration from USAF data and using to calculate fringe spacing in um.",
  },
  {
    id: 50,
    date: "18/11/2026",
    title: "Interferometer Setup Calibration",
    content:
      "Borrowed USAF calibration optic. Performed experiment again with new working distances. Placed USAF at object plane and got decent images of the patterns. Might be error because I had to move the object to get accurate focus by hand because I don't have access to a stage.",
  },
  {
    id: 49,
    date: "09/11/2026 - 17/11/2026",
    title: "PW Lab Chamber-Beamline setup and Pumping",
    content:
      "Closed down chamber, connected with turning chamber using beam lines and bellows, pumped down chambers individually and together. Closed down any leaks found. Lab equipment procurement. Understood pumps, scrolls and turbo. Finally got a combined vacuum pressure around 8 x 10-1 mbar, without using any turbo yet.",
  },
  {
    id: 48,
    date: "05/11/2026",
    title: "More Data Collection",
    content:
      "Took data for all 4 masks and random beamlets. Still random magnification. Trying to code for accurate pattern recognition algorithm.",
  },
  {
    id: 47,
    date: "03/11/2026",
    title: "Random magnification",
    content:
      "Couldn't get 200mm tube lens to focus beam exactly onto camera sensor. Moving camera up and down the axis so magnification factor is random.",
  },
  {
    id: 46,
    date: "30/10/2026",
    title: "Enlarged Fringes",
    content:
      "Used 20x objective to get enlarged fringes with all 4 masks. Reverse algorithm still giving error in mask geometry after factoring magnification factor. ",
  },
  {
    id: 45,
    date: "27/10/2026",
    title: "IMPALA Algorithm",
    content:
      "Got 3 new masks printed. Got to know about IMPALA Algorithm used to get spatiotemporal couplings(STC's) of incoming beam. Started reading up on IMPALA and Zernike Polynomials",
  },
  {
    id: 44,
    date: "26/10/2026",
    title: "Reverse Algorithm",
    content:
      "Wrote reverse algorithm code in Python to calculate distance b/w holes in mask using fringe spacing. Used 1D FFT slice to calculate - got an error of ~3mm, spoke with Prashant sir and he said it could be because of alignemnt. Told to go ahead with random slits and 2D FFT reverse algorithm. Need to get circular c/s beam. Don't have access to cylindrical lenses to convert rectangular c/s to circular, no pinhole also to do spatial filtering. Tried with green diode laser but couldn't get fringes at all at focal point. Mostly because of camera resolution or coherence of new laser.",
  },
  {
    id: 43,
    date: "22/10/2026-24/10/2026",
    title: "Interference Pattern",
    content:
      "Got outer fringes but still no central fringes with 2 ND filters(OD4 and OD1). Got one more ND filter(OD 2) on 24th and attenuated the beam. Got central fringes.",
  },
  {
    id: 42,
    date: "16/10/2026",
    title: "Beam Expansion",
    content:
      "Designed mount and mask using AutoCAD. Got it 3D printed. Couldn't get required expansion using 2 lenses as diode laser is rectnagular c/s. Used microscope objective with 3D printed mount and collimating lens to expand to around 8x magnification - length expanded but width not much, but enough for mask holes.",
  },
  {
    id: 41,
    date: "12/10/2026-13/10/2026",
    title: "Interferometer Setup",
    content:
      "Spoke with Prashanth sir about lack of optics for my setup. He told to start with 3D printed masks while procuring opto-mechanics. But Ravi and Abhisek said to get a metal mask machined because Astrella power will melt 3D printed material and pose as fire hazard. Started wtih diode laser now. Made do with whatever kind of optomechanics we have.",
  },
  {
    id: 40,
    date: "08/10/2026",
    title: "Interference Alignment",
    content: "Managed to find very few opto-mechanics. Need more for my setup",
  },
  {
    id: 39,
    date: "05/10/2026 - 07/10/2026",
    title: "Interference Alignment Setup",
    content:
      "Understanding interference pattern and delay line setup. Trying to design an interferometer for 2-color SHHG experiment.",
  },
  {
    id: 38,
    date: "01/10/2026",
    title: "Presention on Electron Plasma Waves and Electron Trapping",
    content: "",
  },
  {
    id: 37,
    date: "29/09/2026",
    title: "Thesis work Deciding Meeting",
    content:
      "Had meeting with Anubal team, Prashant sir and Mukesh about eli proposal - Plasma Grating for HHG. Have been asked to work on producing accurate interference with beams and then Mukesh will focus onto liquid sheet. Finally plasma gradient should be made to move for HHG ",
  },
  {
    id: 36,
    date: "24/09/2026",
    title:
      "Presention on Nonlinear Effects - Self-Focusing and Ponderomotive Force",
    content: "",
  },
  {
    id: 35,
    date: "17/09/2026",
    title: "Presention on Propagation of Ultrashort Pulses in Plasma",
    content: "",
  },
  {
    id: 34,
    date: "10/09/2026",
    title: "ICPP Abstract and Presentation Paper",
    content:
      "Submitted abstract for ICPP titled '3D Magnetic Mapping and Trajectory Simulation of Electron Spectrometer for High Repition Rate Laser Plasma Interaction'. Finalized on one review paper for presentation. Mukesh and Tamanna will be presenting another bigger review article together.",
  },
  {
    id: 33,
    date: "08/09/2026",
    title: "CNC Stage Distance Calibration, Presentation Planning",
    content:
      "It was decided that Mukesh, Tamanna and I will read review articles on basics of LWFA and will present our understandings one dat each week from here on. Rakesh said he'll share papers. Did CNC stage distance calibration and verified using vernier.",
  },
  {
    id: 32,
    date: "07/09/2026",
    title: "ESM Correction and E50 Chamber Setup",
    content:
      "Iron housing wouldn't fir into Al stage. Ravi said time-averaging wasn't enough for the data plot I showed, need to map again. Gave it to workshop for correction. Mukesh, Tamanna and I cleaned the E50 chamber ports with water, soap and Isopropanol.",
  },
  {
    id: 31,
    date: "03/09/2026",
    title: "PW Lab Assembly",
    content:
      "Removed breadboards, turning chambers from packed boxes with Mukesh, Tamanna and Ameya.",
  },
  {
    id: 30,
    date: "02/09/2026",
    title: "Electron Trajectory Simulation",
    content:
      "Understood the math and did simulation of electron trajectory using Python for constant magnetic field and also varying magnetic field from interpolated data.",
  },
  {
    id: 29,
    date: "30/08/2026 - 01/09/2026",
    title: "Magnetic Field Mapping",
    content:
      "Using Gcode program, Gaussmeter, CNC stage performed magnetic field mapping. Intitally poles were not oriented properly - got both negative and positive values. Corrected that and got better dataset. Interpolated the data. Observed 154uSv radiation on dosimeter in the lab.",
  },
  {
    id: 28,
    date: "12/08/2026",
    title: "Beamline Setup",
    content:
      "Astrella beamline is ready using mirrors and focused using OAP. Saw plasma filament at high power setting.",
  },
  {
    id: 27,
    date: "11/08/2026",
    title: "Beam Image and Tracking",
    content:
      "Laser beam imaged using pinhole/aperture on camera. Motor movement shows motion of beam spot. Only single camera not enough for accurate centering and alignment. Abhisek explained usage of 2 camera setup for this project.",
  },
  {
    id: 26,
    date: "07/08/2026",
    title: "Camera + Mirror Integration",
    content:
      "Optimizing code and hardware. GOt IR laser, mount, ND filter to start alignment and correction.",
  },
  {
    id: 25,
    date: "05/08/2026 - 07/08/2026",
    title: "Vacuum Chamber Setup",
    content:
      "Dhrithsh and I cleaned, installed and connected VC to pump, Nitrogen cylinder. Did vacuum test and got 10^(-2)mbar",
  },
  {
    id: 24,
    date: "05/08/2026",
    title: "Camera Setup",
    content:
      "Got the Allied Vision camera. Looked up the camera information, downloaded and got used to the software and interface. Got to know about PoE, learnt more about camera and detectors. ",
  },
  {
    id: 23,
    date: "04/08/2026",
    title: "Mirror Side Ready",
    content:
      "Got another NANO, rewrote code for single Arduino and tested using only 1 motor-mirror assembly because ULNs were faulty. Python-Arduino comm looks good.",
  },
  {
    id: 22,
    date: "03/08/2026",
    title: "Astrella Laser",
    content:
      "Saw inside the laser assembly - pump chamber, stretcher, amplifier system, etc., Ravi & Abhisek asked a lot of questions - looking for answers.",
  },
  {
    id: 21,
    date: "03/08/2026",
    title: "Code working with mirrors",
    content:
      "Checked code with mirrors. Needed another NANO to operate another mirror but was told we can use analog pins in place of digital, so tried with that.\nSmoked the NANO - heard a small pop and smelled smoke, immediately turned off the power supplies. Maybe wiring/powering/ULN issue. Waiting for new NANO.",
  },
  {
    id: 20,
    date: "03/08/2026",
    title: "ESM Stage Components",
    content: "Stage components ready in workshop, assembly pending.",
  },
  {
    id: 19,
    date: "27/07/2026 - 30/07/2026",
    title: "TIFR - Mumbai: PW/TW lab shifting",
    content:
      "Dismantling & packing of beamlines, vacuum chambers, compressors, perspex, bellows, flanges, feedthroughs. Got to know many new components used in high intensity laser labs.",
  },
  {
    id: 18,
    date: "25/07/2026",
    title: "Code working with motor",
    content:
      "Checked code with motor working as needed. Setup with mirrors & mounts pending.",
  },
  {
    id: 17,
    date: "23/07/2026",
    title: "Code & Script Optimization for Mirror Alignment Project",
    content:
      "Finished Python script for 2 mirrors, both position & angle. Need to check with mirrors, cameras & laser beam.",
  },
  {
    id: 16,
    date: "23/07/2026",
    title: "Searching new problem statement?",
    content: "Reading about LPP challenges & applications.",
  },
  {
    id: 15,
    date: "21/07/2026",
    title: "Centroid detection",
    content:
      "Understood logic of centroid live tracking using python & laptop camera. Used hbr for laptop. Need grayscale to measure intensity. Waiting for cameras & motor resolution.",
  },
  {
    id: 14,
    date: "17/07/2026",
    title: "Expectation-Maximization",
    content:
      "ML based algorithm.\nReading papers, watching videos. Not able to understand yet. Fair idea of EM from coin-probability problem, but need to relate to spectrum reconstruction.",
  },
  {
    id: 13,
    date: "17/07/2026",
    title: "Mirror alignment project - connection flaws, code & hardware",
    content:
      "Slightly understood logic, py-script & Arduino code. New py-libraries, fns, etc., New components, 3D printed models. Waiting for lab to get ready to fix mirrors & start alignment.",
  },
  {
    id: 12,
    date: "15/07/2026",
    title: "Iterative Reconstruction",
    content:
      "NNLS, EM, Kramer's Law, Richardson-Lucy method. NNLS is basic algebra, rest are stats methods. Need to read up papers on accurate spectrum reconstruction.",
  },
  {
    id: 11,
    date: "15/07/2026",
    title: "Spectral Unfolding",
    content:
      "Matrix inversion problem cannot do inverse directly. Underdetermined system",
  },
  {
    id: 10,
    date: "14/07/2026",
    title: "Mirror alignment for far-field imaging",
    content:
      "Project that Srivatsa was working on. Attach motors to mirror posts. Python-Arduino-motor comms to center laser beam to reference point(camera center).",
  },
  {
    id: 9,
    date: "13/07/2026",
    title: "Hyperspectral Data Cube",
    content: "Image-processing, pixel-by-pixel data processing.",
  },
  {
    id: 8,
    date: "13/07/2026",
    title: "Ross Pairs",
    content:
      "Use K-edges, subtract to get bandpass. \nCan find a more direct method as subtraction loses most data.",
  },
  {
    id: 7,
    date: "07/07/2026",
    title: "Filters",
    content: "CXRO database, 10-30 keV, different thicknesses, K-edges.",
  },
  {
    id: 6,
    date: "06/07/2026",
    title: "X-Ray HSI",
    content:
      "Bremsstrahlung radiation. Optimize e- beam, separate broadband X-ray spectrum, filters / TES.",
  },
  {
    id: 5,
    date: "03/07/2026",
    title:
      "Project idea - Optimize LPI parameters to produce reproducible high energy e- beams with low energy spread & low emittance.",
    content: " Not very application based.",
  },
  {
    id: 4,
    date: "01/07/2026",
    title: "ESM Hall Probe Calibration",
    content:
      "Hall sensor + ADS1115 + IRF540 + LM358N + K-POT.\nHall sensor likely saturated. Couldn't figure out issue. Might be shorted somewhere.",
  },
  {
    id: 3,
    date: "26/06/2026",
    title: "Pre-pulse engineering & plasma gradient modelling",
    content: "No pre-pulse application anytime soon. Using pedestal only.",
  },
  {
    id: 2,
    date: "25/06/2026",
    title: "ESM stage movement",
    content:
      "Arduino + A4988 + motor.\nUnderstood components, logic. Wrote python script & Arduino code & tested for X-Axis. Waiting for stage dimensions from workshop & new A4988 drivers.",
  },
  {
    id: 1,
    date: "25/06/2026",
    title: "e- Beam & X-Ray Generation",
    content:
      "Laser-methanol/ethanol droplet interaction understanding.\nPapers & thesis reading: understanding underlying science, hardware, etc.",
  },
];

function renderPanoramic() {
  const track = document.getElementById("panoramicTrack");
  const viewport = document.getElementById("panoramicViewport");
  const tooltip = document.getElementById("eventTooltip");
  const tDate = document.getElementById("tooltipDate");
  const tTitle = document.getElementById("tooltipTitle");
  const tBody = document.getElementById("tooltipBody");

  // Render events along the highway (chronological: past on left -> newest on right)
  const ordered = [...timelineEvents].reverse();

  ordered.forEach((evt, idx) => {
    const isTop = idx % 2 === 0;

    const node = document.createElement("div");
    node.className = `panoramic-node ${isTop ? "pos-top" : "pos-bottom"}`;
    node.innerHTML = `
      <div class="node-card">
        <div class="node-date">${evt.date}</div>
        <div class="node-title">${evt.title}</div>
      </div>
      <div class="stem"></div>
      <div class="anchor-dot"></div>
    `;

    const card = node.querySelector(".node-card");
    card.addEventListener("mouseenter", () => {
      tDate.textContent = evt.date;
      tTitle.textContent = evt.title;
      tBody.textContent = evt.content;
      tooltip.style.display = "block";
    });

    card.addEventListener("mousemove", (e) => {
      const offset = 16;
      const tooltipWidth = tooltip.offsetWidth || 300;
      const tooltipHeight = tooltip.offsetHeight || 120;
      const winWidth = window.innerWidth;
      const winHeight = window.innerHeight;

      // Position horizontally: flip to left if it extends past right window boundary
      let left = e.clientX + offset;
      if (left + tooltipWidth > winWidth - offset) {
        left = e.clientX - tooltipWidth - offset;
      }
      // Safety clamp for left window boundary
      left = Math.max(offset, left);

      // Position vertically: flip above cursor if it extends past bottom window boundary
      let top = e.clientY + offset;
      if (top + tooltipHeight > winHeight - offset) {
        top = e.clientY - tooltipHeight - offset;
      }
      // Safety clamp for top window boundary
      top = Math.max(offset, top);

      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    });

    card.addEventListener("mouseleave", () => {
      tooltip.style.display = "none";
    });

    track.appendChild(node);
  });

  // Enable vertical mouse-wheel to scroll horizontally
  viewport.addEventListener("wheel", (evt) => {
    if (evt.deltaY !== 0) {
      evt.preventDefault();
      viewport.scrollLeft += evt.deltaY * 1.5;
    }
  });
}

document.addEventListener("DOMContentLoaded", renderPanoramic);
