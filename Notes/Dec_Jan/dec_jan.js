// Data store of topics and their raw Overleaf LaTeX text
const notes = [
  {
    id: "1",
    title: "Broadband Wavelength Characteristics",
    content: String.raw`\subsection*{Broadband Wavelength Characteristics}
A monochromatic CW beam is an idealized single freq oscillation extending across all time, whereas an UF pulsed beam is broadband by physical necessity; not as an engineering imperfection, but as a strict consequence of wave superposition.
\newline\linebreak
\textbf{Why are UF broadband? - Fourier Duality}
\begin{itemize}
    \item A single sinusoidal wave($E(t)=E_0e^{-i\omega_0t}$) never starts and ends.
    \item To confine optical energy into a fleeting window of duration $\Delta t$(~10fs), a continuous spectrum of frequencies $\omega$ that interfere constructively inside $\Delta t$ and destructively everywhere outside it must be superposed.
    \item The shorter the temporal burst needed, the wider the range of frequencies required to make that cancellation sharp.
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{wavelength.jpeg}
    \end{figure}
\end{itemize}
\textbf{Spectral Phase($\phi(\omega)$) - Hidden Degree of Freedom}
\begin{itemize}
    \item Sunlight and white LED are also broadband($\Delta\lambda>100nm$), but do not form fs pulses. Difference lies in spectral phase.
    \item Thermal light has random, uncorrelated phases across freq.
    \item Mode-locked UF pulse is coherently broadband, with a deterministic phase relationship across its entire spectrum.
    \item Expanding $\phi(\omega)$ in a Taylor series around carrier freq $\omega_0$ reveals how every optical element reshapes the broadband pulse:
    $$\phi(\omega) = \phi_0 + \phi_1(\omega - \omega_0) + \frac{1}{2}\phi_2(\omega - \omega_0)^2 + \frac{1}{6}\phi_3(\omega - \omega_0)^3 + \dots$$
    \begin{itemize}
        \item $\phi_0$(CEP) - Sets phase offset b/w rapidly oscillating carrier peaks and pulse envelope peak; irrelevant for cw beams.
        \item $\phi_1=\frac{d\phi}{d\omega}\bigg|_{\omega_0}$(Group Delay) - shifts entire pulse envelope rigidly in time without changing its shape.
        \item $\phi_2=\frac{d^2\phi}{d\omega^2}\bigg|_{\omega_0}$(GDD) - delays different freq linearly with $\omega$, introducing linear chirp and stretching $\Delta t$.
        \item $\phi_3=\frac{d^3\phi}{d\omega^3}\bigg|_{\omega_0}$(Third order Dispersion) - produces asymmetric pulse distortions and pre/post pulse ringing.
    \end{itemize}
    \item In monochromatic cw beams, $\omega-\omega_0=0\ \to\ $ every term beyond $\phi_0$ becomes 0.
\end{itemize}
\textbf{Interaction}
\newline
Because broadband pulses carry a continuum of wavelengths simultaneously and energy is packed into fs, it's interaction behavior differs from cw optics across 4 major regimes:
\begin{enumerate}
    \item Propagation in Media: Dispersion, Velocity Splitting
    \begin{itemize}
        \item In a medium with refractive index $n(\omega)$, the propagation constant $k(\omega) = \frac{\omega}{c}n(\omega)$ expands around $\omega_0$ as:
        $$k(\omega) \approx k_0 + k_1(\omega - \omega_0) + \frac{1}{2}k_2(\omega - \omega_0)^2 + \dots$$
        \item CW beam only experiences $k_0 = \frac{\omega_0}{c}n(\omega_0)$, propagating at the phase velocity $v_p = \omega_0/k_0 = c/n(\omega_0)$.
        \item Propagation over distance $L$ merely multiplies the field by a constant phase factor $e^{ik_0 L}$.
        \item A broadband UF pulse travels as an envelope at the group velocity $v_g = k_1^{-1} = \left(\frac{dk}{d\omega}\right)^{-1}$ while its carrier ripples move at $v_p$.
        \item Meanwhile, the Group Velocity Dispersion($k_2 = \text{GVD}$) adds $\text{GDD} = k_2 L$, stretching an initially transform-limited Gaussian pulse of duration $\Delta t_0$ to:
        $$\Delta t(L) = \Delta t_0 \sqrt{1 + \left(\frac{4\ln 2\, k_2 L}{\Delta t_0^2}\right)^2}$$
        \item The severe $1/\Delta t_0^2$ scaling - halving a pulse's duration(doubling its bandwidth) increases its dispersive broadening rate by a factor of four in the exact same glass window or air path.
    \end{itemize}
    \item Interference, Coherence Length and Fringe Washout
    \begin{itemize}
        \item Interference exposes the broadband nature of UF beams immediately.
        \item Coherence length($L_c$): 
        \begin{itemize}
            \item A CW laser has $L_c \sim \frac{\lambda_0^2}{\Delta\lambda}$ ranging from cm to km.
            \item 2 beams interfere wherever they overlap spatially, almost regardless of path length mismatch.
            \item For a transform limited UF pulse, $L_c \approx c\,\Delta t$ — just $\sim 10.5\,\mu\text{m}$ for a 35 fs pulse.
            \item Optical path lengths in an interferometer must match to within a few microns to see any fringes at all.
        \end{itemize}
        \item Polychromatic fringe smearing: 
        \begin{itemize}
            \item When 2 beams cross non-collinearly at full angle $\theta$, each wavelength forms fringes with spacing $\Lambda(\lambda) = \frac{\lambda}{2\sin(\theta/2)}$.
            \item For CW, one $\Lambda$ fills the entire overlap zone; For a broadband pulse, all colors align constructively at zero optical path difference($x = 0$), forming a bright central fringe, but drift out of phase away from the center.
            \item Once the path difference reaches $\Delta L \sim L_c$, the bright fringes of red wavelengths sit on the dark fringes of blue wavelengths and visibility collapses. 
            \item The maximum number of visible fringes scales as:
            $$N_{\text{fringes}} \sim \frac{\lambda_0}{\Delta\lambda} \sim \frac{\omega_0}{\Delta\omega}$$
        \end{itemize}
    \end{itemize}
    \item Focusing, Diffraction and STCs
    \begin{itemize}
        \item A CW field is mathematically separable: $E(\mathbf{r}, t) = U(\mathbf{r})e^{-i\omega_0 t}$. Every point across the beam shares the same freq and temporal behavior. In broadband ultrafast optics, space and time couple so that $E(\mathbf{r}, t) \neq U(\mathbf{r})f(t)$
        \item Pulse Front Delay(PTD) in refractive lenses - 
        \begin{itemize}
            \item In a singlet glass lens, $v_g \lt v_p$(normal dispersion). Rays passing through the thick center traverse more glass than marginal rays at the thin rim.
            \item Consequently, the pulse front(surface of peak intensity) lags behind the phase front near the optical axis, curving differently from the converging wavefront.
            \item At the focus, edge rays arrive before axial rays, stretching a 30 fs pulse to 100s of fs even if material GVD is compensated.
            \item This is why UF focusing relies on achromatic doublets(which equalize group delay radially) or reflective optics like OAP mirrors.
        \end{itemize}
        \item Angular Dispersion - Pulse Front Tilt(PFT) - 
        \begin{itemize}
            \item Passing a broadband pulse through a prism, wedge, or diffraction grating fans out colors by angle $\frac{d\theta}{d\lambda}$.
            \item In the time domain, this tilts the pulse front relative to the phase front by an angle $\gamma$ given by:
            $$\tan\gamma = -\lambda_0 \frac{d\theta}{d\lambda}$$
        \end{itemize}
        \item Chromatic Diffraction - 
        \begin{itemize}
            \item Even in vacuum, diffraction angles and focal spot sizes scale with wavelength($w_0(\lambda) \propto \lambda f / D$).
            \item Red spectral components diffract more broadly than blue components, making the local spectrum vary radially across a focus or behind an aperture.
        \end{itemize}
    \end{itemize}
    \item Light-Matter Interaction: Resonant, Non-linear and Strong-field Regimes
    \begin{itemize}
        \item Spectral Selectivity vs Wavepackets - 
        \begin{itemize}
            \item A narrowband CW beam($\Delta\nu_{\text{laser}} \ll \Gamma_{\text{transition}}$) selectively drives a single sharp atomic or molecular transition in steady state.
            \item A broadband UF pulse can span multiple rotational, vibrational, or electronic levels simultaneously, exciting a coherent superposition(quantum wavepacket).
        \end{itemize}
        \item Phase-matching bandwidth in non-linear crystals - 
        \begin{itemize}
            \item In $\chi^{(2)}$ conversion(eg: SHG in BBO), different wavelengths travel at different group velocities. 
            \item Group velocity mismatch(GVM) between the fundamental ($\omega$) and harmonic ($2\omega$) limits the phase-matching bandwidth inversely with crystal thickness ($\Delta\lambda_{\text{acc}} \propto 1/L$).
            \item A thick crystal that works effortlessly for CW will spectrally filter and temporally lengthen a broadband UF pulse.
        \end{itemize}
        \item Average power vs Peak intensity - 
        \begin{itemize}
            \item A 1W CW laser and a 1W UF laser(eg: 1mJ per pulse at 1kHz, 35fs) deliver identical average power.
            \item Yet the UF beam reaches $\sim 30\text{ GW}$ peak power; when focused to a $10\,\mu\text{m}$ spot, exceeds $10^{16}\text{ W/cm}^2$. 
            \item CW interactions at 1W are dominated by steady-state linear absorption and slow thermal heating.
            \item UF interactions at the same average power bypass thermal equilibrium, driving non-perturbative strong-field physics(tunnel ionization, ponderomotive forces, and sub-cycle electron acceleration).
        \end{itemize}
    \end{itemize}
\end{enumerate}
\hrule`,
  },
  {
    id: "2",
    title: "",
    content: String.raw``,
  },
];

