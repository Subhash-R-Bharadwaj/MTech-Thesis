const eventDictionary = {
  phase1: {
    date: "Phase 1",
    title: "Theory and Fringe Analysis",
    content: String.raw`\begin{enumerate}
      \item Collinear and non-collinear interference, same color and 2-color interference theory.
      \item Simulate non-collinear interference fringes using Python.
      \item Initial interferometer design.
      \item Procure optics and optomechanics for initial experiment.
      \item Change in interferometer design - using mask to get 2 separate beams. 3D printed 1 mask.
      \item Started with diode laser(750nm, rectangular beam). Could not get required lenses for Galilean type beam expander, swithced to Keplarian using 6.3x microscope objective.
      \item Beam expands but width expansion is not enough for 7mm holes. Used only 6mm holes for intial data.
      \item Got 250mm lens for focusing. Saw interference fringes on camera. Leant how much exposure to set for camera to get good contrast. Took data for 6mm holes.
      \item Analyzed data using Python. Prepared basic reverse algorithm using 2D FFT and calculated fringe spacing, hole diameter - not accurate, mostly because of 2 reasons:
        \begin{itemize}
          \item Full circular beam profile not passing through 6mm holes, some diffraction from edges of holes.
          \item Optical alignment not precise. Not using any stage, moving all components by hand.
        \end{itemize}
      \item Analyzed focal spot. Learnt more about Gaussian fitting, FFT, etc.,
      \item Got green diode laser(532nm, circular beam). Same setup but because of circular c/s, beam is expanding to good dimensions. 3D printed 3 more different masks for more data.
      \item Observed fringes were very small, because of change in wavelength. Got 20x objective and set it up b/w focusing lens and camera. Got decent size fringes on camera. Took data for 3 masks.
      \item Horizontal and vertical fringes are forming efficiently. But any other orientation of holes, close distance not producing good fringes. Need to understand why.
      \item Objective not placed at exact focal/interference plane. Could not get another 200mm focusing lens to capture fringe pattern(object) onto camera sensor.
      \item Aquired data is of unkown magnification. Reverse algorithm not giving correct mask geometry.
      \item Green laser, focusing lens not available. Using red laser but rectangular c/s expansion isn't efficient. Couldn't get access to cylindrical lenses so trying to do spatial filtering to convert rectangular beam to circular c/s.
      \item Back to green laser. Got more data with all random masks but magnification unkown because of no tube lens after 2nd objective.
      \item Got USAF resolution target and placed it at exact object plane. Captured images using white light.
      \item USAF patterns have slight error because of manual movement at object plane as I don't have access to a stage.
      \item USAF image pattern analysis done. Group 5, Element 1. Measured ~40px width and got 1px ~ 0.3906um.
      \item Using this, calculated magnification of system and used it to calculate hole diameters from fringe analysis. Got good agreement with actual hole diameters.
      \item Data collection for the 1st time using Astrella beam.
      \item Understanding broadband wavelength and optmizing algorithm for better reconstruction of fringes. Using data from OPTICS LAB GUI simulation.
    \end{enumerate}`,
  },
  phase2: {
    date: "Phase 2",
    title: "Liquid Sheet Transient Grating, Plasma Grating Analysis",
    content: String.raw`\begin{enumerate}
      \item 14/12/2026 - +1 THG order and spectrogram at different energies.
      \begin{itemize}
        \item run 1 time scan : wp250°, 3%, 25dB, 1000us : 53uJ.
        \item run 1 time scan : wp264°, 100%, 25dB, 31750us : 1.28mJ.
        \item run 1 time scan : wp240°, 3%, 25dB, 5773us : 32uJ.
        \item time scan parameters: stage calibration: 4.2mm=1mm; sweep range: 1mm(-0.5to0.5); feed rate: 2mm/s; camera fps: 14.
        \item spectrometer parameters: delay: 60ms; integration time: 10ms; fps: 16.
      \end{itemize}
      \item 15/12/2026 - Focal spot analysis, Interference fringes with delay.
      \begin{itemize}
        \item only delay beam scan.
        \item focal spot scan with and without 5cm expansion lens.
        \item interference fringes time scan for 5 and 16 fps.
        \item USAF calibration for focal spot and fringe spacing analysis.
        \item same delay scan parameters as 14/12/2026.
      \end{itemize}
      \item 16/12/2026 - THG individual order images at different energies.
      \begin{itemize}
        \item -5,-3,-1,+1,+3,+5 for wp250°, 3% - 53uJ.
        \item -7,-5,-3,-1,+1,+3,+5,+7,+9 for wp250°, 3% - 53uJ.
        \item -11,-9,-7,-5,-3,-1,+1,+3,+5,+7,+9,+11 for wp264°, 5% - 917uJ.
        \item background images.
      \end{itemize}
      \item 17/12/2026 - ND calibaration and THG individual orders at different energies.
      \begin{itemize}
        \item ND calibration for +1 THG order for 264°, 5% - 917uJ.
        \item Calculated ND1 as ND3.13. 100% transmission to 0.07% transmission.
        \item -7,-5,-3,-1,+1,+3,+5,+7 at different energies with 5cm expanding lens.
        \item energies: 220°-3% = 3uJ; 230°-3% = 5uJ; 240°-3% = 32uJ; 250°-3% = 53uJ; 260°-3% = 67uJ; 264°-3% = 68uJ; 264°-10% = 176uJ; 264°-20% = 344uJ; 264°-30% = 500uJ; 264°-50% = 764uJ; 264°-75% = 1mJ; 264°-100% = 1.28mJ
      \end{itemize}
      \item 18/12/2026 - Spectrum scan.
      \begin{itemize}
        \item +1 THG order spectrum for 264°, 5,10,20,30,75,100% - 2000 frames each.
        \item fundamental spectrum just after PBS, before PBS for same energies - 50 frames each.
        \item +1 THG order spectrum at different defocus positions in -Z(1,1.5,2,2.5,3mm) for 264°, 100%.
        \item Spectrogram parameters: delay: 60ms; integration time: 10ms; stage feed rate = 2mm/s; sweep range = 1mm(-0.5to0.5).
      \end{itemize}
      \item 19/12/2026 - Spectrum scan again.
      \begin{itemize}
        \item +1 THG order spectrum without HWP and PBS for 3,5,10,20,30,50,75,100%.
        \item energies: 3=48uj, 5=77uJ, 10=164uJ, 20=346uJ, 30=514uJ, 50=800uJ, 75=1.1mJ, 100=1.4mJ.
        \item Fundamental spectrum at same energies.
        \item +1 THG order spectrum at different defocus positions in +Z(1,2,4mm) for 50%.
        \item same spectrogram parameters as 18/12/2026.
      \end{itemize}
      \item 21/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item Shadowgraphy, path length calculation and probe line setup.
        \item probe is 515nm SHG using BBO.
        \item using white paper as diffuser for smooth background.
        \item captured frames to observe sheet, grating and plasma formation.
      \end{itemize}
      \item 22/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item Calculated and understood delay b/w pump and probe.
        \item Setup trigger line with calculated delay difference with signal generator.
      \end{itemize}
      \item 23/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item still using white paper as diffuser for smooth background.
        \item removed trigger line and used delay stage to control delay b/w pump and probe.
        \item captured frames to observe sheet, grating and plasma formation. single run from 0mm-40mm on delay stage.
        \item total travel is 80mm(double pass), comes to around 260ps.
      \end{itemize}
      \item 24/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item same scan as 23/12/2026.
      \end{itemize}
      \item 28/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item multiple runs at different energies.
        \item observing oscillations in grating evolution.
      \end{itemize}
      \item 30/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item Used optical diffuser instead of white paper for smooth background.
        \item 2 runs at different energies.
        \item 2 runs for single pump beam at different energies.
        \item same probe delay scan as before: 0-40mm, feed rate: 50mm/s; fps: 18.
      \end{itemize}
      \item 31/12/2026 - Pump-probe Analysis.
      \begin{itemize}
        \item 515nm and 1030nm shadowgraphy at different energies.
        \item energies: 100%, 230, 235, 242, 250, 255.
      \end{itemize}
      \item 01/01/2027 - Pump-probe Analysis.
      \begin{itemize}
        \item 515nm probe self diffraction spot analysis at different delays.
        \item energy: 189uJ
        \item Discrete measurements - 2 runs at 3mm intervals, 1 run at 1mm intervals.
      \end{itemize}
    \end{enumerate}`,
  },
  phase3: {
    date: "Phase 3",
    title: "2 Color Interference",
    content: String.raw``,
  },
};

