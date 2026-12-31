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
    title: "Diffraction and Interference Physics",
    content: String.raw`\section*{Diffraction and Interference Physics}
\begin{enumerate}
    \item Single Aperture Diffraction
    \item Evolution from Fresnel to Fraunhofer Diffraction
    \item Effect of hole separation on fringe spacing
    \item Effect of hole diameter on diffraction envelope
    \item Wavelength Sweep
    \item Effect of focal length
    \item Rotation of interference fringes
    \item Effect of relative phase
    \item Unequal beam intensities and fringe visibility
    \item 2-beam to 6-beam interference
    \item Asymmetric masks and reconstruction ambiguity
    \item Lens clipping
    \item CW vs broadband UF pulses
    \item Relative temporal delay b/w beamlets
    \item Chirp and GDD
    \item Camera resolution, magnification and aliasing
    \item Camera noise, exposure and saturation
\end{enumerate}
\hrule

\subsection*{1. Single Aperture Diffraction}
\begin{itemize}
    \item At focus - Airy disc pattern
    $$r_{Airy}=1.22\frac{\lambda f}{D}$$
    \item Line cut - locates 1st intensity maxima.
    \item Even without multiple beamlets, diffraction creates intensity minima and maxima.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.5\linewidth]{1.png}
\end{figure}
\hrule

\subsection*{2. Evolution from Fresnel to Fraunhofer Diffraction}
\begin{itemize}
    \item Beamlets converge, overlap and diverge.
    \item Free space propagation develops Fresnel diffraction; near the back focal plane, ideal lens produces a scaled Fourier transform of the incident field.
    \item Interference does not suddenly switch on at the focal plane - it develops continuously wherever coherent fields overlap.
\end{itemize}
\hrule

\subsection*{3. Effect of hole separation on fringe spacing}
\begin{itemize}
    \item Fringe spacing: $\Lambda = \frac{\lambda f}{d}$
    \item Larger separation produces larger crossing angle: $tan\theta = \frac{d}{2f}$
    \item Larger angle produces narrow fringes.
    \item FFT peaks move farther from origin.
    \item Hole diffraction envelope doesn't change.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.32\linewidth]{3_8mm.png}
    \hfill
    \includegraphics[width=0.32\linewidth]{3_12mm.png}
    \hfill
    \includegraphics[width=0.32\linewidth]{3_17mm.png}
\end{figure}
    f=250mm, $\lambda$=532nm, D=7mm, d=8mm/12mm/17mm
\hrule

\subsection*{4. Effect of hole diameter on diffraction envelope}
\begin{itemize}
    \item The diffraction envelope becomes narrower as the hole diameter increases.
    \item But, the fringe spacing remains approximately same in all cases.
    \item Hole dia controls diffraction envelope; hole separation controls fringe period.
    \item Larger holes produce fewer visible fringes within central diffraction region.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.4\linewidth]{4_10mm.png}\hfill
    \includegraphics[width=0.4\linewidth]{4_5mm.png}
\end{figure}
f=250mm, $\lambda$=532nm, d=12mm, D=10mm/5mm
\hrule

\subsection*{5. Wavelength Sweep}
\begin{itemize}
    \item CW beam, multiple wavelengths. Observe focus intensity, line cut and FFT.
    \item Longer wavelengths produce wider fringes and larger diffraction envelope.
    \item FFT peaks move closer to origin.
    \item Ratio is independent of wavelength:
    $$\frac{r_{Airy}}{\Lambda}=1.22\frac{d}{D}$$
    \item Changing the wavelength scales the entire ideal focal plane pattern while approx number of fringes remains same.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.24\linewidth]{5_480nm.png}\hfill
    \includegraphics[width=0.24\linewidth]{5_532nm.png}\hfill
    \includegraphics[width=0.24\linewidth]{5_635nm.png}\hfill
    \includegraphics[width=0.24\linewidth]{5_1064nm.png}
\end{figure}
f=250mm, D=7mm, d=12mm, $\lambda$=480nm/532nm/632nm/1064nm
\hrule

\subsection*{6. Effect of focal length}
\begin{itemize}
    \item Shorter focal lengths produce larger crossing angles - $tan\theta = \frac{d}{2f}$
    \item Stronger focusing creates smaller diffraction spots and tighter fringes.
    \item Increasing focal length and increasing wavelength have similar scaling effects on the ideal focal plane intensity pattern.
    \item The longitudinal beam propagation geometry is different.
\end{itemize}
\hrule

\subsection*{7. Rotation of interference fringes}
\begin{itemize}
    \item Interference pattern and FFT rotate with the aperture arrangement, but the fringe spacing remains same.
    \item Fringes are perpendicular to aperture separation vector.
    \item FFT encodes both separation magnitude and direction. 
\end{itemize}
\hrule

\subsection*{8. Effect of relative phase}
\begin{itemize}
    \item Relative phase = 0, 2$\pi$ $\to$ central intensity = maximum.
    \item Relative phase = $\pi$/2 $\to$ central intensity = intermediate.
    \item Relative phase = $\pi$ $\to$ central intensity = minimum.
    \item A constant relative phase changes the position of fringes but not their spatial frequency. 
    \item Dominant FFT peak positions therefore remain approximately unchanged.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.24\linewidth]{8_0.png}\hfill
    \includegraphics[width=0.24\linewidth]{8_90.png}\hfill
    \includegraphics[width=0.24\linewidth]{8_162.8.png}\hfill
    \includegraphics[width=0.24\linewidth]{8_180.png}
\end{figure}
f=250mm, D=7mm, d=12mm, $\lambda$=532nm, rel pahse = 0/90/162.8/180 degrees
\hrule

\subsection*{9. Unequal beam intensities and fringe visibility}
\begin{itemize}
    \item Fringe visibility: $V=\frac{I_{max}-I_{min}}{I_{max}+I_{min}}=\frac{2\sqrt{I_1I_2}}{I_1+I_2}$
    \item Observing camera line cut, focal intensity and FFT peak strength - minima becomes progressively less dark and interference related FFT peaks weaken.
    \item Measure adjacent maxima and minima near the center to minimize envelope effects.
    \item Maximum fringe visibility requires equal intensities as well as coherence between the interfering beams.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{9.png}
\end{figure}
\hrule

\subsection*{10. 2-beam to 6-beam interference}
\begin{itemize}
    \item Multiple beamlets generate complex 2D interference patterns.
    \item Number of aperture pairs: $N_{pairs}=\frac{N(N-1)}{2}$
    \item Holes : Aperture pairs : Maximum $\pm$ FFT peaks $\to$ 2 : 1 : 2; 3 : 3 : 6; 4 : 6 : 12; 6 : 15 : 30; 8 : 28 : 56; ....
    \item Complex interference lattices appear instead of simple straight fringes.
    \item Symmetric masks produce overlapping spatial freq contributions because different aperture pairs can have identical separation vectors.
    \item So, counting FFT peaks alone is insufficient to determine the number of apertures.
\end{itemize}
\hrule

\subsection*{11. Asymmetric masks and reconstruction ambiguity}
\begin{itemize}
    \item If measurement is intensity-only; In asymmetrical masks, phase distributions vary randomly.
    \item Both masks produce essentially identical ideal focal plane intensity and FFT magnitude distributions, although the electric field phase distributions differ.
    \item The Fourier intensity measurement loses phase information. 
    \item $\therefore$ a perfect intensity reconstruction does not necessarily prove that the retrieved mask geometry is unique.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.32\linewidth]{11_1.png}\hfill
    \includegraphics[width=0.32\linewidth]{11_2.png}\hfill
    \includegraphics[width=0.32\linewidth]{11_pattern.png}
\end{figure}
\hrule

\subsection*{12. Lens clipping}
\begin{itemize}
    \item If focusing lens cannot accommodate entire beamlet distribution, we get reduced transmission, distorted diffraction envelopes, additional diffraction structures and shifted/broadened FFT peaks.
\end{itemize}
\hrule

\subsection*{13. CW vs broadband UF pulses}
\begin{itemize}
    \item CW spectrum gives spike exactly and only at wavelength.
    \item UF spectrum broadens as pulse duration decreases.
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{effect_of_pulse_duration.png}
    \end{figure}
    \item By changing wavelength we get different fringe spacings. Integrated intensity plot gives spectral averaging of fringes.
    \item For transform limited Gaussian pulses: $\Delta\nu\Delta t\approx0.441\ \to\ $ shorter pulses require broader spectra.
    \item FFT spatial freq contributions broaden.
    \item Every spectral component generates its own interference period. Their combined camera intensity can exhibit reduced fringe visibility, especially farther from the central maximum.
\end{itemize}
\hrule

\subsection*{14. Relative temporal delay b/w beamlets}
\begin{itemize}
    \item As the temporal delay increases, pulse overlap decreases, reducing time integrated interference visibility. 
    \item Away from the optical axis, local geometrical delay can change the overlap.
    \item $\therefore$ even when 2 UF beams overlap perfectly in space, they must also overlap in time to generate strong interference.
\end{itemize} 
\hrule

\subsection*{15. Chirp and GDD}
\begin{itemize}
    \item Pulse stretching changes the time integrated interference pattern.
    \item Temporal pulse duration increases with GDD; Spectral intensity distribution remains same.
    \item Time integrated interference remains unchanged when the same GDD is applied to both beams.
    \item Common quadratic spectral phase stretches a pulse without changing its spectral intensity.
    \item 2 pulses can produce the same camera image but have completely different temporal intensity distributions and peak powers.
    \item This distinction is extremely important for nonlinear interactions and HHG, which depend strongly on instantaneous intensity.
\end{itemize}
\hrule

\subsection*{16. Camera resolution, magnification and aliasing}
\begin{itemize}
    \item Camera calibration and magnification are essential for accurate FFT analysis.
    \item Camera image, line cut, 1D FFT, 2D FFT and Diagnostics $\to$ Nyquist frequency. The sampling limit is
    $$f_{\mathrm{Nyquist}}=\frac{1}{2p_{\mathrm{effective}}}$$
    \item At 0.5X magnification, the fringe freq exceeds the Nyquist limit; camera can report a false, lower spatial freq due to aliasing.
    \item Mathematically correct reconstruction algorithm can return incorrect results if the original image is undersampled. 
    \item Increasing magnification improves sampling, but reduces the object plane field of view for a fixed sensor ROI.
\end{itemize}
\hrule

\subsection*{17. Camera noise, exposure and saturation}
\begin{itemize}
    \item Low exposure - poor SNR; high read noise - elevated FFT; saturation - flattened intensity maxima; severe saturation - artificial higher harmonics in FFT.
    \item Not every peak in an experimental FFT corresponds to a physical aperture pair. Some arise from noise, clipping or detector saturation.
    \item Solution for algorithm - Repeat runs with Hann window enabled and disabled to examine trade off b/w spectral leakage and freq resolution.
\end{itemize}
\hrule`,
  },
  {
    id: "3",
    title: "Algorithm flow : c-10-broadband-withCAD.py",
    content: String.raw`\section*{Algorithm flow : c-10-broadband-withCAD.py}
\subsection*{Overall Flow}
\begin{enumerate}
    \item Input: exp image + laser and optical parameters
    \item Image processing: cropping, background removal
    \item 2D FFT analysis: extracting spatial freq and orientation
    \item Initial mask reconstruction: generate possible geometries
    \item Iterative optimization
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{iterative_flow.png}
    \end{figure}
    \item Final reconstructed mask
    \item CAD validation
    \item Final plots and error analysis
\end{enumerate}
\hrule

\subsection*{Libraries}
\begin{itemize}
    \item NumPy	- Mathematical calculations, arrays and FFT
    \item SciPy	- Optimization, filtering and Bessel functions
    \item Matplotlib - Generating plots
    \item OpenCV - Sampling image intensity
    \item Tifffile - Reading experimental TIFF images
    \item Itertools - Generating possible combinations of holes
    \item Argparse - Accepting inputs from the terminal
    \item JSON - Saving numerical results
    \item CSV - Reading measured wavelength spectra and camera response
    \item Pathlib -	Managing files and folders
\end{itemize}
\hrule

\subsection*{Defining experimental parameters}
\begin{itemize}
    \item Define laser wavelength type, focal length, pulse duration, pixel pitch, etc.,
    \item Can also set relative phase, beam delays, GDD, etc.,
\end{itemize}
\hrule

\subsection*{Defining actual mask}
\begin{itemize}
    \item Set CAD values for validation.
    \item Only number of holes is used before reconstruction. Distances and diameters are used only for comparison and validation.
\end{itemize}
\hrule

\subsection*{Understanding laser spectrum}
\begin{itemize}
    \item Determines which wavelengths to consider for simulation.
    \item For monochromatic CW - considers only 1 $\lambda$ with 100\% weight.
    \item For broadband UF - program constructs wavelength distribution using either:
    \begin{itemize}
        \item Measured spectrum supplied through a CSV file.
        \item Specified spectral bandwidth.
        \item Estimated spectrum based on pulse duration, assuming a transform-limited Gaussian pulse.
    \end{itemize}
    \item Here, program uses 3rd method.
    \item For 800nm, 30fs pulse - estimated spectral FWHM is approximately 31.4nm, under the transform-limited Gaussian assumption.
    \item Program also accounts for known relative temporal delays and GDD b/w beamlets; these can introduce $\lambda$-dependent phase differences.
    \item Result is a set of wavelengths and their respective weights, which will later be used in the forward simulation.
\end{itemize}
\hrule

\subsection*{Reading and cropping image}
\begin{itemize}
    \item Tiff image is converted to numerical matrix - every pixel becomes number representing the intensity recorded by the camera.
\end{itemize}
\hrule

\subsection*{Image processing}
\begin{itemize}
    \item Exp image contains 2 main features - 
    \begin{itemize}
        \item Rapid intensity variations - interference fringes
        \item Slow intensity variations - diffraction envelope and background
    \end{itemize}
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{intensity_features.png}
    \end{figure}
    \item Program separates both by Gaussian fitting. Program performs \textbf{high pass filtering}: $I_{HP}=I_{original}-I_{smoothed}$
    \item Also estimates center of illumination using weighted centroid calculation.
    \item Necessary because slow variations in intensity can dominate FFT and make interference related freq harder to identify.
    \item Output is enhanced fringe image, estimated illumination envelope and its center.
\end{itemize}
\hrule

\subsection*{2D FFT}
\begin{itemize}
    \item Actual inverse reconstruction - gets freq pairs.
    \item Also performs: 
    \begin{itemize}
        \item Hann window - Reduces artificial frequencies caused by image edges
        \item Zero padding(4X) - Provides a more finely sampled FFT
        \item FFT shift - Moves 0 spatial freq to the center
        \item DC suppression - Removes dominant low freq information from peak searching
        \item Peak detection - Identifies prominent spatial freq
        \item Peak suppression - Avoids repeatedly detecting the same peak
    \end{itemize}
    \item Output is spatial freq vectors, orientations and magnitudes.
\end{itemize}
\hrule

\subsection*{Converting FFT info to physical dimensions}
\begin{itemize}
    \item Uses $\Lambda=\frac{\lambda f}{d}$. Considers pixel size from calibration.
    \item For broadband - FFT conversion initially uses the central wavelength.
    \item The $\lambda$-dependent effects are accounted for later during broadband refinement.
    \item Get estimated physical separation vectors b/w different hole pairs.
\end{itemize}
\hrule

\subsection*{Generating possible geometries}
\begin{itemize}
    \item $N_{pairs}=\frac{N(N-1)}{2}$
    \item FFT does not directly tell which freq belongs to which hole pair.
    \item It provides vectors, but program must arrange these vectors into a physically consistent geometry.
    \item Program places one hole at the origin, tries different combinations and signs of separation vectors, and checks whether the remaining hole-pair distances are consistent with the FFT information.
    \item With current settings, it:
    \begin{itemize}
        \item Generates possible geometries.
        \item Shortlists up to 100 geometrically ranked candidates.
        \item Compares their approximate interference signals with the image.
        \item Selects up to 5 distinct candidates for further optimization. 
    \end{itemize}
    \item Initial geometries are called seeds. Original CAD dimensions are not used.
\end{itemize}
\hrule

\subsection*{Initial harmonic and coherent fitting}
\begin{itemize}
    \item Initial FFT derived mask is not accurate. Code follows 2 stage optimization.
    \item \textbf{Harmonic Fitting}:
    \begin{itemize}
        \item Models individual fringe contributions using sine and cosine functions.
        \item Estimates spatial freq and initial phases.
        \item Relatively simple mathematical model
    \end{itemize}
    \item \textbf{Coherent Fitting}:
    \begin{itemize}
        \item Models the combined electric fields of all beamlets.
        \item Refines relative positions, amplitudes and phases.
        \item More physically constrained optical model.
        \item Follows basic interference principle: $I=|E_1+E_2+...+E_N|^2$
        \item Repeatedly changes the parameters until the calculated high pass intensity pattern matches the exp pattern.
    \end{itemize}
\end{itemize}
\hrule

\subsection*{Estimating hole diameters}
\begin{itemize}
    \item Program estimates radius at which the smoothed intensity drops to half its central value and uses this to obtain an initial aperture diameter.
    \item Only starting estimate. Diameter is optimized further.
\end{itemize}
\hrule

\subsection*{Physical forward modeling}
\begin{itemize}
    \item Program now has an estimated mask containing approx hole locations, diameters, phases and amplitudes. Instead of working backward from the interference pattern, it temporarily works forward.
    \item For every hole, it calculates circular aperture diffraction field using Airy field expression:
    $$A_j=\frac{2J_1(u_j)}{u_j}$$
    \item Electric field of each beamlet incorporates its amplitude, diffraction envelope and phase:
    $$E_j=a_j A_j e^{i\phi_j(r)}$$
    \item All the beamlet fields are then added:
    $$I_{predicted}=B+G\left|\sum_{j=1}^{N}E_j\right|^2$$
    \item Output is theoretical interference image generated from estimated mask geometry.
    \item Program compares this with original exp image data.
\end{itemize}
\hrule

\subsection*{Iterative optimization}
\begin{itemize}
    \item Performs NLS - fits a model that is non-linear in its parameters to data by minimizing the sum of squared residuals b/w observed and predicted values.
    \item Program changes the estimated parameters, generates a new interference pattern, and checks whether the error decreases.
    \item Quantity that is minimized is mean squared error:
    $$MSE=\frac{1}{N}\sum_{i=1}^N\left(I_{exp,i}-I_{pred,i}\right)^2$$
    \item Optimization adjusts multiple parameters simultaneously - hole coordinates, diameters, relative amplitudes, relative phases, background, intensity gain and diffraction center.
    \item For 3 and 4-hole masks, the code initially fits a common diameter for all apertures. It then allows individual diameters to vary if FIT\_DIAMETERS = "individual".
\end{itemize}
\hrule

\subsection*{Broadband refinement}
\begin{itemize}
    \item Interference patterns produced by different wavelengths have slightly different fringe spacings and diffraction envelopes.
    \item Program performs 2 operations:
    \begin{itemize}
        \item \textbf{Coherent summation} - For each individual $\lambda$, electric fields from all beamlets are added coherently
        $$I(\lambda)=\left|\sum_j E_j(\lambda)\right|^2$$
        \item \textbf{Spectral intensity integration} - Intensities corresponding to different $\lambda$ are  added according to spectral weights
        $$I_{camera}=\sum_k w_k I(\lambda_k)$$
    \end{itemize}
    \item This models the time integrated intensity recorded by the camera, rather than the instantaneous fs-scale electric field.
    \item Mask geometry is then optimized again using this broadband model.
    \item For 4-hole configuration, the program effectively follows: central $\lambda$ reconstruction $\to$ broadband simulation $\to$ broadband optimization $\to$ final reconstruction.
    \item For 2 holes, broadband integration is incorporated from the initial fitting stages.
\end{itemize}
\hrule

\subsection*{2-hole mask solver}
\begin{itemize}
    \item Program contains a separate reconstruction method for 2-hole masks, especially when their dia are unequal.
    \item When the dia are unequal, each hole produces a different diffraction envelope. Assuming one common envelope can therefore introduce errors.
    \item This dedicated section uses the 2-beam interference expression:
    $$I=I_1+I_2+2\sqrt{I_1I_2}\cos(\Delta\phi)$$
    \item Actual implementation uses signed Airy field amplitudes to account for their diffraction behavior.
    \item It independently fits both hole dia, their separation vector, relative phase and amplitude.
    \item It also uses an analytical Jacobian, which tells the optimizer how changes in individual parameters affect the predicted intensity; helps the optimizer make more informed adjustments.
\end{itemize}
\hrule

\subsection*{Optional FFT refinement}
\begin{itemize}
    \item Until this stage, the final optimization mainly compares exp and predicted intensity values in the image plane. This optional section compares image and FFT plane.
    \item It calculates the FFT of the simulated interference image and compares the full selected 2D spectrum with the exp FFT.
    \item This is different from simply matching a few FFT peaks - Refinement is accepted only if spectral agreement improves without significantly degrading the intensity fit.
    \item In code FFT\_REFINEMENT=False. Hence, optional.
\end{itemize}
\hrule

\subsection*{CAD validation}
\begin{itemize}
    \item Calculates every reconstructed hole-pair separation.
    \item Tests possible assignments between reconstructed holes and CAD hole labels. Finds the assignment giving the lowest distance error.
    \item Generates the reference CAD geometry. Rotates/reflects the reference geometry to visually align it with the reconstructed mask.
    \item Calculates the dimensional errors. 
    \item Does not resize the reconstructed mask to match CAD.
    \item Errors:
    \begin{itemize}
        \item RMSE - Overall magnitude of distance errors
        \item Maximum error - Largest error among the hole pairs
        \item Percentage error - Relative error in each distance
        \item Diagnostic scale factor - Possible systematic calibration or modeling discrepancy
        \item Diameter comparison - Difference between fitted and CAD hole diameters
    \end{itemize}
\end{itemize}
\hrule

\subsection*{Generating final plots}
\begin{itemize}
    \item Original TIFF and ROI - Whether the correct image region was selected
    \item Cropped image and line cut - Direction along which intensity is sampled
    \item 1D intensity profile - Agreement between predicted and measured fringes
    \item 2D FFT - Detected and reconstructed spatial frequencies
    \item 2D separation vectors - Physical separation and orientation of hole pairs
    \item Predicted interference image - Pattern produced by the reconstructed mask
    \item Residual image - Where the theoretical model fails to reproduce the experiment
    \item Reconstructed mask - Estimated positions and diameters
    \item CAD mask - Actual reference geometry
    \item Validation table - Numerical reconstruction errors
    \item 1D frequency slice - Agreement along a selected direction in frequency space
    \item 2D spectral comparison - Overall agreement of spatial frequency distributions
    \item Source spectrum - Wavelengths and weights used for modeling
    \item Broadband vs monochromatic - Effect of spectral bandwidth on the same reconstructed geometry
\end{itemize}
\hrule

\subsection*{Conclusions}
\begin{itemize}
    \item Main fn:
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{main_fn.png}
    \end{figure}
    \item Known inputs: exp image, number of holes, $\lambda$, pulse duration, f, pixel calibration, known delays and GDD, circular aperture model.
    \item Program estimates: relative hole positions, hole separations, hole orientations, eff dia, relative amp, relative carrier phases, diffraction center, intensity gain and background.
    \item Limitations:
    \begin{itemize}
        \item Not unique - different mask configurations can sometimes produce identical or very similar intensity patterns.
        \item Number of holes must be known - cannot automatically distinguish between 2/3/4-hole masks.
        \item Overlapping FFT peaks - square mask has 6 hole pairs but only 4 distinct separation vectors up to sign, making peak identification and reconstruction more challenging.
        \item Diameters are eff. optical estimates - no- uniform beam illumination can affect the diffraction envelope and therefore the estimated aperture dia.
        \item Broadband spectrum is assumed - current settings assume a transform-limited Gaussian pulse.
        \item Only circular apertures are supported - does not reconstruct arbitrary aperture shapes.
        \item Focal plane accuracy is important - defocus/optical aberrations/incorrect magnification calibration can introduce systematic errors.
    \end{itemize}
\end{itemize}

`,
  },
  {
    id: "4",
    title: "Physical Interaction of Light - Apertures, Surfaces, Plasma, ...",
    content: String.raw`\subsection*{Physical Interaction of Light - Apertures, Surfaces, Plasma, ...}
All interactions arise from same foundation - Maxwell's equations coupled to how charges respond to incident electric field and re-radiate secondary waves.
\newline
What changes b/w apertures/surface/plasma is where charges sit and how freely they can move - 
\begin{itemize}
    \item Apertures - hard spatial truncation.
    \item Surfaces - bound/conductive electrons locked to a sharp interface.
    \item Plasma - unbound collective electrons responding dynamically to field itself.
\end{itemize}
\textbf{Light with Apertures - Spatial Truncation \& Diffraction}
\begin{itemize}
    \item An unobstructed plane wave propagates in a straight line only because the secondary spherical wavelets emitted from every point on the wavefront interfere constructively in the forward direction and cancel laterally.
    \item Inserting an opaque aperture removes the outer wavelets, destroying that lateral cancellation so the remaining field spills sideways into the geometric shadow.
    \item In wavevector(k-space) terms, an aperture multiplies the incident field by a sharp spatial window $t(x,y)$.
    \item By the spatial Fourier uncertainty relation($\Delta x \cdot \Delta k_x \gtrsim \frac{1}{2}$), pinching a beam to a finite width $a$ forces it to acquire a spread of transverse wavevectors $\Delta k_\perp \sim 1/a$, causing angular divergence $\theta \sim \lambda / a$.
    \item A third equivalent picture(Young–Rubinowicz boundary diffraction) treats the diffracted field as the interference between the unobstructed geometric beam and a boundary wave scattered directly from the sharp rim of the aperture.
\end{itemize}
\textbf{Light with Surfaces - Boundary Conditions, Reflection \& Skin Depth}
\begin{itemize}
    \item When light strikes a flat material interface, the incident electric field drives bound electrons(in a dielectric) or conduction electrons(in a metal) near the surface. 
    \item Those oscillating charges re-radiate secondary waves both backward and forward. 
    \item Inside the medium, the re-radiated wave completely cancels the original vacuum wave traveling at $c$ and replaces it with a new wave traveling at $c/n$(Ewald–Oseen extinction theorem); backward, the superposition forms the reflected wave.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{aperture-surface.jpeg}
\end{figure}
\textbf{Light with Plasma - Collective Free Electron Response}
\begin{itemize}
    \item Once a laser field grows strong enough to strip electrons off atoms($I \gtrsim 10^{12}\text{–}10^{14}\text{ W/cm}^2$ via multiphoton or tunnel ionization), the medium becomes a plasma - a quasineutral soup of light, mobile free electrons $m_e$) and heavy, nearly immobile ions($M_i \gg m_e$).
    \item Plasma can be described as a dielectric whose atomic binding frequency has dropped to zero($\omega_0 = 0$). 
    \item Free electrons have no spring tying them to a specific nucleus; restoring force is collective electrostatic attraction to the positive ion background whenever electrons are displaced.
    \item That collective spring has a single natural frequency, the electron plasma frequency $\omega_p$:
    $$\omega_p = \sqrt{\frac{n_e e^2}{\varepsilon_0 m_e}}$$
    \item If the laser oscillates faster than the electrons can collectively rearrange($\omega > \omega_p$) - wave propagates right through.
    \item If the laser oscillates slower than $\omega_p$($\omega < \omega_p$) - electrons respond fast enough to screen out the incoming electric field completely, reflecting the light like a metallic mirror.
    \item Plasma interaction id classified under 3 regimes - underdense plasma; critical surface and oblique turning point; overdense plasma.
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{plasma.jpeg}
\end{figure}
\hrule
`,
  },
  {
    id: "5",
    title: "Wavefront",
    content: String.raw`\subsection*{Wavefront}
Geometric surface connecting all points in space that oscillate together - having the exact same optical phase at a given instant in time.
\newline
Intensity $\to$ where energy of light field is; wavefront $\to$ where energy is going next and how cleanly will it interfere/focus.
\newline\linebreak
\textbf{How Wavefront Steers Light?}
\begin{itemize}
    \item In ordinary uniform materials like air/vacuum/glass, light always marches strictly perpendicular to its wavefront.
    \item Can be pictured by a marching band walking shoulder-to-shoulder across a field:
    \begin{itemize}
        \item If every marcher moves at the exact same speed, the line stays straight and marches straight ahead - flat, collimated plane wave.
        \item If the marchers in the middle suddenly slow down while the marchers on the outside keep sprinting on dry grass, the straight line bends inward into a concave bowl. Because every marcher keeps stepping straight ahead relative to their own shoulders, the entire band automatically converges toward a single point
    \end{itemize}
    \item Marching band picture explains almost every focusing/defocusing mechanism in optics.
    \item Convex lens - Focus:
    \begin{itemize}
        \item Glass slows light down. Because a convex lens is thickest in the middle and thin at the rim, the center of an incoming flat wavefront spends more time slogging through glass while the outer edges zip ahead through air.
        \item By the time the light exits the back of the lens, the flat sheet has been bent into a concave bowl curving inward—so the wave naturally collapses to a focal spot.
    \end{itemize}
    \item Plasma - Defocuses a laser:
    \begin{itemize}
        \item When a bright laser beam ionizes gas along its core, the electron plasma is densest right along the center axis and thinner toward the edges. 
        \item Inside an underdense plasma, the wave crests actually travel faster where the plasma is denser. Now the center of the wavefront sprints ahead of the edges, bulging outward into a convex dome that sprays the beam apart.
    \end{itemize}
    \item Curved mirror - Focus:
    \begin{itemize}
        \item A concave mirror doesn't slow light down at all — just makes the center of the beam travel a slightly longer physical distance to reach the recessed middle of the mirror before bouncing back. 
        \item Same result(center lags behind edges, forming an inward-curving bowl), with zero glass dispersion.
    \end{itemize}
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{wavefront.jpeg}
\end{figure}
\textbf{At Focus - Wavefront becomes flat}
\begin{itemize}
    \item In simple ray diagrams, converging light shrinks to a point. In reality, diffraction forbids squeezing a wave to 0 width.
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{focus.jpeg}
    \end{figure}
    \item Approaching focus - wavefront is a concave bowl; collapsing inwards.
    \item Leaving focus - past the tight spot, beam expands outward; wavefront bulges forward as convex.
    \item At focal waist - To smoothly flip from concave to convex without tearing the EM field apart, wavefront has to unwind and pass through being completely flat.
    \item Practical lab consequence: flat target(thin liquid sheet/foil) right at the focal waist, every point across the focal spot hits the target in unison at the exact same optical phase. Move the target slightly ahead of or behind the waist, and the curved wavefront makes the center and outer edges of the spot arrive out of sync.
\end{itemize}
\textbf{Wavefront Aberrations}
\begin{itemize}
    \item Ideal focusing - every patch of light from the center and the rim travels the exact same optical time to reach the focal point, piling up in perfect lockstep to build the tightest, brightest possible spot; perfectly spherical bowl.
    \item Reality focusing(tilted mirror, heated amplifier crystal, imperfect lens, warm air currents) - because light still marches perpendicular to whatever local slope the wavefront has, dented patches point slightly off-target and arrive out of phase. Every classic optical aberration is just a distinct physical dent in the wavefront bowl.
    \begin{itemize}
        \item Tilt - bowl is still perfect; aimed slightly sideways; focal spot stays sharp but shifted off-center.
        \item Defocus - bowl is evenly shallow/deep; focus is clean but slightly upstream/downstream than where wanted.
        \item Astigmatism - bowl is squeezed; curved more sharply horizontally than vertically; horizontal slices come to focus at a different point than vertical slices; beam collapses to horizontal line, then blur, then vertical line, never clean dot.
        \item Coma - one side of bowl bends more steeply than other; rays from different rings stack up shifted to one side, smearing the spot into bright pinpoint head with tail - like a comet.
        \item Spherical Aberrations - bends the outer rim slightly more compared to center; edge rays cross axis early than central rays; leaves a fuzzy bright core surrounded by wasted halo rings.
    \end{itemize}
    \item Wavefront aberrations do not destroy/absorb laser energy - they misplace it.
    \item Even a tiny warp of a fraction of a wavelength breaks the lockstep arrival at the center, draining peak intensity out of the focal spot and dumping it into useless side-lobes.
\end{itemize}
\textbf{How to see/measure a wavefront?}
\newline
Eye/camera sensor only respond to brightness; they are completely blind to phase. To measure a wavefront, every diagnostic tricks the invisible phase shape into showing up as visible brightness shifts
\begin{enumerate}
    \item Measuring local slopes - Shack-Hartmann:
    \begin{itemize}
        \item Place a small grid of microlenses across the beam. Each lenslet grabs one small tile of the wavefront and focuses it onto a camera. 
        \item If tile is flat, the dot lands dead center behind the lenslet; if tile is tilted, the dot shifts sideways. 
        \item Reading all those sideways shifts gives the slope of the entire wavefront, which can be stitched together into a 3D surface.
    \end{itemize}
    \item Measuring height contours - Interferometry:
    \begin{itemize}
        \item Overlap unknown wavy wavefront with a known flat reference wavefront.
        \item Wherever $\Delta\phi=0$ - bright stripe; wherever $\Delta\phi\neq0$ - dark stripe. 
        \item Those fringes act exactly like elevation contour lines on a topographic map.
    \end{itemize}
    \item Watching how beam morphs - Phase retrieval
    \begin{itemize}
        \item Wavefront dictates where the beam goes next. By taking brightness snapshots at 2 or more planes(before a lens and at focus), can work backward to deduce the exact wavefront shape that must have steered the light from one pattern into the other.
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "6",
    title: "Wavelength-Dependent Interaction",
    content: String.raw`\subsection*{Wavelength-Dependent Interaction}
Longer wavelengths(redder end of a pulse) always bend wider around obstacles and build wider interference stripes, while shorter wavelengths(bluer end) stay tighter and pack into narrower stripes. 
\newline
A \textbf{monochromatic CW} laser carries only one ruler, so every fringe and diffraction ring stays sharp everywhere. An \textbf{UF broadband} pulse carries a whole stack of rulers simultaneously inside a single fleeting burst — so every obstacle, aperture, or crossing beam triggers a stack of slightly different scaled patterns right on top of each other.
\newline\linebreak
\textbf{Broadband Interference - why fringes fade away from center?}
\newline
When 2 monochromatic CW beams cross at an angle on a flat target, high contrast light and dark stripes blanket the entire overlap area from edge to edge. Replace them with two identical broadband UF pulses, and the stripes appear crisp only right in the middle before rapidly fading into a flat, uniform glow on both sides.
\newline
When 2 copies of the same UF pulse cross at an angle on a screen/target, we can understand what happens from 2 completely different pictures - 
\begin{itemize}
    \item Freq Picture - stacking different rulers
    \begin{itemize}
        \item On a normal time averaging camera, each color inside the broadband pulse interferes only with its own matching color from the second beam. 
        \item Red paints wide bright-dark stripes; green paints medium stripes; blue paints tight stripes. 
        \item Right at the dead center where both beams traveled the exact same distance — every single color hits a bright peak together, creating a crisp, bright central fringe. 
        \item Step outward stripe by stripe, and the wider red stripes gradually pull ahead of the tighter blue stripes. 
        \item A handful of fringes out, red's bright peak lands directly on top of blue's dark trough - all the colors average out, and the stripes cancel and washout to flat gray.
    \end{itemize}
    \item Time Picture - 2 thin planes crossing
    \begin{itemize}
        \item UF pulse in real time: a 30fs pulse is a paper-thin plane of light only about 9um thick flying through space. 
        \item When 2 wide beams carry 2 tilted planes down onto a flat target, those 2 planes only physically touch each other in a narrow central zone where both arrive at the exact same instant. 
        \item Out toward the left and right edges of the target, one plane hits the surface and vanishes before the 2nd plane even arrives. 
        \item 2 pulses that never meet in time cannot interfere — so the outer wings simply record the smooth sum of two separate hits.
    \end{itemize}
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{2picture.png}
    \end{figure}
    \item A narrower spectrum(longer pulse) means red and blue rulers are nearly identical(so stripes stay in sync for many cycles) and the light planes are much thicker(so they overlap across a wider stretch of the target).
    \item A broader spectrum(shorter pulse) means the color rulers disagree immediately and the planes are razor-thin, confining high contrast fringes tightly around the exact zero delay center.
\end{itemize}
\textbf{Broadband Diffraction - apertures/masks/gratings}
A] Single Aperture - pinhole, slit, iris, ...
\begin{itemize}
    \item Far-field(focus/Fraunhofer): Bluer part of the pulse stays tucked into a slightly tighter central spot with closer dark rings; the redder part fans out into a wider central spot with wider rings. 
    \item Overlapping causes - 
    \begin{itemize}
        \item Null fill-in - Pitch black dark rings of a monochromatic Airy disk disappear; where blue drops to zero, red still has brightness, softening the sharp zeros into shallow dips.
        \item Chromatic halo(spatial color shift) - Right on the central axis, the beam leans slightly bluer(where blue concentrates its energy tighter), while the outer halo of the focal spot leans noticeably redder; Right near one of the dark diffraction rings, a tiny shift in detector position can flip the local spectrum from strongly red shifted to strongly blue shifted, an effect called a spectral switch.
    \end{itemize}
    \item Near-field(Fresnel): Clipping a monochromatic CW beam with an iris creates concentric Fresnel rings downstream; Because each color in a broadband pulse places those near-field ripples at slightly different positions, their peaks and valleys partially average out — meaning broadband UF pulses naturally smooth out harsh Fresnel edge ringing better than monochromatic CW beams.