let activeNoteId = notes[0]?.id || null;

document.addEventListener("DOMContentLoaded", () => {
  // Check if an ID was passed in the URL (e.g. ?id=5)
  const urlParams = new URLSearchParams(window.location.search);
  const targetId = urlParams.get("id");

  // Keep topics sorted alphabetically
  notes.sort((a, b) =>
    a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
  );

  // Pick targetId if present, else fallback to first alphabetical topic
  activeNoteId = targetId || notes[0]?.id || null;

  renderTopicList();
  renderCurrentNote();
});

// Render the list of topics in sidebar
function renderTopicList() {
  const list = document.getElementById("topic-list");
  list.innerHTML = "";
  notes.forEach((note) => {
    const li = document.createElement("li");
    li.className = `topic-item ${note.id === activeNoteId ? "active" : ""}`;
    li.textContent = note.title || "Untitled Document";
    li.onclick = () => {
      activeNoteId = note.id;
      renderTopicList();
      renderCurrentNote();
    };
    list.appendChild(li);
  });
}

// Convert active note's Overleaf LaTeX content into typeset HTML
function renderCurrentNote() {
  const current = notes.find((n) => n.id === activeNoteId);
  const target = document.getElementById("rendered-output");
  if (!current || !target) return;

  let text = current.content;

  // 1. Isolate and protect math and tables
  const protectedBlocks = [];
  const protect = (m) => {
    protectedBlocks.push(m);
    return `%%%BLOCK_${protectedBlocks.length - 1}%%%`;
  };

  text = text.replace(/\$\$([\s\S]*?)\$\$/g, protect);
  text = text.replace(/\$([^$]*?)\$/g, protect);
  text = text.replace(/\\begin\{vmatrix\}[\s\S]*?\\end\{vmatrix\}/g, protect);

  // 2. Parse LaTeX tabular, tabularx, and table environments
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

  // 3. Strip preambles
  text = text.replace(/\\documentclass\{.*?\}/g, "");
  text = text.replace(/\\usepackage(\[.*?\])?\{.*?\}/g, "");
  text = text.replace(/\\begin\{document\}/g, "");
  text = text.replace(/\\end\{document\}/g, "");

  // 4. Title blocks
  let docTitle = "",
    docAuthor = "",
    docDate = "";
  text = text.replace(/\\title\{([^}]+)\}/, (_, t) => {
    docTitle = t;
    return "";
  });
  text = text.replace(/\\author\{([^}]+)\}/, (_, a) => {
    docAuthor = a;
    return "";
  });
  text = text.replace(/\\date\{([^}]*)\}/, (_, d) => {
    docDate = d;
    return "";
  });
  text = text.replace(/\\maketitle/, () => {
    if (!docTitle) return "";
    return `<div class="maketitle"><h1>${docTitle}</h1><h3>${docAuthor}</h3></div>`;
  });

  // 5. Headings and structural tags
  text = text.replace(/\\section\*?\{(\\centering )?([^}]+)\}/g, "<h1>$2</h1>");
  text = text.replace(/\\subsection\*?\{([^}]+)\}/g, "<h2>$1</h2>");
  text = text.replace(/\\subsubsection\*?\{([^}]+)\}/g, "<h3>$1</h3>");
  text = text.replace(/\\textbf\{([^}]+)\}/g, "<strong>$1</strong>");
  text = text.replace(/\\hrule/g, "<hr>");

  // 6. Spacing and newlines
  text = text.replace(/\\newline\s*\\linebreak/g, "<br>");
  text = text.replace(/\\newline/g, "<br>");
  text = text.replace(/\\linebreak/g, "<br>");

  // 7. Lists
  text = text.replace(/\\begin\{itemize\}/g, "<ul>");
  text = text.replace(/\\end\{itemize\}/g, "</ul>");
  text = text.replace(/\\begin\{enumerate\}/g, "<ol>");
  text = text.replace(/\\end\{enumerate\}/g, "</ol>");
  text = text.replace(/\\begin\{description\}/g, "<dl>");
  text = text.replace(/\\end\{description\}/g, "</dl>");
  text = text.replace(/\\item\s*/g, "<li>");

  // 8. Figures and subfigures
  text = text.replace(
    /\\begin\{figure\}(\[.*?\])?([\s\S]*?)\\end\{figure\}/g,
    '<div class="figure">$2</div>',
  );
  text = text.replace(
    /\\begin\{subfigure\}\{.*?\}([\s\S]*?)\\end\{subfigure\}/g,
    '<div class="subfigure">$1</div>',
  );

  // RENDER REAL <img> TAG:
  text = text.replace(
    /\\includegraphics(\[.*?\])?\{([^}]+)\}/g,
    '<img src="$2" class="latex-img" alt="$2" />',
  );

  text = text.replace(/\\centering|\\hfill/g, "");

  // 9. Restore all protected blocks recursively (handles math nested inside tables)
  while (text.includes("%%%BLOCK_")) {
    text = text.replace(
      /%%%BLOCK_(\d+)%%%/g,
      (_, id) => protectedBlocks[Number(id)],
    );
  }

  target.innerHTML = text;

  // 10. Re-trigger MathJax to render equations inside cells
  if (window.MathJax && window.MathJax.typesetPromise) {
    MathJax.typesetClear([target]);
    MathJax.typesetPromise([target]).catch((err) =>
      console.warn("MathJax err:", err),
    );
  }
}