function parseLatex(text) {
  if (!text) return "";
  let protectedBlocks = [];

  const protect = (match) => {
    protectedBlocks.push(match);
    return `%%%BLOCK_${protectedBlocks.length - 1}%%%`;
  };

  // Protect equations
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, protect);
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, protect);
  text = text.replace(/\$([^$]*?)\$/g, protect);
  text = text.replace(/\\\((.*?)\\\)/g, protect);

  // Parse LaTeX tabular, tabularx, and table environments
  text = text.replace(
    /\\begin\{table\}(\[.*?\])?([\s\S]*?)\\end\{table\}/g,
    (_, __, inner) => {
      let tableHtml = inner.replace(
        /\\centering|\\small|\\footnotesize|\\renewcommand\{.*?\}\{.*?\}/g,
        "",
      );

      // Strip from \begin{tabularx} up to \toprule or \hline to safely consume the entire column spec
      tableHtml = tableHtml.replace(
        /\\begin\{(?:tabularx|tabular)\}[\s\S]*?(?:\\toprule|\\hline)/,
        '<div class="table-container"><table><tbody><tr><td>',
      );

      // Fallback: If no \toprule exists, stop at the first \textbf{
      tableHtml = tableHtml.replace(
        /\\begin\{(?:tabularx|tabular)\}[\s\S]*?(?=\\textbf\{)/,
        '<div class="table-container"><table><tbody><tr><td>',
      );

      // Remove midrules and bottomrules
      tableHtml = tableHtml.replace(/\\midrule|\\bottomrule/g, "");

      // Close the table
      tableHtml = tableHtml.replace(
        /\\end\{(?:tabularx|tabular)\}/g,
        "</td></tr></tbody></table></div>",
      );

      // Convert LaTeX linebreaks (\\\\) to table rows
      tableHtml = tableHtml.replace(/\\\\(\s*\[.*?\])?/g, "</td></tr><tr><td>");

      // Convert LaTeX column separators (&) to table cells
      tableHtml = tableHtml.replace(/&/g, "</td><td>");

      // Parse formatting macros inside cells
      tableHtml = tableHtml.replace(
        /\\textbf\{([^}]+)\}/g,
        "<strong>$1</strong>",
      );
      tableHtml = tableHtml.replace(/\\textit\{([^}]+)\}/g, "<em>$1</em>");
      tableHtml = tableHtml.replace(/\\newline|\\linebreak/g, "<br>");

      // Clean empty/phantom rows
      tableHtml = tableHtml.replace(/<tr>\s*<td>\s*<\/td>\s*<\/tr>/g, "");

      return tableHtml;
    },
  );

  // Protect the newly formed table container
  text = text.replace(/<div class="table-container">[\s\S]*?<\/div>/g, protect);

  // Parse Lists (Process \item first before \end tags are replaced)
  text = text.replace(
    /\\item\s+([\s\S]*?)(?=\\item|\\end\{itemize\}|\\end\{enumerate\})/g,
    "<li>$1</li>",
  );
  text = text.replace(/\\begin\{itemize\}/g, "<ul>");
  text = text.replace(/\\end\{itemize\}/g, "</ul>");
  text = text.replace(/\\begin\{enumerate\}/g, "<ol>");
  text = text.replace(/\\end\{enumerate\}/g, "</ol>");

  // Text formatting & sections
  text = text.replace(/\\textbf\{([^}]+)\}/g, "<strong>$1</strong>");
  text = text.replace(/\\textit\{([^}]+)\}/g, "<em>$1</em>");
  text = text.replace(/\\section\*?\{([^}]+)\}/g, "<h2>$1</h2>");
  text = text.replace(/\\subsection\*?\{([^}]+)\}/g, "<h3>$1</h3>");

  // Newlines & paragraphs
  text = text.replace(/\\\\/g, "<br>");
  text = text.replace(/\n\n/g, "</p><p>");
  text = `<p>${text}</p>`;
  text = text.replace(/<p>\s*<\/p>/g, "");

  // Parse figure and subfigure environments
  text = text.replace(
    /\\begin\{figure\}(\[.*?\])?([\s\S]*?)\\end\{figure\}/g,
    '<div class="figure">$2</div>',
  );
  text = text.replace(
    /\\begin\{subfigure\}\{.*?\}([\s\S]*?)\\end\{subfigure\}/g,
    '<div class="subfigure">$1</div>',
  );

  // Convert \includegraphics to actual HTML image tags
  text = text.replace(
    /\\includegraphics(\[.*?\])?\{([^}]+)\}/g,
    '<img src="$2" class="latex-img" alt="$2" />',
  );

  // Convert \includevideo to HTML5 video tags
  text = text.replace(
    /\\includevideo(\[.*?\])?\{([^}]+)\}/g,
    '<video src="$2" class="latex-video" controls muted></video>',
  );

  // Clean up residual alignment tags
  text = text.replace(/\\centering|\\hfill/g, "");

  // Restore math and table blocks
  while (text.includes("%%%BLOCK_")) {
    text = text.replace(
      /%%%BLOCK_(\d+)%%%/g,
      (_, id) => protectedBlocks[Number(id)],
    );
  }

  return text;
}

document.addEventListener("DOMContentLoaded", () => {
  const timelineItems = document.querySelectorAll(".timeline-item");
  const modal = document.getElementById("eventModal");
  const modalClose = document.getElementById("eventModalClose");
  const modalDate = document.getElementById("modalDate");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");

  timelineItems.forEach((item) => {
    item.addEventListener("click", () => {
      const eventId = item.getAttribute("data-event-id");
      const data = eventDictionary[eventId];

      if (data) {
        modalDate.textContent = data.date;
        modalTitle.textContent = data.title;
        modalBody.innerHTML = parseLatex(data.content);

        if (window.MathJax && window.MathJax.typesetPromise) {
          window.MathJax.typesetClear([modalBody]);
          window.MathJax.typesetPromise([modalBody]);
        }

        modal.classList.add("active");
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", () =>
      modal.classList.remove("active"),
    );
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      modal.classList.remove("active");
    }
  });
});