\end{itemize}
B] Periodic mask/Diffraction grating
\begin{itemize}
    \item Multi-hole mask or grating puts both effects on stage at once: each individual hole spreads light by diffraction, while waves from neighboring holes interfere to channel energy into sharp directions(diffraction orders).
    \item 0th order(straight through): Every color travels the exact same distance from every slit, so all colors stay locked together — no color fanning, and the pulse stays upright.
    \item Higher orders($\pm 1^st, \pm 2nd, \dots$): To line up crest-to-crest from neighboring slits, longer wavelengths must bend to steeper angles than shorter wavelengths. Every non-zero order fans out into a miniature rainbow — blue closer to the axis, red kicked farther out.
    \item UF penalty(pulse-front tilt): In a CW beam, a grating just redirects the beam cleanly. In an UF broadband beam, fanning colors into different angles drags one side of the light plane behind the other, tilting the pulse front and stretching the pulse duration dramatically; unless catch the rainbow with a second matched grating(the exact trick behind UF pulse compressors) or focus the beams carefully back into overlap.
\end{itemize}
\textbf{Summary}
\begin{itemize}
    \item \textbf{1. 2-beam crossing} - CW: High contrast fringes across the entire spatial overlap. UF: Crisp fringes only near equal path center; rapid washout outside pulse overlap
    \item \textbf{Single aperture far-field} - CW: Sharp dark nulls(zeros) and uniform color everywhere. UF: Dark nulls partially fill in; slightly bluer core and red-tinted outer halo.
    \item \textbf{Near-field aperture clipping} - CW: Harsh, high contrast Fresnel edge ripples. UF: Ripples partially smoothed out as different colors shift slightly.
    \item \textbf{Periodic mask/grating} - CW: Clean, sharp diffracted beams at fixed angles. UF: 0th order stays intact; higher orders fan into rainbows and pick up pulse-front tilt.
\end{itemize}
\hrule
`,
  },
  {
    id: "7",
    title: "Longitudinal Extent of Interaction - depending on pulse duration",
    content: String.raw`\subsection*{Longitudinal Extent of Interaction - depending on pulse duration}
Light travels at a fixed finite speed(~ 0.33um/fs, ~ 30cm/ns), the duration of a pulse directly dictates how long the actual train of light is.
\newline
That physical thickness along the direction of travel is the longitudinal extent of the pulse and it completely changes how light interacts with targets, optics, and other beams.
\newline\linebreak
\textbf{Physical Scale}
\begin{itemize}
    \item CW - unbroken, effectively infinite stream; same CW touches laser output, mirrors, target all at the same time.
    \item ns pulse - about 1.5m long; travels approx half an optic table; front tip can hit a target, bounce back and travel all the way back while tail hasn't even left the lens yet.
    \item ps pulse - about 300um=0.3mm long; roughly thickness of 3 sheets of paper.
    \item fs pulse - about 9um long; thinner than single human hair, containing only about a dozen optical wave cycles;
\end{itemize}
\textbf{How Longitudinal Extent Governs Physical Interactions}
A] Pulse length vs target thickness(Thick optics vs Ultra-thin sheets)
\begin{itemize}
    \item Comparing the pulse's longitudinal thickness against the thickness of whatever it hits immediately tells you whether the front and back of the object can talk to each other optically
    \item Thick target:
    \begin{itemize}
        \item Send a 30fs pulse(9um thick) through a 1mm glass window. Part of the plane reflects off the front face immediately; the rest travels through the glass, bounces off the back face, and exits a full 2mm behind the first reflection. 
        \item Because the 2 reflected planes are separated by empty space, they never touch and cannot interfere. That is why thick glass windows doesn't produce annoying Fabry–Pérot etalon fringes with fs pulses the way they do with CW lasers. 
        \item Inside a long gas jet, the pulse also only illuminates one thin moving slice at a time — meaning any plasma wake or disturbance forms strictly behind the passing plane.
    \end{itemize}
    \item Ultra-thin target:
    \begin{itemize}
        \item Send that exact same 9um plane onto a sub-um or 1um liquid sheet or foil. The front face reflection hasn't finished leaving before the back face reflection catches right up to it. 
        \item The 2 reflections physically overlap in space, so thin-film interference still happens and the entire thickness of the sheet feels the laser field simultaneously.
    \end{itemize}
\end{itemize}
B] 2 Beam Overlap Volume and Timing Sensitivity
\begin{itemize}
    \item Whenever 2 beams cross(at an angle to write an interference grating, or head-on in a colliding-pulse setup), the interaction only happens where both beams exist at the same place and the same time.
    \item CW - Wherever the 2 beam cylinders intersect geometrically, light is present in both beams continuously. The entire glowing crossing diamond participates at once, and OPL matching barely matters.
    \item fs pulses - 2 thin planes crossing in mid air only touch inside a tiny, fleeting overlap zone that zips across the crossing region in tens of fs. If one beam's path is just 15um longer than the other's(less than a human hair!), one plane flies right through the intersection before the other arrives and the interaction disappears completely.
    \item Head-on collisions - When 2 pulses fly straight at each other, they sweep past each other at twice the speed of light relative to one another, squeezing their longitudinal overlap slice down to half a single pulse length(just ~4.5um for 30fs pulses). 
\end{itemize}
C] Frozen Matter vs Evolving Matter
\begin{itemize}
    \item Longitudinal extent doesn't just limit geometry; it determines how much time the target has to physically move while the light is still arriving.
    \item ns pulses(~ m long): 
    \begin{itemize}
        \item As soon as the leading edge hits a solid/liquid, it heats the surface, melts it, boils atoms off, and expands a cloud of hot plasma micrometers outward into vacuum. 
        \item The remaining 95\% of the pulse still arriving ns later never even touches the original sharp surface; it plows into an expanding, blurry plasma plume, creating wide heat-affected zones and shockwaves.
    \end{itemize}
    \item fs pulses(~ um thin): 
    \begin{itemize}
        \item The entire 9um plane sweeps through and vanishes before heavy atomic nuclei have time to budge by even a fraction of an atom's width; Electrons absorb the energy and ionize instantaneously, while the ions stay frozen in place during the entire pulse. 
        \item That is why fs pulses can turn a flat liquid sheet into a razor-sharp, solid density plasma mirror without hydrodynamic blur during the main interaction and why fs micromachining leaves crisp, melt-free edges.
    \end{itemize}
\end{itemize}
\textbf{Summary}
\begin{enumerate}
    \item \textbf{CW} $\to$ length in air: eff. ∞; physical shape: endless unbroken wave; 2beam overlap: full geometric crossing diamond; target matter response: steady state heating, thermal equilibrium.
    \item \textbf{ns} $\to$ length in air: cm-m; physical shape: ~long spanning table; 2beam overlap: full crossing volume, loose timing; target matter response: heavy hydrodynamic expansion \& plasma blow-off during the pulse.
    \item \textbf{ps} $\to$ length in air: 100s 0f um; physical shape: short bullet; 2beam overlap: sub-mm overlap, moderate timing; target matter response: transition regime, ions begin moving and expanding.
    \item \textbf{fs} $\to$ length in air: um; physical shape: thin plane; 2beam overlap: small fleeting overlap, micron-level delay precision; target matter response: ions virtually freeze, crisp solid/liquid density surface.
\end{enumerate}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{targets.png}
\end{figure}
\hrule
`,
  },
  {
    id: "8",
    title: "Formulae",
    content: String.raw`\section*{Formulae}
\begin{itemize}
    \item Wave number
    $$k=\frac{2\pi}{\lambda}=\frac{\omega}{c}$$
    \hrule
    \item Frequency, ang freq
    $$\nu=\frac{c}{\lambda}=\frac{1}{T}$$
    $$\omega=2\pi\nu=\frac{2\pi}{T}=ck$$
    \hrule
    \item Wavelength
    $$\lambda=\frac{c}{\nu}=\frac{2\pi}{k}$$
    $$\lambda_n=\frac{\lambda_0}{n_{medium}}$$
    \hrule
    \item Time period
    $$T=\frac{1}{\nu}=\frac{2\pi}{\omega}=\frac{\lambda}{c}$$
    \hrule
    \item Beam radius
    $$w(z)=w_0\sqrt{1+\bigg(\frac{z}{z_R}\bigg)^2}$$
    $w_0$ - beam waist($1/e^2$ radius); $z$ - propagation distance;
    \hrule
    \item Rayleigh length
    $$z_R=\frac{\pi w_0^2}{M^2\lambda}$$
    \hrule
    \item Focal spot
    $$w_0=\frac{M^2\lambda f}{\pi w_L}=\frac{d_0}{2}$$
    $$r_{Airy}=1.22\frac{
    \lambda f}{D}$$
    $w_L$ - input beam radius at lens
    \hrule
    \item Diffraction
    $$\theta\approx\frac{M^2\lambda}{\pi w_0}=\frac{w_0}{z_R}\ \to\ \text{Gaussian Divergence}$$
    $$asin\theta=m\lambda\ \to\ \text{Single slit minima}$$
    $$dsin\theta_m=m\lambda\ \to\ \text{Grating}$$
    $\theta$ - half-angle divergence/diffraction angle; $a$ - slit width; $d$ - grating spacing; $m$ - integer order
    \hrule
    \item Intensity
    $$I=\frac{1}{2}c\varepsilon_0nE_0^2$$
    $$I_0=\frac{2P}{\pi w_0^2}\ \to\ \text{Gaussian peak}$$
    $\varepsilon_0$ - vacuum permittivity; $E_0$ - peak electric field; $P$ - optical power
    \hrule
    \item Electric field
    $$E(z,t)=E_0cos(kz-\omega t+\phi)$$
    $$E_0=\sqrt{\frac{2I}{c\varepsilon_0n}}$$
    \hrule
    \item Peak power
    $$P_{peak}=k\frac{E_p}{\tau_p}\approx\frac{E_p}{\tau_p}$$
    $E_p$ - pulse energy; $\tau_p$ - FWHM pulse duration; $k$ - shape factor($0.94$ Gaussian, $0.88$ sech$^2$)
    \hrule
    \item Average power
    $$P_{avg}=E_pf_{rep}=\frac{E_p}{T_{rep}}$$
    $$P_{avg}=P_{peak}(\tau_pf_{rep})$$
    \hrule
    \item Beam coherence length
    $$L_c=c\tau_c\approx\frac{\lambda_0^2}{\Delta\lambda}$$
    $$L_c\approx c\Delta t\ \to\ \text{Transform limited pulse}$$
    \item Optical Path Length(OPL)
    $$OPL=nL;\ L\to\text{Propagation distance}$$
    $$OPL=n_2IL;\ \to\text{Kerr effect, nonlinear regime}$$
    \hrule
\end{itemize}
`,
  },
  {
    id: "9",
    title: "Transform-Limited Gaussian Pulse",
    content: String.raw`\subsection*{Transform-Limited Gaussian Pulse}
Cleanest, sharpest, most concentrated flash of light nature allows for a given spread of colors.
\newline\linebreak
\textbf{Transform limited?}
\begin{itemize}
    \item Every single color in the pulse hits its peak at the exact same instant right at the center of the flash.
    \item Because every color stacks constructively at that single moment and cancels everywhere outside it - get the shortest possible pulse duration and the highest possible peak intensity that those colors are physically capable of producing. 
    \item There is zero chirp — the average color from the front edge of the flash to the back edge stays completely steady.
\end{itemize}
\textbf{Non-transform limited - Chirped}
\begin{itemize}
    \item Same colors and the exact same total energy, but let red arrive early and make blue lag behind(exactly what happens when a pulse passes through a piece of glass). 
    \item Because the colors no longer pile up on the exact same instant, the flash smears out longer in time and its peak height drops.
\end{itemize}
$\therefore$
\newline
\textbf{transform/bandwidth/Fourier-limited} means having squeezed all the timing precision out of pulse's color spectrum; cannot make the pulse any shorter unless physically add new colors to widen its spectrum.
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{transform_limited.png}
\end{figure}
\hrule
\textbf{Gaussian}
\begin{itemize}
    \item Self-similarity : same shape in time and space/color.
    \item Tightest possible trade-off : absolute mathematical limit.
    \item Ultra clean trails : no side ripples, smooth tail. 
\end{itemize}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{gaussian.png}
\end{figure}
\hrule
\textbf{Why it Matters?}
\begin{itemize}
    \item In practice, a transform-limited Gaussian pulse is both a target to tune toward and a fragile state that breaks almost immediately.
    \item Why lasers naturally approximate it:
    \begin{itemize}
        \item Inside a mode-locked laser oscillator, pulse bounces back and forth millions of times through a gain crystal whose amplification peaks smoothly at $\lambda_0$ and falls off smoothly at the edges. 
        \item Repeated multiplication by that smooth gain curve naturally sculpts the spectrum toward a bell shape.
    \end{itemize}
    \item Fragility:
    \begin{itemize}
        \item Even if laser compressor hands a textbook 30fs transform-limited Gaussian pulse, simply sending it through a single 5mm glass lens/BS/m of humid lab air introduces dispersion. 
        \item Blue lags behind red, the pulse stretches, peak intensity falls, and the transform limit is broken. 
        \item That is why UF setups often pre-chirp a pulse slightly backward(making blue lead red on purpose) so that after passing through vacuum windows or optics, the colors arrive back in transform-limited sync right at the target plane.
    \end{itemize}
    \item While measuring a pulse in lab, you always check two things: its spectrum(with a spectrometer) and its duration(with an autocorrelator/FROG/SPIDER). 
    \item Spectrometer tells the shortest duration that can be theoretically achieved if the pulse were transform-limited. 
    \item Comparing measured duration against that transform-limited ideal immediately tells how much unwanted chirp is still left in beam.
\end{itemize}
\hrule
`,
  },
  {
    id: "10",
    title: "Third Harmonic Generation - THG",
    content: String.raw`\subsection*{Third Harmonic Generation - THG}
Nonlinear optical process in which 3 photons of fundamental freq($\omega_0$) combine to generate 1 photon of $3\omega_0$.
\newline
When an intense laser interacts with a material, its electrons oscillate nonlinearly in response to the electric field. The third-order nonlinear polarization generates a component oscillating at \(3\omega_0\).
$$P^{(3)}=\varepsilon_0\chi^{(3)}E^3$$
Here, $\chi^{(3)}$ is the third-order nonlinear susceptibility.
\newline\linebreak
\textbf{THG as a product of non-collinear interference}
\newline
When 2 laser beams of $\omega_0$ intersect at an angle inside a nonlinear medium, they form an interference pattern with alternating high and low intensity fringes. Total electric field is:
$$E=E_1+E_2$$
Third-order nonlinear polarization becomes:
$$P^{(3)}=\varepsilon_0\chi^{(3)}(E_1+E_2)^3$$ 
Expanding,
$$P^{(3)}=\varepsilon_0\chi^{(3)}(E_1^3+3E_1^2E_2+3E_1E_2^2+E_2^3)$$
These terms produce four possible THG channels.
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{thg_basic.png}
\end{figure}
All 4 channels have the same frequency $3\omega_0$, but different spatial wavevectors. Efficient emission depends on phase matching. 
\newline
Essentially, non-collinear interference provides spatial intensity modulation, while the nonlinear material response generates the third harmonic; \textbf{Interference alone cannot generate THG.}
\newline\linebreak
\textbf{High Order Difference-Freq Generation - HODFG}
\newline
\textbf{Consider 7 photons from beam 1 and 4 from beam 2:}
\begin{enumerate}
    \item Physics: 7 photons are absorbed from beam 1 and 4 photons are emitted into beam 2, rather than all 11 being absorbed.
    \item Energy conservation: Output is still THG.
    $$7\hbar\omega_0-4\hbar\omega_0=3\hbar\omega_0$$
    \item Nonlinear Susceptibility: Total 11 photons are involved. \textbf{Represents THG by $\chi^{(11)}$ process.}
    $$P_{3\omega}^{(11)}\propto\varepsilon_0\chi^{(11)}E_1^7(E_2^*)^4$$
    \item Momentum conservation: Under phase-matched conditions, these channels can produce the same wavelength but propagate in different directions in a non-collinear arrangement.
    $$\vec{k}_{3\omega_0}=7\vec{k}_1-4\vec{k}_2$$
    \item Harmonic order describes the generated freq, whereas nonlinear susceptibility order describes the order of light matter interaction; need not be equal.
\end{enumerate}
\linebreak
\textbf{Orders?}
\begin{itemize}
    \item $\chi^{(11)}$ represents 11th order nonlinear process contributing to the third harmonic, not the 11th harmonic.
    \item Harmonic order: Determines the generated frequency($3\omega_0$).
    \item Nonlinear order: Determines the number of fundamental field interactions(11).
    \item Diffraction order: Determines the spatial emission direction in non-collinear geometry.
    \item All these THG processes generate the same wavelength, so a wavelength spectrum alone cannot distinguish them.
    \item Identifying orders: Use an angle resolved harmonic spectrum. Different photon interaction channels have different resultant wavevectors.
    \begin{table}[H]
        \centering
        \begin{tabular}{@{} c c c @{}}
            \toprule
            \textbf{Nonlinear order} & \textbf{Photon interaction} & \textbf{Wavevector} \\
            \midrule
            $\chi^{(3)}$ & $3 - 0$ & $3\vec{k}_1$ \\
            $\chi^{(5)}$ & $4 - 1$ & $4\vec{k}_1 - \vec{k}_2$ \\
            $\chi^{(7)}$ & $5 - 2$ & $5\vec{k}_1 - 2\vec{k}_2$ \\
            $\chi^{(9)}$ & $6 - 3$ & $6\vec{k}_1 - 3\vec{k}_2$ \\
            $\chi^{(11)}$ & $7 - 4$ & $7\vec{k}_1 - 4\vec{k}_2$ \\
            \bottomrule
        \end{tabular}
    \end{table}
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{thg_orders.png}
    \end{figure}
\end{itemize}
\linebreak
\textbf{Even order THG?}
\begin{itemize}
    \item It's not about adding two even numbers, but about the parity of the total number of photon interactions.
    \item If a = absorbed photons, b = emitted fundamental photons, for THG
    $$\text{Energy conservation}\ \to\ a-b=3$$
    $$\text{Nonlinear order}\ \to\ n=a+b$$
    $$\therefore\ n=2b+3\ \to\ \text{2b is always even, n is always odd.}$$
    \item Thus, only $\chi^{(3)},\chi^{(5)},\chi^{(7)},\chi^{(9)},\chi^{(11)},\ldots$ contribute to THG through direct mixing of a single fundamental frequency.
    \item All even order nonlinear susceptibilities cannot directly generate THG from a single fundamental frequency.
    \item But they can contribute through cascaded freq mixing - requires additional freq components and suitable nonlinear interactions
\end{itemize}
\linebreak
\textbf{Diffraction Orders vs Harmonic Orders?}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{diff_orders.png}
\end{figure}
\begin{table}[H]
    \centering
    \begin{tabular}{@{} c c c c @{}}
        \toprule
        \textbf{Spatial order} & \textbf{Beam 1 side} & \textbf{Beam 2 side} & \textbf{Minimum nonlinear order} \\
        \midrule
        1st & $2k_1 + k_2$ & $k_1 + 2k_2$ & $\chi^{(3)}$ \\
        2nd & $3k_1$ & $3k_2$ & $\chi^{(3)}$ \\
        3rd & $4k_1 - k_2$ & $4k_2 - k_1$ & $\chi^{(5)}$ \\
        4th & $5k_1 - 2k_2$ & $5k_2 - 2k_1$ & $\chi^{(7)}$ \\
        5th & $6k_1 - 3k_2$ & $6k_2 - 3k_1$ & $\chi^{(9)}$ \\
        6th & $7k_1 - 4k_2$ & $7k_2 - 4k_1$ & $\chi^{(11)}$ \\
        7th & $8k_1 - 5k_2$ & $8k_2 - 5k_1$ & $\chi^{(13)}$ \\
        8th & $9k_1 - 6k_2$ & $9k_2 - 6k_1$ & $\chi^{(15)}$ \\
        9th & $10k_1 - 7k_2$ & $10k_2 - 7k_1$ & $\chi^{(17)}$ \\
        \bottomrule
    \end{tabular}
\end{table}
\hrule
`,
  },
  {
    id: "11",
    title: "Pulse Physics",
    content: String.raw`\subsection*{Pulse Physics}
\textbf{Long vs Short Pulse}
\begin{itemize}
    \item Laser pulse is a finite packet of EM energy; Duration determines how quickly that energy is delivered to a target.
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{long-short.png}
    \end{figure}
    \item Pulse duration: ns-ms(LONG); fs-ps(SHORT)
    \item Peak power(same E): lower(LONG); higher(SHORT)
    \item Minimum spectral bandwidth: narrower(LONG); broader(SHORT)
    \item Temporal resolution: lower(LONG); higher(SHORT)
    \item Thermal effects: generally greater(LONG); generally more localized(SHORT)
    \item Nonlinear effects: less prominent(LONG); more prominent(SHORT)
\end{itemize}
\hrule
\textbf{Pulse Modulation?}
\begin{itemize}
    \item Amplitude modulation - changes intensity or pulse energy; achieved using AOMs, EOMs or pump modulation.
    \item Pulse duration modulation - stretched/compresses pulse using gratings, prism, dispersive optics.
    \item Freq modulation(Chirping) - changes instantaneous freq across pulse duration; different freq arrive at different times.
    \item Temporal pulse shaping - produces double pulses, pulse trains, customized pulse envelopes using spectral amp and phase control.
    \item Controllable parameters: 
    \begin{itemize}
        \item Phase - controls interference and coherent interactions.
        \item Polarization - controls how electric field drives electrons.
        \item Rep rate - controls number of pulses delivered per second.
        \item Spatial modulation - controls beam profiles and spatial intensity distribution.
    \end{itemize}
\end{itemize}
\hrule
\textbf{Effect on Laser-Matter Interactions}
\begin{itemize}
    \item Long pulses - heating, melting, vaporization, thermal diffusion, plasma expansion during irradiation.
    \item Short pulses - rapid electron excitation, multiphoton ionization, tunnel ionization, strong electric fields, localized energy deposition.
\end{itemize}
\hrule
\textbf{Impact on Nonlinear and Plasma Physics}
\newline
Effect of reducing pulse duration at fixed energy and spot size:
\begin{itemize}
    \item SHG - higher conversion.
    \item THG - stronger third order nonlinear response.
    \item HHG - greater access to strong field regimes.
    \item Multiphoton ionization - increases.
    \item Self-focusing - more prominent.
    \item Plasma formation - faster ionization.
    \item Spectral broadening - stronger.
    \item LWFA - access to resonant plasma excitation with suitable pulse durations.
\end{itemize}
\hrule
\textbf{Impact on Non-collinear Interference}
\newline
Pulse duration affects:
\begin{itemize}
    \item Temporal overlap - how long interference exists.
    \item Spatial overlap - region in which both pulse envelopes overlap.
    \item Fringe visibility - sensitive to relative delay, chirp, coherence.
    \item Plasma grating formation - how rapidly interference pattern produces spatial grating.
    \item Grating evolution - how much plasma expands during the interaction.
    \item HHG - dependent on local peak intensity and plasma condition.
    \item Pre-pulse - creates and controls initial plasma conditions.
    \item Time delay - allows plasma density to evolve.
    \item Ultrashort main pulse - interacts with modified plasma to drive harmonics.
\end{itemize}
\hrule
`,
  },
  {
    id: "12",
    title: "Phase",
    content: String.raw`\subsection*{Phase}
Phase describes where a wave is within its oscillation cycle.
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{phase.png}
\end{figure}
All 3 waves have same $\lambda$, freq, amplitude and avg. intensity. Only difference is phase.
\newline
For 1030nm, one oscillation takes 3.44fs. Phase difference of $\pi$ corresponds to half an optical cycle - approx 1.72fs at that $\lambda$.
\newline\linebreak
\hrule
\textbf{UF Pulses}
\newline
Consists of oscillating E within pulse envelope.
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{uf_phase.png}
\end{figure}
\begin{itemize}
    \item Electric field - rapid oscillation
    \item Amp envelope - strength of electric field oscillation
    \item Intensity envelope - how optical intensity is distributed in time
\end{itemize}
\hrule
\textbf{Temporal Phase}
\begin{itemize}
    \item Describes how phase changes as a fn of time within a pulse, relative to refernce carrier freq.
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{temp_phase1.png}
    \end{figure}
    \item With electric field convention, 
    $$\omega_{inst}(t)=\omega_0+\frac{d\psi(t)}{dt}$$
    \item Slope of temporal phase gives deviation of inst freq from central freq.
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{temp_phase2.png}
    \end{figure}
    \item \textbf{Constant} - no additional freq variation.
    \item \textbf{Linear} - constant freq offset from reference.
    \item \textbf{Quadratic} - linear chirp; freq changes with time.
    \item \textbf{Cubic, complex} - nonlinear freq variation.
    \item Parabolic phase curve does not mean the pulse intensity is parabolic; means that the inst freq changes approx linearly with time. 
\end{itemize}
\hrule
\textbf{Spectral Phase}
\begin{itemize}
    \item Look at same pulse in freq domain - UF pulse is not monochromatic; has many freq around central freq.
    \item Each freq component has amp(how much is present) and phase(relative oscillation of that component).
    \item \textbf{Spectral intensity} - how much light is present at each freq.
    \item \textbf{Spectral phase} - how each freq are arranged in phase relative to each other.
    \item When freq components add coherently, they can concentrate their energy into a short pulse. 
    \item When phases are distorted, energy can become distributed over a longer time or several sub-pulses.
    \item Types of spectral phase:
    \begin{itemize}
        \item \textbf{Constant} - changes carrier phase without changing intensity envelope.
        \item \textbf{Linear} - shifts entire pulse in time.
        \item \textbf{Quadratic} - introduces GDD, chirping and pulse broadening.
        \item \textbf{Cubic} - introduces TOD creating asymmetric pulses and temporal ringing.
        \begin{figure}[H]
            \centering
            \includegraphics[width=\linewidth]{spectral_types.png}
        \end{figure}
    \end{itemize}
    \item Slope of spectral phase is associated with group delay(relative arrival time of a narrow band of freq).
    \item Curvature determines GDD(how that arrival time changes across the spectrum).
\end{itemize}
\hrule
\textbf{Spectral Phase and Pulse Envelope}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{spectral.png}
\end{figure}
Spectrometer alone cannot distinguish these 2 pulses. It only measures spectral intensity, not spectral phase. Need FROG or another phase sensitive characterization technique.
\begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}p{2.5cm} >{\raggedright\arraybackslash}X @{}}
        \toprule
        \textbf{Modification} & \textbf{Temporal intensity} & \textbf{Spectral intensity} & \textbf{Phase} \\
        \midrule
        Change carrier phase by a constant & Unchanged & Unchanged & Constant offset \\
        \addlinespace
        Introduce a time delay & Shifted & Unchanged & Linear spectral phase added \\
        \addlinespace
        Introduce ideal GDD & Broadened for an initially transform-limited pulse & Unchanged & Quadratic spectral phase added \\
        \addlinespace
        Reduce the bandwidth of a transform-limited Gaussian pulse & Broadened & Narrower & Need not change spectral phase \\
        \addlinespace
        Apply temporal phase modulation & Unchanged at modulation plane & Can change & Temporal phase modified \\
        \addlinespace
        Apply spectral amplitude modulation & Can change & Changed & Need not change spectral phase \\
        \bottomrule
    \end{tabularx}
\end{table}
`,
  },
  {
    id: "13",
    title: "FROG Plots Representation",
    content: String.raw`\subsection*{FROG plots representation}
\begin{figure}[H]
    \centering
    \includegraphics[width=0.48\linewidth]{frog5.png}\hfill
    \includegraphics[width=0.48\linewidth]{frog100.jpeg}
\end{figure}
\textbf{Measured THG}
\begin{itemize}
    \item Actual experimental measurement obtained by recording THG at different delays b/w 2 pulses.
    \item X: relative delay b/w pulses(fs); Y: generated THG $\lambda$(nm); Color: normalized THG intensity.
    \begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l X X @{}}
        \toprule
        \textbf{Observation} & \textbf{5\% energy} & \textbf{100\% energy} \\
        \midrule
        Peak $\lambda$ & $\sim$346.5nm & $\sim$348nm \\
        Spectral spread & Narrow & Broad \\
        Temporal overlap region & Compact & Extended \\
        Trace shape & Approximately elliptical & Irregular, branched \\
        Spectral features & Single dominant feature & Multiple features \\
        \bottomrule
        \end{tabularx}
    \end{table}
    \item Interpretation:
    \begin{itemize}
        \item 5\% - simpler nonlinear behavior; THG is concentrated near 0 delay; limited variation of $\lambda$
        \item 100\% - complex nonlinear behavior; THG extends over large delay; different $\lambda$ becomes dominant at different delays.
        \item Explanations include \textbf{SPM, cross-phase modulation(XPM), multiple emission contributions or plasma effects depending on medium}.
    \end{itemize}
\end{itemize}
\hrule
\textbf{Retrieved TFG}
\begin{itemize}
    \item Numerically reconstructed THG spectrum - algorithm estimates fundamental electric field and uses it to simulate THG at every delay; ideally must resemble measured.
    \begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l X X @{}}
        \toprule
        \textbf{Observation} & \textbf{5\% energy} & \textbf{100\% energy} \\
        \midrule
        Main peak reproduced & Yes & Partially \\
        Overall shape reproduced & Reasonably & Poorly \\
        Fine spectral structures & Partially & Largely missing \\
        Reconstruction quality & Better & Worse \\
        \bottomrule
    \end{tabularx}
    \end{table}
    \item At 100\% algorithm struggles to reproduce inclined branches and complex spatial structures.
\end{itemize}
\hrule
\textbf{Residual}
\begin{itemize}
    \item Difference b/w measured and retrieved.
    \item Red - underestimates intensity; Blue - overestimates intensity; White - close estimation.
\end{itemize}
\hrule
\textbf{Temporal Intensity}
\begin{itemize}
    \item Represents how reconstructed fundamental intensity is distributed in time.
    \item X: time within pulse; Y: normalized intensity.
    \begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l X X @{}}
        \toprule
        \textbf{Parameter} & \textbf{5\% energy} & \textbf{100\% energy} \\
        \midrule
        Pulse duration & 110.4 fs & 151.5 fs \\
        Pulse shape & Approximately Gaussian & Highly asymmetric \\
        Secondary peaks & Negligible & Multiple \\
        Temporal pedestal & Small & Significant \\
        \bottomrule
    \end{tabularx}
    \end{table}
    \item Interpretation:
    \begin{itemize}
        \item 5\% - single dominant pulse; smooth intensity distribution; energy is concentrated around main pulse.
        \item 100\% - dominant pulse followed by secondary peak of approx 55\% intensity; additional structures around +300fs and +900fs; energy distributed over longer temporal window.
        \item 
    \end{itemize}
\end{itemize}
\hrule
\textbf{Temporal Phase}
\begin{itemize}
    \item Explains how phase of electric field evolves within reconstructed fundamental.
    \item Phase slope - inst freq offset; phase curvature - chirp rate.
    \begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l X X @{}}
        \toprule
        \textbf{Parameter} & \textbf{5\% energy} & \textbf{100\% energy} \\
        \midrule
        Phase variation & Small & Large \\
        Phase curvature & Weak near peak & Pronounced \\
        Retrieved chirp & Relatively weak & Substantial \\
        Frequency evolution & Less pronounced & More pronounced \\
        \bottomrule
    \end{tabularx}
    \end{table}
    \item Interpretation:
    \begin{itemize}
        \item 5\% - nearly flat around main peak; greater variations near pulse edges; weaker chirp around central portion of retrieved pulse.
        \item 100\% - u shaped curve; leading edge has -ve phase slope; central region has approx 0 slope; trailing edge has +ve slope; corresponds to increasing inst freq.
    \end{itemize}
\end{itemize}
\hrule
\textbf{Spectral Phase}
\begin{itemize}
    \item Explains how phase varies across the different $\lambda$ components of the fundamental.
    \item \textbf{Determines how freq components combine to form temporal pulse.}
    \item Spectral phase slope vs ang freq $\to$ group delay, accounting sign convention.
    \item Spectral phase curvature $\to$ GDD
    \item Higher order curvature $\to$ higher order dispersion.
    \begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l X X @{}}
        \toprule
        \textbf{Parameter} & \textbf{5\% energy} & \textbf{100\% energy} \\
        \midrule
        Phase excursion & $\sim$0.73 rad & $\sim$11.9 rad \\
        Phase shape & Weakly varying & Strongly asymmetric \\
        Dispersion signature & Less pronounced & More pronounced \\
        Potential higher-order effects & Possible & Possible \\
        \bottomrule
    \end{tabularx}
    \end{table} 
    \item Interpretation:
    \begin{itemize}
        \item 5\% - small overall phase variation; some irregular curvature; limited spectral phase distortion.
        \item 100\% - asymmetric curvature; variation across spectrum; considerable spectral phase distortion.
    \end{itemize}
    \item To determine GDD and TOD, phase must be converted to ang freq axis with constant and linear phase contributions appropriately removed before fitting.
\end{itemize}
\hrule
\textbf{Fundamental Spectra}
\begin{itemize}
    \item Compares measured and retrieved spectra.
    \begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l X X @{}}
        \toprule
        \textbf{Parameter} & \textbf{5\% energy} & \textbf{100\% energy} \\
        \midrule
        Approximate measured spectral FWHM & 9 nm & 18 nm \\
        Dominant wavelength & $\sim$1035 nm & $\sim$1032 nm \\
        Spectral structure & Relatively simple & Complex \\
        Spectral mismatch & 33.18\% & 41.78\% \\
        \bottomrule
    \end{tabularx}
    \end{table}
    \item Interpretation:
    \begin{itemize}
        \item 5\% - peak at 1035nm; narrow spectral distribution; reproduces central region well; overestimates longer $\lambda$ components beyond approx 1040nm.
        \item 100\% - peak at 1032nm; broader measured spectrum; multiple spectral peaks and dips; significantly overestimates intenisty beyong approx 1047nm.
        \item Fundamental broadens at higher enrgy - could be SPM.
    \end{itemize}
\end{itemize}
\hrule
`,
  },
  {
    id: "14",
    title: "Supercontiuum",
    content: String.raw`\subsection*{Supercontinuum}
Nonlinear optical process in which intense laser pulse propagating through a medium undergoes extreme spectral broadening, producing broad, nearly continuous spectrum of wavelengths.
\newline
Major mechanisms involved are - 
\begin{itemize}
    \item SPM - generated new freq components through intensity dependent refractive index.
    \item Four Wave Mixing - generates new freq through nonlinear freq mixing.
    \item Soliton Fusion - breaks higher order solitons into fundamental solution.
    \item Raman Scattering - shifts spectral components towards longer $\lambda$.
    \item eg: UF 1030nm pulse can generate supercontinuum extending across visible and IR regions.
\end{itemize}
Unlike harmonic generation which predominantly produces discrete frew multiples, supercontinuum generation produces broadband, continuous spectral components.
\newline
\hrule
\textbf{Physics}
\begin{itemize}
    \item When an intense UF pulse propagates through a nonlinear medium, the refractive index becomes dependent on the instantaneous laser intensity.
    $$n(t)=n_0+n_2I(t)$$
    \item Since intensity varies across the pulse envelope, different temporal portions of the pulse experience different refractive indices and acquire different phase shifts.
    \item UF pulses possess extremely high peak intensities, which introduce several nonlinear effects simultaneously:
    \begin{itemize}
        \item SPM - produces new freq.
        \item Self focusing - increases local intensity and enhances nonlinear effects.
        \item Four wave mixing - redistributes energy into newer freq components.
        \item Self steepening - produces asymmetric spectral broadening.
        \item Plasma generation - can contribute to blue shifting.
    \end{itemize}
\end{itemize}
\hrule
\textbf{Identification}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{supercontinuum.png}
\end{figure}
\begin{itemize}
    \item Visually - broadband white light or multicolored emission.
    \item Spectrometer - broad, continuous $\lambda$ distribution instead of isolated peaks.
    \item Intensity dependence - spectral broadening generally increases with incident intensity.
\end{itemize}
`,
  },
  {
    id: "15",
    title: "Trigger",
    content: String.raw`\subsection*{Trigger}
Normally camera captures images continuously at predefined frame rate.
\newline
In \textbf{Ext trigger} mode, camera waits for electrical signal before initiating image acquisition - allows camera to sync with arrival of very short event, eg: laser pulse.
\newline\linebreak
\textbf{A. Using laser's sync output}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{trigger1.png}
\end{figure}
\begin{itemize}
    \item Lasers provide synchronization output indicating timing of optical pulses.
    \item Laser provides signal $\to$ signal goes to camera's hardware trigger input, directly or via electronics $\to$ camera begines exposure after internal trigger latency.
    \item Sync signal must occur sufficiently early for camera to capture intended laser spot.
\end{itemize}
\hrule
\textbf{B. Using a PD}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{trigger2.png}
\end{figure}
\begin{itemize}
    \item Pulse is detected and converted to electrical trigger.
    \item Attenuated light from laser pulse is sent toward a fast PD $\to$ incident photons generate photocurrent $\to$ detector electronics converts current to voltage signal $\to$ comparator/pulse conditioner produces clean digital trigger $\to$ trigger signal goes to camera.
\end{itemize}
\hrule
\textbf{C. Using common delay generator}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{trigger3.png}
\end{figure}
\hrule
\textbf{Timing}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{timing.png}
\end{figure}
\begin{itemize}
    \item Trigger latency - time b/w electrical trigger and exposure start.
    \item Exposure time - duration for which camera sensor collects photons.
    \item Trigger delay - additional programmed delay.
    \item Jitter - shot-to-shot variation in timing.
    \item Readout time - time required to transfer sensor data.
    \item Trigger pulse width - duration of electrical trigger signal.
    \item Trigger latency and jitter depend on the camera electronics, sensor and operating mode.
\end{itemize}
\hrule
`,
  },
  {
    id: "16",
    title: "Intensity Regimes",
    content: String.raw`\subsection*{Regimes}
Regimes are determined primarily by local peak laser intensity. Progression:
\newline
Linear(intensity dependent material response) $\to$ Kerr(3rd order nonlinear response) $\to$ Strongly nonlinear(significant spectral and spatial modulation) $\to$ Plasma(ionization and free electron response).
\newline
\textbf{Regimes overlap.} No universal, sharp boundaries.
\hrule
\textbf{Physics}
\begin{table}[H]
    \centering
    \begin{tabularx}{\linewidth}{@{} l >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}X >{\raggedright\arraybackslash}X @{}}
        \toprule
        \textbf{Parameter} & \textbf{Linear} & \textbf{Kerr} & \textbf{Strongly nonlinear} & \textbf{Plasma} \\
        \midrule
        Dominant response & $\chi^{(1)}$ & $\chi^{(3)}$ & Strong accumulated nonlinearity and possibly higher-order responses & Free electrons \\
        \addlinespace
        Refractive index & $n_0$ & $n_0 + n_2 I$ & More complex intensity dependence & Kerr + plasma contribution \\
        \addlinespace
        Ionization & Negligible & Negligible & May begin & Significant \\
        \addlinespace
        Observable effects & Interference, diffraction & Kerr grating, weak THG, nonlinear phase & Higher-order mixing, strong THG, supercontinuum & Plasma grating, absorption, defocusing \\
        \bottomrule
    \end{tabularx}
\end{table}
\hrule
\textbf{Intensity, pulse energy calculation}
\newline
For Pharos(1030nm, 175fs, 1kHz), Gaussian beam:
$$P_{peak}=\frac{0.939\ E_{pulse}}{\tau}$$
$$I_{peak}=\frac{2P_{peak}}{\pi w_0^2}; \ w_0\to\text{beam waist}$$
$$\text{eg:}\ 100\mu J, 20\mu m\ \to\ P_{peak}=537MW, I_{peak}=8.5\times10^{13}W/cm^2$$
\hrule
\textbf{Identification}
\begin{enumerate}
    \item Linear $\to$ Kerr:
    \begin{itemize}
        \item Use accumulated nonlinear phase or B-integral.
        $$B=\frac{2\pi}{\lambda}n_2IL$$
        \item B << 1 - nonlinear phase effects are small.
        \item B ~ 0.1 - nonlinear phase effects may become experimentally noticable.
        \item B $\gtrsim$ 1 - significant nonlinear phase accumulation.
    \end{itemize}
    \item Kerr $\to$ Strongly nonlinear:
    \begin{itemize}
        \item Look for significant spectral broadening, self-focusing, stronger harmonics, higher angular degrees in nonlinear wave mixing, supercontinuum generation.
        $$P_{cr}=\frac{0.15\lambda^2}{n_0n_2}$$
        \item If P$_{peak}$ > P$_{cr}$, Kerr self-focusing becomes possible depending on propagation distance.
    \end{itemize}
    \item Strongly nonlinear $\to$ Plasma:
    \begin{itemize}
        \item At sufficiently high intensity, multiphoton or tunnelling ionization generates free electrons. Avalanche ionization can contribute further.
        \item Refractive index can then be approximated by:
        $$n\approx n_0+n_2I-\frac{\text{n}_e}{2n_0\text{n}_c};\ \text{n}_e:\text{electron density},\  \text{n}_c:\text{critical density}$$
        \item Plasma contribution competes with the positive Kerr contribution.
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "17",
    title: "Power Scaling",
    content: String.raw`\subsection*{Power Scaling}
Fundamental EM relationships - 
$$E(z,t)=E_0cos(kz-\omega_ot-\phi)$$
\begin{itemize}
    \item Freq: $\nu=\frac{c}{\lambda_0}$
    \item Angular freq: $\omega=2\pi\nu$
    \item Wavevector magnitude: $k=\frac{2\pi n}{\lambda_0}$
    \item Magnetic field: $B_0=\frac{nE_0}{c}$
    \item Photon energy: $E_{ph}=\frac{hc}{\lambda_0}=h\nu$
    \item Phase velocity: $v_{ph}=\frac{c}{n}$
    \item Group velocity: $v_{grp}=\frac{d\omega}{dk}$
\end{itemize}
\hrule
\textbf{Electric Field, Intensity, Power, Energy}
$$I=\frac{1}{2}n\varepsilon_0cE_0^2\ \to\ \therefore I\propto E_0^2$$
$$\text{Power}\ \to\ P=\frac{dE_{pulse}}{dt}$$
$$\text{Intensity}\ \to\ I=P/A$$
$$\text{Pulse energy}\ \to\ E_p=\int P(t)dt$$
$$\text{Fluence}\ \to\ F=\int I(t)dt$$
$$\text{Photon number}\ \to\ N=\frac{E_p\lambda_0}{hc}$$
\hrule
\textbf{UF Laser Power Scaling}
\newline
For Gaussian and temporal profiles:
$$P_{avg}=E_pf_{rep};\ \ P_{peak}=\frac{0.939E_p}{\tau}$$
$$I_{peak}=\frac{1.879E_p}{\pi w_0^2\tau}$$
Intensity scaling:
$$I\propto U;\ I\propto 1/\tau;\ I\propto 1/w_0^2;\ I\propto 1/f_{rep}$$
\hrule
\textbf{Wavelength Scaling}
\newline
For a diffraction limited Gaussian beam:
$$w_0\approx\frac{\lambda_0f}{\pi w_{in}}$$
$$z_R=\frac{\pi nw_0^2}{\lambda_0}$$
\begin{itemize}
    \item Freq: $$\nu\propto \lambda_0^{-1}$$
    \item Photon energy: $$E_{ph}\propto \lambda_0^{-1}$$
    \item Focused beam waist: $$w_0 \propto \lambda_0$$
    \item Focused intensity: $$I\propto \lambda_0^{-2}$$
    \item Rayleigh range: $$z_R\propto \lambda_0^{-1}$$
    \item Diffraction angle: $$\theta\propto \lambda_0$$
    \item Critical self-focusing power: $$P_{cr}\propto \frac{\lambda_0^2}{nn_2}$$
\end{itemize}
\hrule
\textbf{Phase Scaling}
\newline
Propagation phase accumulated over distance L is:
$$\phi=kL=\frac{2\pi nL}{\lambda_0};\ nL=OPL$$
Phase dependence: 
\begin{itemize}
    \item Propagation: $\phi\propto L$
    \item Refractive index: $\phi\propto n$
    \item Wavelength: $\phi\propto 1/\lambda_0$, fixed index.
    \item Optical path difference: $\Delta\phi\propto 2\pi\Delta OPL/\lambda_0$
    \item Time delay magnitude: $|\Delta\phi|\propto\omega|\Delta t|$
\end{itemize}
For Kerr medium: $\Delta\phi_{NL}=\frac{2\pi}{\lambda_0}n_2IL$
\newline
\hrule
`,
  },
  {
    id: "18",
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
