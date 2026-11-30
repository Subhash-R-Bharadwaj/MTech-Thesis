// Data store of topics and their raw Overleaf LaTeX text
const notes = [
  {
    id: "1",
    title: "Field Description - Eulerian, Lagranginan, Hamiltonian",
    content: String.raw`\subsection*{Field Description - Eulerian, Lagranginan, Hamiltonian}
Describe continuous systems, but they are split across two completely different domains: the kinematics of a flow and the dynamics of a fundamental field.
\newline\linebreak
\textbf{Kinematics of Continua: Eulerian vs. Lagrangian}
\newline
When tracking a fluid or plasma, you have to decide where your observer is standing. This dictates how you measure changes in properties like velocity, density, or temperature.
\begin{enumerate}
    \item \textbf{Lagrangian(Riding the particle)}
    \begin{itemize}
        \item Tag a specific fluid parcel at t=0 and follow it as it moves through space.
        \item Coordinates are the particle's initial position and time($x_0,y_0,z_0,t_0$). 
        \item Physical intuition is sitting in a boat floating down a river - you measure how the water's temperature changes around you as you travel.
    \end{itemize}
    \item \textbf{Eulerian(Watching a checkpoint)}
    \begin{itemize}
        \item Pick a fixed coordinate in space($(x, y, z)$) and observe the fluid flowing past that point as time $t$ progresses.
        \item The physical intuition is standing on a bridge with a thermometer, measuring the water temperature at that exact geographic location over time.
    \end{itemize}
    \item \textbf{Math(Material Derivative)}
    \begin{itemize}
        \item Because physics applies to mass(the Lagrangian parcel), but our sensors and grids are usually fixed(Eulerian), we need a mathematical operator to translate between the two. 
        \item This is the Material/Substantial Derivative):
        $$\frac{D\text{v}}{Dt} = \frac{\partial \text{v}}{\partial t} + (\text{v}.\nabla)\text{v}$$
        \item $\frac{D\text{v}}{Dt}$ - total acceleration experienced by the moving particle(Lagrangian).
        \item $\frac{\partial \text{v}}{\partial t}$ - local rate of change at a fixed point(Eulerian).$(\text{v}.\nabla)\text{v}$ - convective term; accounts for the fact that the particle is moving into a region where the spatial field is different.
    \end{itemize}
    \begin{figure}[H]
        \centering
        \includegraphics[width=0.7\linewidth]{eul_lag.jpeg}
    \end{figure}
    \hrule
\end{enumerate}
\textbf{Dynamics of Fundamental Fields: Lagrangian \& Hamiltonian}
\newline
When we transition from tracking fluids to describing fundamental fields(EM field, quantum scalar field), we stop talking about Newton's laws and start talking about the Principle of Least Action.
\begin{enumerate}
    \item \textbf{Lagrangian Field Theory}
    \begin{itemize}
        \item Instead of tracking a discrete particle with a position($q(t)$) and a Lagrangian $L = T - V$, the field exists everywhere in space and time.
        \item We define a Lagrangian Density, $\mathcal{L}$ - fn of the field $\phi(x)$ and its spacetime derivatives $\partial_\mu \phi$. 
        \item The total action is the integral of this density over all four dimensions of spacetime:
        $$S = \int \mathcal{L}(\phi, \partial_\mu \phi) \, d^4x$$
        \item By demanding that the action is minimized($\delta S = 0$), we derive the Euler-Lagrange equations for the field, which give us the equations of motion (e.g., deriving Maxwell's equations from the EM Lagrangian). 
        \item It is relativistically invariant by design, which makes it the foundation of modern particle physics.
    \end{itemize}
    \item \textbf{Hamiltonian Field Theory}
    \begin{itemize}
        \item The Hamiltonian approach shifts the focus from "positions and velocities" to "positions and momenta".
        \item First, we define a conjugate momentum density $\pi(x)$ for the field:
        $$\pi(x) = \frac{\partial \mathcal{L}}{\partial \dot{\phi}}$$
        \item The Hamiltonian Density $\mathcal{H}$ is then constructed via a Legendre transformation:
        $$\mathcal{H} = \pi \dot{\phi} - \mathcal{L}$$
        \item Integrating $\mathcal{H}$ over 3D space gives the total energy of the field. 
        \item While the Lagrangian is preferred for relativistic mechanics(because time and space are treated equally in $\partial_\mu$), the Hamiltonian is incredibly powerful because it sets up the phase space required to quantize a field(leading to QFT) and establishes conservation laws via symmetries.
    \end{itemize}
    \hrule
\end{enumerate}
\textbf{But what are Eulerian, Lagrangian, Hamiltonian?}
\newline
They are mathematical frameworks or perspectives - like different operating systems for solving physics problems.
\begin{enumerate}
    \item \textbf{Eulerian - Grid Perspective}
    \begin{itemize}
        \item Strictly a perspective for observing continuous things(fluids) - traffic camera approach.
        \item If you want to know the wind speed in a hurricane, it is computationally impossible to track every single air molecule. Instead, you set up a fixed grid(Eulerian coordinates) and measure what passes through your grid points. You aren't tracking objects; you are tracking locations.
    \end{itemize}
    \item \textbf{Lagrangian - Energy Framework or Particle Perspective}
    \begin{itemize}
        \item Mathematical fn: $L=T-V$
        \item In fluids - perspective: exact opposite of Eulerian. It is the "GPS tracker on a car" approach. You tag a specific particle and follow it.
        \item In mechanics - framework: alternative to Newton's laws. Instead of drawing complex FBD and calculating vector forces, Lagrange realized nature is lazy and always takes the path of least resistance(the Principle of Least Action).
        \item If you write down that one eqn for a system, you don't need to know the forces. You just apply calculus to $L$, and it spits out the exact eqns of motion.
        \item It is incredibly powerful for complex systems like a double pendulum or a particle in a magnetic field, where calculating vector forces would be a nightmare.
    \end{itemize}
    \item \textbf{Hamiltonian - State Space Framework}
    \begin{itemize}
        \item Mathematical fn: $H=T+V$
        \item Instead of focusing on position and velocity(how fast things are changing), Hamilton focused on position and momentum.
        \item By swapping velocity for momentum, the math creates a perfectly symmetrical "phase space".
        \item While the Lagrangian is great for calculating how things move classically, the Hamiltonian's momentum-based math happens to be the exact language required to bridge classical physics into quantum mechanics and quantum field theory.
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "2",
    title: "Phase Space",
    content: String.raw`\subsection*{Phase Space}
Map of all possible physical states. In normal space(configuration space), a particle is just a point at $(x, y, z)$. But knowing where a particle is right now doesn't tell you where it's going next. Phase space fixes this by plotting both position and momentum simultaneously.
\newline
Every single point in phase space represents a complete state of the system — you know exactly where it is and exactly how fast it is moving.
\newline
eg: Motion of simple pendulum: \href{https://www.youtube.com/shorts/Vg28I6T1lpI}{video}
\newline\linebreak
\textbf{Phase Space Matrix - Transfer Matrix}
\newline
In fields like accelerator physics and laser optics, you aren't usually tracking one pendulum but tracking a beam of millions of particles or light rays. Instead of full 3D momentum, beam physicists and optical engineers usually define a particle's state by its transverse position $x$ and its angle $x'$. Since the angle dictates where it goes next, $x'$ acts as the momentum coordinate.The state vector of a single particle is just a column matrix:
$$\begin{pmatrix} x \\ x' \end{pmatrix}$$
When this particle travels through a physical component(focusing magnetic lens in ESM, curved glass lens in Zemax), its new position and angle are linearly dependent on its old position and angle. Because it's linear, we can calculate the particle's new state using a $2 \times 2$ Phase Space Matrix(Ray Transfer Matrix or ABCD Matrix).
$$\begin{pmatrix} x_{final} \\ x'_{final} \end{pmatrix} = \begin{pmatrix} A & B \\ C & D \end{pmatrix} \begin{pmatrix} x_{initial} \\ x'_{initial} \end{pmatrix}$$
A$\to$how new position depends on old position; B$\to$how new position depends on old angle; C$\to$how new angle depends on old position; D$\to$how new angle depends on old angle.
\hrule
`,
  },
  {
    id: "3",
    title: "Frame of Reference",
    content: String.raw`\subsection*{Frame of Reference}
In physics, whenever we describe a system's properties(like velocity, density, or frequency), we have to explicitly state who is doing the measuring. Frame of reference is just a set of coordinates(and a clock) tied to a specific observer.
\begin{enumerate}
    \item \textbf{Lab Frame}
    \begin{itemize}
        \item Frame attached to physical floor of lab/optical table/spectrometer/etc.,
        \item Standing still; see a laser(traveling at c) and watch it hit a plasma that is moving at some velocity(v).
        \item Variables don't have primes($x,t,\omega,k,...)$.
    \end{itemize}
    \item \textbf{Plasma Frame}
    \begin{itemize}
        \item Riding on the moving medium/particle which is moving at some v relative to the lab, i.e., object's rest frame.
        \item See the lab floor flying away from you at -v. You also see the laser pulse coming at you.
        \item Variables in this frame are denoted with primes($x',t',\omega',k',...$).
    \end{itemize}
\end{enumerate}
In laser plasma physics, particles move at relativistic speeds. Special relativity comes into play - you cannot just add or subtract velocities. Have to use Lorentz Transformations.
\newline\linebreak
\textbf{To solve problems:}
\begin{itemize}
    \item Define parameters in lab frame - controllable, measurable, ...
    \item Lorentz transform into plasma/particle rest frame.
    \item Do physical calculations, field eqns, etc., here as velocity is 0.
    \item Lorentz transform back to lab frame to see what detectors will read.
\end{itemize}
\hrule
`,
  },
  {
    id: "4",
    title: "Imaging",
    content: String.raw`\subsection*{Imaging}
Near-field and far-field dictate how we model light, how we simulate it, and what fundamental limits restrict our imaging resolution. The transition between them isn't just about physical distance; it is entirely about the curvature of the wavefronts relative to your observation plane.
\newline\linebreak
\textbf{Physical Intuition}
\newline
Imagine light passing through a small aperture or exiting a waveguide.
\begin{itemize}
    \item \textbf{Near-Field(Fresnel region)}: So close to the source that the light waves hitting your detector are still highly curved. The interference pattern is a complex, chaotic mapping of the aperture itself. If the aperture has a sharp edge, the near-field pattern has rapidly oscillating ripples right at the boundaries(Fresnel fringes).
    \item \textbf{Far-Field(Fraunhofer Region)}: Far enough away that the expanding spherical wavefronts have flattened out into plane waves by the time they reach you. The chaotic ripples smooth out into a clean, stable pattern that simply scales up in size as you move further away.
\end{itemize}
\textbf{Mathematical Boundary - Fresnel Number}
\newline
To determine which regime you are in mathematically, we use a dimensionless parameter called the Fresnel Number:
$$F = \frac{a^2}{L \lambda}$$
$a$ - characteristic size(radius) of your aperture or beam waist; $L$ - distance to your observation screen; $\lambda$ - wavelength.
\begin{itemize}
    \item F>>1(Near field) - Distance(L) is small. You must use the Fresnel diffraction integral. Mathematically, this means you are forced to keep the quadratic term($x^2$) in the phase expansion of the wave equation. The math here is very difficult to solve analytically.
    \item F<<1(far field) - Distance(L) is very large. The quadratic terms drop to zero. You only keep the linear terms, which collapses the massive diffraction integral into a simple 2D Spatial Fourier Transform.
\end{itemize}
\textbf{Far Field Imaging}
\begin{itemize}
    \item Capturing angular distribution(divergence/Fourier transform) of light, or using light to image macroscopic object.
    \item Apparatus for Laser Beam Profiling - working with a high-power femtosecond laser system, have to regularly check the far-field profile to ensure the beam isn't distorted.
    \begin{itemize}
        \item ND Filters/Wedge Prisms - cannot shoot a high power laser directly into a camera. You need highly reflective wedges to dump 99\% of the power, followed by absorptive ND filters.
        \item Fourier Lens - high quality spherical lens(Plano-Convex).
        \item CCD/CMOS Beam profiler - camera is mounted on a linear translation stage. Slide the camera precisely to the focal length of the lens. The image on the sensor is the pure far-field angular spectrum of the laser.
    \end{itemize}
    \item Apparatus for plasma/fluid diagnostics(Z-type Schlieren) - if generating a plasma and want to image the refractive index changes, you are operating in the far-field of the plasma.
    \begin{itemize}
        \item Probe Laser - secondary, synchronized low power laser pulse.
        \item OAP mirrors/spherical mirrors - 2 mirrors arranged in a "Z" configuration. The first collimates the probe beam through the plasma. The second focuses it.
        \item Knife edge(spatial filter) - Placed exactly at the focal point of the second mirror to block the un-refracted(zeroth-order) light.
        \item Imaging lens \& camera - Placed behind the knife-edge to relay the shadow/Schlieren image of the plasma onto the camera sensor.
    \end{itemize}
\end{itemize}
\textbf{Near Field Imaging}
\begin{itemize}
    \item Aims to capture spatial intensity distribution exactly at the surface of the emitter. Captures details/evanescent waves before they spread out/decay.
    \item Apparatus for macroscopic near-field(Relay Imaging): If you want to see the near-field mode of a photonic crystal fiber or a waveguide structure.
    \begin{itemize}
        \item Microscope objective lens(high NA) - placed just $\mu m$ away from the output facet of the waveguide. The high NA collects light at very steep angles.
        \item Tube lens - works with the objective to magnify the microscopic near-field image(often 40x-100x magnification).
        \item Precision multi-axis stage - sample must be mounted on a sub-micron resolution piezoelectric stage to align it perfectly with the objective's incredibly shallow depth of focus.
        \item Exactly what software like Ansys Lumerical simulates when you place a 2D frequency domain field monitor just nm above a simulated structure.
    \end{itemize}
    \item Apparatus for nanoscopic near-field(NSOM/SNOM): to break the diffraction limit and image surface features smaller than the wavelength of light (imaging plasmons on a metamaterial).
    \begin{itemize}
        \item Tapered optical fiber - glass fiber is stretched until the tip is roughly 50-100nm wide, then coated in Al so light can only escape through that tiny nanoscopic hole.
        \item AFM cantilever \& tuning fork - fragile fiber tip is mounted to a tuning fork vibrating at a specific frequency. As the tip approaches within 10nm of the surface, atomic shear forces dampen the vibration. A feedback loop uses this to keep the tip from crashing into the sample.
        \item Piezo scanners - sample is raster-scanned underneath the stationary tip point-by-point, pixel-by-pixel.
        \item APD/photomultiplier tube(PMT) - because the aperture is tiny, only a few photons make it through. You need highly sensitive single-photon counting detectors to build the image.
    \end{itemize}
\end{itemize}
\hrule
`,
  },
  {
    id: "5",
    title: "Ultrafast Imaging",
    content: String.raw`\subsection*{Ultrafast Pulse Imaging}
To capture an event that lasts a few fs(ignition of a plasma, electron accelerating in a wakefield) - there is no electronic shutter fast enough to freeze that action. The fastest photodiodes and oscilloscopes operate in the ps/ns regime.
\newline
To image ultrafast dynamics, we have to stop trying to make the camera fast, and instead make the light source fast.
\newline\linebreak
\textbf{Pump-Probe Technique}
\begin{itemize}
    \item \textbf{Split}: Main laser beam is split into two paths using a BS. One beam is the Pump(high energy), and the other is the Probe(low energy).
    \item \textbf{Pump}: Hits the target and initiates the physics; ionizes the gas, creates the plasma, or drives the shockwave.
    \item \textbf{Probe}: Routed through a mechanical delay line and then passes through the target at an angle perpendicular to the pump.
    \item \textbf{Strobe Effect}: Probe pulse illuminates the plasma for exactly Xfs(depending on pulse duration of main laser beam), casting a shadow(or a Schlieren image, or an interference pattern) onto a standard camera.
    \item Moving the delay stage by just $1.5\mu m$ delays the arrival of the probe by exactly 10fs($t = \frac{2d}{c}$). By firing the laser repeatedly and moving the stage micron by micron, we can build a stop-motion movie of the plasma dynamics, frame by frame at fs-scale.
\end{itemize}
\textbf{Group Delay Dispersion - GDD}
Consider a 35fs laser:
\begin{itemize}
    \item To make pump-probe imaging work, pulse must be 35 fs when it hits the target. But short pulses are incredibly fragile.
    \item The fundamental rule of ultrafast optics is the time bandwidth product. To create a pulse in the time domain($\Delta t$), we need a broad spectrum of colors in the frequency domain($\Delta \nu$).
    \item A 35fs laser isn't just one wavelength(eg: 800nm); it contains a bandwidth spanning from roughly 770nm to 830nm.
    \item When this broad spectrum travels through any dispersive medium(glass window on a vacuum chamber, water, air), the refractive index depends on the frequency($n(\omega)$).
    \item Blue light sees a higher refractive index than red light, so the blue frequencies travel slower.
    \item Mathematically, we describe how a material affects the pulse by expanding the spectral phase $\phi(\omega)$ as a Taylor series around the central frequency $\omega_0$:
    $$\phi(\omega) = \phi(\omega_0) + \phi'(\omega_0)(\omega - \omega_0) + \frac{1}{2}\phi''(\omega_0)(\omega - \omega_0)^2 + \dots$$
    $\phi(\omega_0)$ - absolute phase; $\phi'(\omega_0)$- Group Delay(how long it takes the peak of the pulse to travel through the material); $\phi''(\omega_0)$ - Group Delay Dispersion(GDD).
    \item GDD is measured in $fs^2$. If GDD is positive(normal dispersion), the red freq outruns the blue freq. The pulse spreads out in time, dropping its peak intensity and acquiring a "chirp"(freq changing with time). A 35fs pulse can easily stretch into a 500fs pulse just by passing through a thick piece of glass.
\end{itemize}
\textbf{Detectors for Ultrafast Optics}
\begin{enumerate}
    \item Target Imaging - Camera:
    \begin{itemize}
        \item To capture the interference fringes on liquid sheet or the Schlieren shadow of a plasma, use a standard CCD or CMOS scientific camera.
        \item The camera itself might have an integration time of a full millisecond, but it does not matter if the room is dark, and only light hitting the camera is the 35fs flash of the probe beam.
        \item The light provides the temporal resolution, not the camera.
    \end{itemize}
    \item Measuring the Pulse -
    \begin{itemize}
        \item To check if GDD has stretched the beam or not. Cannot be done using a photodiode.
        \item To measure a fs pulse, it has to measure itself $\to$ Autocorrelation, FROG, ...
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "6",
    title: "Interference and Delay Lines",
    content: String.raw`\subsection*{Interference and Delay}
Beam is split into 2 separate arms and recombined on a detector to see fringes. A delay line lengthens 1 arm.
\newline\linebreak
\textbf{Role of Coherence}
\begin{itemize}
    \item Coherence Length - length till which laser is in phase. 
    \item Random quantum noise inside the laser cavity causes the phase of the wave to randomly jitter or jump after a certain amount of time.
    \item Cheap laser - L$_c$~mm; Stable laser - L$_c\sim$m.
    \item To get interference fringes, path difference b/w arms must be less than $L_c$.
    $$\Delta L = |L_1 - L_2| < L_c$$
    \item If $L_1=10cm>L_2$ but laser's $L_c\sim1mm$, the 2 waves arriving at the detector will have completely uncorrelated phases. They won't interfere - will just wash out into a flat, average brightness.
\end{itemize}
\textbf{Fringe Requirement}
\begin{itemize}
    \item Appearance of fringes comes down to two specific physical conditions - geometric overlap when combining; inherent path length difference compared to the source's coherence length($L_c$).
    \item \textbf{Geometric Requirement - Creating Stripes}
    \begin{itemize}
        \item If 2 beams recombine at BS2 perfectly parallel and exactly on top of each other(collinear) - we will not see fringes. Combined beam will have exact same phase difference so we will see single uniform spot - either fully bright or dark.
        \item To see alternating fringes, we must introduce slight angular tilt to one of the beams at BS2. Tilt creates continuously varying phase difference across transverse plane of the beam.
        \item If no BS2(non-collinear interaction) - recombination occurs only if beams intersect at an angle on the detector.
        \item Now fringes will be unavoidable - because waves collide at an angle, their wavefronts slice through each other creating continuous varying phase difference across overlap zone.
        \item Will always generate a periodic grating of bright and dark stripes(spatial fringes).
    \end{itemize}
    \item \textbf{Temporal Requirement - Path Difference}
    \begin{itemize}
        \item Even without explicit delay line, there will still be path difference($\Delta L=|L_1-L_2|$) because human hands and optical mounts are imperfect - at least mm path length difference.
        \item \textbf{CW lasers} - has $L_c$ ranging from 20cm-several m. $\Delta L < L_c$), the waves are perfectly correlated when they meet.
        \item \textbf{fs lasers} - A 35fs pulse has a coherence length of roughly 10$\mu$m. $\Delta L \gg L_c$ - pulse traveling the shorter arm will completely pass through interaction zone, long before the second pulse arrives.
    \end{itemize}
\end{itemize}
\textbf{1-Color Ultrashort Pulse}
\begin{itemize}
    \item Replace CW laser with 30fs 800nm laser.
    \item Instead of an endless stream, the light is a discrete bullet of energy flying through space. A 30fs pulse is physically only about 9$\mu$m thick.
    \item \textbf{Why delay?}
    \begin{itemize}
        \item Pulse is split into pump-probe. Pump does physics, probe takes image.
        \item By sending probe on a slightly longer physical path than pump, it arrives at the target a few trillionths of a second after pump - build a stop-motion movie of ultrafast physics.
    \end{itemize}
    \item \textbf{Coherence Length - Pulse Duration}
    \begin{itemize}
        \item For ultrashort pulse, L$_c$ is effectively equal to physical length of pulse - 30fs pulse : 9$\mu$m pulse length.
        \item To interfere 2 beams, their \textbf{path length difference($\Delta L$)} must be within pulse length - see "Path Length Optimization" for more.
        \item If you are using probe to take a shadowgraph picture of the pump's interaction, they don't need to interfere; only need to know exactly how much time separates them.
    \end{itemize}
\end{itemize}
\textbf{2-Color Ultrashort Pulses}
\begin{itemize}
    \item If pump and probe are the same color, the blinding glare from the intense pump scattering off the target will completely wash out the camera trying to capture the weak probe. 
    \item By converting probe to 400nm(SHG - blue) using a non-linear crystal, we can put a blue filter over camera lens.
    \item The camera becomes completely blind to the 800nm pump, capturing only the clean snapshot from probe.
    \item \textbf{Challenge of 2 colors - Dispersion}
    \begin{itemize}
        \item Light travels at $c$ in a vacuum, but in any material(glass of a lens, beam splitter, air), different colors travel at different speeds.
        \item The 400nm blue pulse will travel slower through a glass viewport than the 800nm red pulse.
        \item $\therefore$ cannot simply measure 2 arms to find exact moment both pulses hit target simultaneously - need to use \textbf{Cross-Correlation}:
        \begin{enumerate}
            \item Place BBO crystal.
            \item Sweep mechanical delay stage back and forth.
            \item When 800nm and 400nm pulses overlap in the crystal at the exact same fs, they generate a flash of a third color(Sum Frequency Generation, usually UV light).
            \item That flash tells exactly where delay stage must sit for $t=0$.
        \end{enumerate}
    \end{itemize}
\end{itemize}
\textbf{Hardware for Delay Lines}
\begin{itemize}
    \item Translation Stage - highly precise, motorized linear stage; must have excellent pointing stability. If the stage wobbles even slightly as it moves, the probe beam will tilt and physically miss the microscopic target.
    \item Hollow Roof Mirrors(Retroreflectors) - mount 2 flat mirrors at a perfect 90$^\circ$ angle on the stage; beam bounces off and returns parallel to its incoming path; use hollow mirrors(just coated glass reflecting off the front surface) rather than solid glass corner-cubes, because passing a fs pulse through inches of solid glass introduces dispersion, stretching the short pulse in time.
\end{itemize}
\hrule
`,
  },
  {
    id: "7",
    title: "Path Length Optimization",
    content: String.raw`\subsection*{Path Length Optimization}
Achieving sub-micron precision movement is done in 2 phases - 
\newline\linebreak
\textbf{A. Hardware - Micrometers, Wedges}
\begin{itemize}
    \item Motorized Translation Stages - 
    \begin{itemize}
        \item Mount a retroreflector of delay line on a high precision motorized stage(driven by stepper motor or piezo actuator).
        \item Standard lab stages easily achieve step sizes of $0.1\mu m$.
        \item $0.1\mu m$ of mechanical movement equates to about 0.66fs optical delay - enough mechanical resolution to step cleanly through a 30fs pulse.
    \end{itemize}
    \item Glass Wedges(as Control) - 
    \begin{itemize}
        \item If mechanical stage is too jittery, use a pair of thin glass wedges in one arm. 
        \item By sliding one wedge perpendicular to the beam, can gradually change the thickness of the glass the pulse travels through. 
        \item Because light travels slower in glass, injecting just a few extra microns of glass shifts the optical path length by fractions of a wavelength, giving nm-level control of the delay without misaligning the beam's direction.
    \end{itemize}
\end{itemize}
\textbf{B. Finding Zero Path Difference}
\begin{itemize}
    \item Cannot measure a 1m path down to a 9$\mu$m tolerance using a tape measure; have to find the overlap optically.
    \item \textbf{Rough alignment}: Tape measure or cut piece of string to get the physical lengths of the two arms equal to within about 1mm.
    \item \textbf{Sweep}: Overlap the 2 beams on camera to create spatial fringes. At this point, screen will show a uniform, flat intensity because the pulses are arriving ps apart.
    \item \textbf{Flash of Fringes}: 
    \begin{itemize}
        \item Set motorized stage to slowly sweep forward across 1mm uncertainty zone while watching the live camera feed.
        \item Suddenly, out of the uniform blur, high-contrast interference fringes will flash onto the screen and disappear just as fast. 
        \item  Flash is the $9\mu m$ window where the two beams physically collided on the camera sensor.
    \end{itemize}
    \item  Stop the stage, reverse in $0.1\mu m$ steps, and stop exactly at the position where the fringes have the highest contrast - now aligned to within the coherence length.
\end{itemize}
\hrule
`,
  },
  {
    id: "8",
    title: "Mirrors - Metallic, Dielectric, Dichoric, OAP",
    content: String.raw`\subsection*{Mirrors}
Mirrors are optical components that actively manage the phase, wavelength, dispersion, and focal geometry of a light wave. Choosing a wrong mirror will either instantly melt the optic, fatally stretch the pulse, or ruin focal spot.
\newline\linebreak
\textbf{Metallic Mirrors - Ag, Au, Al}
\newline
Most basic mirrors - rely on the free e$^-$ in the metal's conduction band. When the electric field of the laser hits the metal, it forces those free e$^-$ to oscillate, which immediately re-radiates/reflects the wave.
\begin{itemize}
    \item \textbf{Adv: }
    \begin{itemize}
        \item Completely \textbf{broadband}(Au reflects almost all IR, Ag is great for visible/near-IR).
        \item More importantly, because reflection happens right at the surface, they introduce \textbf{zero Group Delay Dispersion(GDD)}. They will not stretch a fs pulse.
    \end{itemize}
    \item \textbf{Disadv:}
    \begin{itemize}
        \item Not perfectly reflective(usually 96-98\%). 
        \item Missing 2-4\% of energy is absorbed as heat.
        \item If a Ag-mirror is hit with a high energy fs pump pulse, that absorbed heat will instantly vaporize the metal coating and blow a hole in the mirror(low damage threshold).
    \end{itemize}
    \item \textbf{Where to use:}
    \begin{itemize}
        \item Hollow roof retroreflectors inside mechanical delay lines.
        \item Because the beam in a delay line is usually wide(unfocused) and since it should not be stretched, metal mirrors are perfect
    \end{itemize}
\end{itemize}
\textbf{Dielectric Mirrors - Bragg Reflectors}
\newline
Used when needed to bounce a fully amplified fs beam without blowing up optics.
\begin{itemize}
    \item \textbf{Physics:}
    \begin{itemize}
        \item Contain zero metal. They are made of dozens of alternating microscopic layers of transparent, insulating materials(SiO$_2$, TiO$_2$) with high and low refractive indices. 
        \item Each layer is manufactured to be exactly 1/4 of a wavelength thick($\lambda/4$).
        \item When light hits the mirror, a small amount reflects off every single layer boundary. Because of the $\lambda/4$ thickness, all those separate reflections perfectly constructively interfere backward.
    \end{itemize}
    \item \textbf{Adv:}
    \begin{itemize}
        \item Can achieve >99.9\% reflectivity.
        \item Because they absorb virtually zero energy, they have an incredibly high damage threshold.
    \end{itemize}
    \item \textbf{Disadv:}
    \begin{itemize}
        \item Highly wavelength-specific(800nm dielectric mirror might be completely transparent to 400nm light).
        \item Because the light penetrates deep into the alternating layers, different frequencies spend different amounts of time inside the mirror, introducing GDD.
    \end{itemize}
    \item \textbf{Where to use:}
    \begin{itemize}
        \item Main beam routing for high-power pump lines.
        \item To fix dispersion issue, manufacturers use highly complex Chirped Mirrors, where the layer thickness changes systematically to actually reverse and compensate for GDD.
    \end{itemize}
\end{itemize}
\textbf{Dichoric Mirrors - Beam Splitters/Combiners}
\newline
Specialized dielectric mirror engineered to manipulate 2 different wavelengths simultaneously.
\begin{itemize}
    \item \textbf{Physics:}
    \begin{itemize}
        \item Carefully designed thin-film interference layers creates a mirror that perfectly reflects one color but allows another color to pass right through it with 100\% transmission.
    \end{itemize}
    \item \textbf{Where to use:}
    \begin{itemize}
        \item Pump-Probe recombination.
    \end{itemize}
\end{itemize}
\textbf{Spherical Mirrors vs OAP Mirrors}
\newline
To focus a high power beam down to a microscopic spot to ignite a plasma - cannot use a glass convex lens(it will add massive GDD and suffer from chromatic aberration). Must use a curved mirror.
\begin{itemize}
    \item \textbf{Spherical Mirror:}
    \begin{itemize}
        \item Cut from a sphere, cheap and easy to make.
        \item Suffer from \textbf{spherical aberration}.
        \item Geometry of a sphere dictates that light rays hitting the outer edge of the mirror will focus slightly closer than rays hitting the center; resulting in a blurry, smeared focal spot.
        \item Only used for very long focal lengths or non-critical imaging.
    \end{itemize}
    \item \textbf{OAP:}
    \begin{itemize}
        \item Geometric slice taken out of a side of perfect paraboloid.
        \item \textbf{Physics} - Parabola has a unique geometric property : any incoming ray parallel to its axis of symmetry will reflect and pass through exactly one single, infinitesimally small focal point; There is zero spherical aberration.
        \item \textbf{Where to use} - Standard for focusing high power ultrafast lasers into LPI targets; Provide tightest possible focal spot(maximizing Intensity) without adding any dispersion.
    \end{itemize}
\end{itemize}
\hrule
`,
  },
  {
    id: "9",
    title: "Beam Attenuation",
    content: String.raw`\subsection*{Beam Attenuation}
When using an Astrella system, dealing with roughly 7mJ of energy per pulse compressed into 35 fs, yielding a peak power of 200GW - If beam is routed directly into a scientific camera to look at interference fringes, camera sensor will instantly vaporize, mounting hardware will melt, eyes will get damaged from the diffuse scatter.
\newline
A camera sensor saturates at nJ or even pJ of energy per pulse. Attenuation is done to strip away 99.9999\% of the beam's energy without destroying its spatial profile or stretching it in time.
\newline\linebreak
\textbf{I] First Pick Off - Fresnel Reflection}
\begin{itemize}
    \item Never put a dark ND filter or a polarizer in the raw Astrella beam - The plastic or glass will instantly undergo optical breakdown and shatter.
    \item Use an uncoated glass wedge - when light hits bare glass, a tiny fraction is reflected solely due to the mismatch in the refractive index between air and glass ($n_a\approx1;n_g \approx 1.5$). 
    \item Fresnel eqns show that at near-normal incidence, the reflection is:
    $$R = \left( \frac{n_{glass} - n_{air}}{n_{glass} + n_{air}} \right)^2 = \left( \frac{1.5 - 1}{1.5 + 1} \right)^2 \approx 0.04$$
    \item Exactly 4\% of the beam reflects off the front surface of the wedge. Remaining 96\% passes safely straight through which must be safely trapped in a high power beam dump.
    \item Often done twice - use 2 wedges to drop power down. Beam is now safe enough to handle with standard optics.
    $$7mJ \times 0.04 = 280\mu J\ \to\ 280\mu J\times0.04=11.2\mu J$$
\end{itemize}
\textbf{II] Variable Attenuator: HWP + TFP}
\begin{itemize}
    \item Have to be able to smoothly dial the intensity up and down to get the perfect fringe contrast on camera.
    \item Done using a Half Wave Plate(HWP) followed by a Thin Film Polarizer(TFP).
    \item Astrella beam is highly linearly polarized. When HWP is rotated by $\theta$, the polarization vector of the laser rotates by $2\theta$. 
    \item TFP acts as a gatekeeper -  it perfectly transmits P-polarized light and reflects s-polarized light.
    \item By physically turning the HWP mount, can control exactly how much of the beam aligns with the TFP's transmission axis. 
    \item The transmitted intensity follows Malus's Law:
    $$I = I_0\cos^2(2\theta)$$
    \item This gives a smooth, physical dial to drop the remaining $11\mu J$ down to a few $\mu J$.
\end{itemize}
\textbf{III] ND Filters}
\begin{itemize}
    \item Once the beam is down to a few $\mu J$, place absorptive/reflective ND filters directly in front of the camera lens to bridge the final gap down to nJ.
    \item ND filters are categorized by Optical Density(OD), which is a logarithmic scale - 
    $$T = 10^{-OD}$$
    \begin{itemize}
        \item ND-1.0 filter transmits $10^{-1}$ (10\%).
        \item ND-2.0 filter transmits $10^{-2}$(1\%).
        \item ND-3.0 filter transmits $10^{-3}$(0.1\%).
    \end{itemize}
    \item If we have 10$\mu J$ of energy and your camera needs 10nJ to avoid saturating, we need to reduce the power by a factor of 1,000 - place an ND-3.0 filter in front of the sensor.
\end{itemize}
\hrule
`,
  },
  {
    id: "10",
    title: "Lenses",
    content: String.raw`\subsection*{Lenses}
Physical geometry of a lens dictates how it bends light, but the material dictates how it handles dispersion. When mapping out a beam path(eg, in Zemax), swapping one lens type for another completely changes your spot size, pulse duration, and damage threshold.
\newline\linebreak
\textbf{I] Spherical Lenses}
\begin{itemize}
    \item Standard glass lenses. Their curved surfaces are perfectly uniform geometric slices of a sphere.
    \item \textbf{Physics}: Light traveling through the thicker center of the glass accumulates more phase delay than light traveling near the thin edges, forcing the wavefront to curve and converge. We calculate the focal length using the Lensmaker's Equation:
    $$\frac{1}{f} = (n - 1) \left( \frac{1}{R_1} - \frac{1}{R_2} \right)$$
    \item \textbf{Adv}: Cheap, easy to manufacture, and readily available in almost any focal length and substrate (N-BK7, fused Silica).
    \item \textbf{Disadv}:
    \begin{itemize}
        \item Suffer from Spherical Aberration - because the curvature is constant, rays hitting the outer edge of the lens bend too sharply and focus closer to the lens than the paraxial rays hitting the center.
        \item Also suffer from Chromatic Aberration - because the refractive index changes with wavelength.
    \end{itemize}
    \item \textbf{Where to use}: General beam routing, simple telescopes, and focusing CW alignment beams.
\end{itemize}
\textbf{II]Aspheric Lenses}
\begin{itemize}
    \item Asphere is a lens where the radius of curvature physically flattens out as you move from the center to the edge. It departs from a perfect sphere, usually following a conic section.
    \item \textbf{Physics}: By perfectly calculating that flattening curve, the outer marginal rays are not overbent. An asphere forces all rays(both paraxial and marginal) to cross the optical axis at the exact same infinitesimal focal point.
    \item \textbf{Adv}: Completely eliminates spherical aberration. A single aspheric lens can replace a stack of three or four spherical lenses, tightening the focal spot to the theoretical diffraction limit.
    \item \textbf{Disadv}: Expensive to manufacture, very sensitive to misalignment - if beam hits the lens slightly off-center or at a slight tilt, introduces massive amounts of coma(where the focal spot smears out like a comet tail).
    \item \textbf{Where to use}: Coupling light into single-mode optical fibers, collimating highly divergent laser diodes, or tight focusing requirements where parabolic mirrors aren't physically viable.
\end{itemize}
\textbf{III] Achromatic Doublets}
\begin{itemize}
    \item Achromat is explicitly designed to fix chromatic aberration(color smearing). Consists of two different lenses cemented together.
    \item \textbf{Physics}: 
    \begin{itemize}
        \item Glue a positive lens made of low dispersion glass(Crown glass) to a negative lens made of high dispersion glass(Flint glass).
        \item The negative lens acts as a corrective element. It purposely diverges the colors just enough to perfectly cancel out the dispersion of the positive lens for 2 specific wavelengths(usually red and blue), forcing them to share the exact same focal plane.
    \end{itemize}
    \item \textbf{Adv}: Practically eliminates chromatic aberration for broadband light and significantly reduces spherical aberration compared to a standard spherical lens.
    \item \textbf{Disadv}: 2 glass elements are bonded with an optical cement(epoxy).
    \item \textbf{Where to use}: Standard for focusing a white light supercontinuum probe beam, or in the imaging relay of a microscope setup where you need to image multiple colors cleanly without colored halos.
\end{itemize}
\textbf{Femtosecond Limitation}
\begin{itemize}
    \item When working with the main pump beam of an amplified fs system, lens choices are strictly limited by two factors: GDD and damage threshold.
    \item If a 7mJ, 35fs pulse is made to focus using an achromatic doublet, the peak intensity will instantly vaporize the optical epoxy bonding the two lenses together, leaving a permanent black burn mark in the center of the optic.
    \item Also, the thick combination of 2 different glasses will add massive GDD, stretching the 35fs pulse to hundreds of fs before it even hits the target. This is why high power ultrafast beams are almost exclusively focused using reflective OAP mirrors rather than transmissive lenses.
\end{itemize}
\hrule
`,
  },
  {
    id: "11",
    title: "Autocorrelation",
    content: String.raw`\subsection*{Autocorrelation}
There is no electronic detector fast enough to act as a stopwatch to measure ultrafast pulses. A standard fast photodiode has a response time of about 1ns. If a fs pulse is shot into it, the detector just sees a single, smeared-out spike of energy. Because electronics are millions of times too slow, the only optical event fast enough to measure a fs pulse is the pulse itself - foundation of Autocorrelation.
\newline\linebreak
\textbf{Physical Setup - NonCollinear Autocorrelator}
\begin{itemize}
    \item To make a pulse measure itself, we split it in half, delay one half, and force them to interact in a nonlinear medium.
    \item Split - Incoming beam hits a 50/50 BS.
    \item Delay - Pulse A travels a fixed distance; Pulse B is routed to a motorized mechanical delay line to introduce a controllable time delay, $\tau$.
    \item Crossing - 2 beams are focused by a mirror so they cross at an angle inside a nonlinear crystal(typically BBO).
    \item SHG -
    \begin{itemize}
        \item Normally, photons don't interact with each other. But inside BBO crystal, the intense electric fields rip at the e$^-$ clouds of the atoms. 
        \item If a photon from Pulse A and a photon from Pulse B hit the exact same atom at the exact same time, the crystal combines them into a single photon with exactly twice the energy/freq(half the wavelength).
        \item Because the two 800nm beams cross at an angle, momentum conservation dictates that this new 400nm blue light(2nd Harmonic) emerges perfectly straight down the middle, bisecting the angle.
        \item Put a slow, cheap photodiode right in the middle to measure only the blue light. 
        \item If Pulse B arrives at the crystal 100fs before Pulse A, they don't overlap in time, no blue light is generated, and the detector reads zero. As the motorized stage slides Pulse B through Pulse A, the blue light flares up and dies down.
    \end{itemize}
\end{itemize}
\textbf{Maths and Trace}
\begin{itemize}
    \item Photodiode is slow, so it integrates the total energy of the blue light flash over time. 
    \item The intensity of the blue light is proportional to the product of the intensities of the 2 fundamental pulses.
    \item The signal $S(\tau)$ recorded by the computer as a function of the delay stage position $\tau$ is the Intensity Autocorrelation Integral:
    $$S(\tau) \propto \int_{-\infty}^{\infty} I(t) I(t - \tau) dt$$
    This eqn is a mathematical convolution of the pulse's intensity envelope $I(t)$ with a delayed copy of itself.
\end{itemize}
\textbf{Calculating Pulse Duration}
\begin{itemize}
    \item FWHM of the trace is not the actual pulse duration. Because it is a convolution of two pulses, the autocorrelation trace is always wider than the actual pulse.
    \item To find true pulse duration ($\Delta t$), assume the shape of the laser pulse.
    \item If perfect Gaussian temporal profile - conversion factor is $\sqrt{2} \approx 1.414$.
    $$\Delta t_{Gaussian} = \frac{\Delta \tau_{measured}}{1.414}$$
    \item If Hyperbolic Secant Squared (sech$^2$) profile(common for ultrafast oscillators) - conversion factor is 1.54.
    \item If autocorrelator software says the FWHM of the trace is 50fs, and laser is assumed a Gaussian shape, your actual pulse duration is about 35fs.
\end{itemize}
\textbf{SHG Stopwatch - Autocorrelation}
\begin{itemize}
    \item SHG occurs when an intense laser electric field drives the electrons in a non-centrosymmetric crystal lattice(like BBO) so violently that their oscillation becomes an-harmonic. 
    \item Because the electrons hit a physical wall in the asymmetric lattice, they radiate an overtone; Mathematically, the induced polarization scales with the square of the electric field ($P \propto \chi^{(2)} E^2$), meaning 2 fundamental photons ($\omega$) combine to instantly create one photon at exactly twice the frequency ($2\omega$).
    \item The resultant blue SHG beam acts as an instantaneous, optical stopwatch to measure the initial red beam.
    \item The Logical AND Gate - Because SHG intensity is proportional to the square of the input intensity ($I_{2\omega} \propto I_\omega^2$), the non-linear crystal requires massive peak power to convert efficiently.
    \item The Temporal Map - If 2 red pulses arrive at different times, they individually generate a weak background of blue light; But, if both pulses arrive at the exact same fs, their electric fields add together inside the crystal before squaring.
    \item This perfectly overlapped peak generates a massive, instantaneous spike in blue light(8:1 ratio in an interferometric setup).
    \item By recording the brightness of the generated blue light on a slow CCD camera while mechanically sweeping the delay stage, can physically map out the temporal overlap of the 2 pulses.
    \item The SHG beam allows to translate an impossibly fast temporal event into a slow, measurable spatial/intensity curve, revealing the exact pulse duration of the original beam.
\end{itemize}
\hrule
\textbf{QUESTIONS}
\begin{enumerate}
    \item Because the eqn of trace relies purely on the Intensity profile $I(t)$, what critical information regarding the EM wave is completely lost during an intensity autocorrelation measurement? 
    \item Consequently, what specific physical phenomenon happening inside the fs pulse can a standard autocorrelator never detect?
\end{enumerate}
$$\to$$
\begin{itemize}
    \item Polarization is a highly logical guess because photodiodes are polarization-blind. However, autocorrelators  actually have strict physical control over the polarization. 
    \item The BBO crystal relies on a strict phase-matching to generate that 2nd harmonic flash - which only works if the incoming 800nm beams are polarized in a very specific orientation relative to the crystal axis.
    \item Because you have to align this manually, polarization isn't the missing variable.
    \item To find the real missing piece, look at how intensity is calculated from the fundamental Electric Field:
    $$E(t) = E_0(t) e^{i(\omega_0 t + \phi(t))}$$
    The electric field has 2 components: the amplitude envelope $E_0(t)$ and the phase $\phi(t)$.
    \item Intensity is the absolute square of the electric field ($I \propto \vert{}E\vert{}^2$).
    \item When you take the absolute square of that complex exponential, the phase term $\phi(t)$ mathematically vanishes. Because the intensity eqn completely erases the phase, a standard autocorrelator suffers from 2 massive physical blind spots - 
    \begin{enumerate}
        \item Cannot detect Chirp - An autocorrelator can tell that a pulse has stretched from 35fs to 60fs, but because it has no phase information, it cannot tell why; Cannot tell if the red frequencies are leading(+ve chirp) or if the blue frequencies are leading(-ve chirp). When trying to get absolute highest peak power out of the laser system, an autocorrelator gives no directional feedback on how to adjust the grating compressor to fix the dispersion.
        \item Creates false symmetry - Integral $\int I(t) I(t-\tau) dt$ is an even function; meaning that even if actual laser pulse is  lopsided, the autocorrelator trace will always draw a perfectly smooth, symmetric bell curve on screen. It completely hides the true temporal shape of the pulse.
    \end{enumerate}
    This fundamental flaw is exactly  why optical physicists invented FROG - an autocorrelator where the simple photodiode is replaced by a spectrometer. By capturing both the intensity of the blue light and its exact frequency spectrum at every delay step, an algorithm can mathematically reconstruct the lost $\phi(t)$ term, revealing the true lopsided shape and chirp of the pulse.
\end{itemize}
\hrule

`,
  },
  {
    id: "12",
    title: "Angles",
    content: String.raw`\subsection*{Angles}
\textbf{1. Degrees - Human Value}
\begin{itemize}
    \item Arbitrary unit of measurement - long ago, Babylonian astronomers noticed it took roughly 360 days for the sun to complete its cycle through the constellations, so they divided a full circle into 360 slices.
    \item Physics - There is no physical reason a circle has 360 degrees. It is just a convenient number that divides easily by 2, 3, 4, 5, 6, 8, 10, and 12.
    \item Because it is arbitrary, the number 360 carries units ($^\circ$). Cannot cleanly mix degrees with physical distances in physics eqns without adding conversion constants.
\end{itemize}
\textbf{2. Radians - Mathematical Truth}
\begin{itemize}
    \item Not arbitrary - it is built directly into the geometry of a circle.
    \item If radius of a circle is wrapped along the curved outer edge(arc length, $s$), the angle created is exactly 1rad.
    \item Because the total circumference of a circle is $C = 2\pi r$, it takes exactly $2\pi$ radii to wrap all the way around.
    \item Physics - A full circle is $2\pi$rad.
    \item Mathematically dimensionless. It is a ratio of two lengths ($\text{arc} / \text{radius}$).
    \item When $\theta = 2$rad, it is just a pure number - allows to mix angles directly with lengths and velocities in physics eqns, such as the formula for arc length:
    $$s = r\theta$$
    Eqn completely breaks if $\theta$ is in degrees. Conversion:
    $$\text{Radians} = \text{Degrees} \times \frac{\pi}{180^\circ}$$
\end{itemize}
\textbf{3. Trigonometry - Angle $\to$ Ratio}
\begin{itemize}
    \item With an angle(deg or rad), use trigonometric functions to project that rotation onto a flat grid.
    \item Imagine a unit circle; rotate an angle $\theta$ from the x-axis; $\cos \theta$ tells you exactly what your x-coordinate is; $\sin \theta$ tells you exactly what your y-coordinate is.
    \item Feed the machine an angle, it spits out a ratio(a length bounded between -1 and 1).
\end{itemize}
\textbf{4. Inverse Trigonometry - Ratio $\to$ Angle}
\begin{itemize}
    \item In experimental physics, physical lengths are measured first and need to figure out the angle.
    \item If y-coordinate(sine ratio) is 0.5, $\sin^{-1}(x)$ or $\arcsin(x)$ tells what angle gave a height of 0.5.
    \item Feed the machine a ratio, it spits out an angle.
    \item Why Arc sin? - the angle $\theta$(in rad) is physically identical to the arc length on the edge of the unit circle. When mathematicians write $\arcsin(0.5)$, it literally translates to: "Find the arc length on the unit circle whose sine is 0.5."
\end{itemize}
\hrule
`,
  },
  {
    id: "13",
    title: "Domains",
    content: String.raw`\subsection*{Domains}
Mathematical term for X-axis of plot. Defines how we choose to organize info. 
\newline
Swapping domains is like switching languages.
\begin{enumerate}
    \item \textbf{Temporal Domain}
    \begin{itemize}
        \item Most intuitive domain because it is how we experience reality.
        \item Xaxis - ime ($t$).
        \item Shows when does it something happen, and how long does it last.
        \item Eg: plot the intensity of Astrella pulse in the temporal domain, can see a sharp spike that starts at $t = 0$, peaks, and drops to zero by $t = 35$fs. 
        \item An oscilloscope trace is a purely temporal domain measurement.
    \end{itemize}
    \item \textbf{Spatial Domain}
    \begin{itemize}
        \item Domain of geometry and physical dimensions.
        \item Xaxis (and Yaxis) - position ($x, y, z$).
        \item shows where and how big object is.
        \item Eg: put a piece of paper in front of laser, the black scorch mark is a spatial domain measurement. 
        \item A photograph from a CCD camera showing the physical shape of a plasma is in the spatial domain.
    \end{itemize}
    \item \textbf{Freq Domain}
    \begin{itemize}
        \item Abstract - doesn't care when or where something happens; it only cares about how fast things are oscillating.
        \item Because we have two other domains(time and space), we actually have two different types of frequency:
        \begin{itemize}
            \item Temporal Frequency ($\omega$ or $\nu$) - how fast the wave oscillates in time(cycles/s-Hz). In optics, temporal frequency is color of light.
            \item Spatial Frequency ($k$) - how fast a pattern repeats in space(cycles/mm). If you look at a barcode, the thin, closely packed lines have a high spatial frequency, while the thick, wide bars have a low spatial frequency.
        \end{itemize}
    \end{itemize}
\end{enumerate}
\textbf{Bridge}
\begin{itemize}
    \item Cannot mix domains randomly. They are strictly locked together by a mathematical operation - \textbf{Fourier Transform}.
    \item It translates a signal from the temporal/spatial domain into the frequency domain by breaking it down into a sum of perfect sine waves.
    \item Time-Bandwidth Product(Heisenberg's Uncertainty Principle) is a direct consequence of the Fourier Transform. A signal cannot be tightly compressed in both domains simultaneously.
    \begin{enumerate}
        \item Time vs Temporal Freq:
        \begin{itemize}
            \item For an ultrashort pulse, the mathematics of the Fourier transform dictate that it must be constructed using a massive bandwidth of frequencies(colors). 
            \item A 35fs pulse in the temporal domain corresponds to a broad, spectrum stretching from 770nm to 830nm in the frequency domain. 
            \item If you want a pure, single color(a narrow frequency domain spike), the pulse must stretch out infinitely in time(CW laser).
        \end{itemize}
        \item Space vs Spatial Freq:
        \begin{itemize}
            \item When trying to squeeze a beam through a tiny pinhole(making it incredibly small in the spatial domain), the Fourier transform dictates that it must spread out into a massive range of spatial frequencies(angles). 
            \item Exactly why diffraction happens - a tight spatial limit forces the beam to diverge wildly on the other side.
        \end{itemize}
    \end{enumerate}
\end{itemize}
\hrule 
`,
  },
  {
    id: "14",
    title: "Fourier Transform",
    content: String.raw`\subsection*{Fourier Optics, Fourier Transformations}
\textbf{Fourier Transform} - mathematically is an eqn that breaks a complex, messy signal into a clean sum of perfect sin and cos waves. In laser labs, it is a physical event performed instantaneously by a glass lens.
\newline\linebreak
\textbf{Fourier Optics} - physical realization that a lens doesn't just focus light; it translates the light from the spatial domain(where the beam is) into the spatial frequency domain(the angles at which the beam is traveling).
\newline\linebreak
Framework in wave optics that uses spatial Fourier transforms to analyze light propagation by decomposing optical fields into a spectrum of plane waves.  It treats the spatial frequency domain($k_x.k_y$) as the conjugate of the spatial domain(x,y), allowing complex diffraction and imaging problems to be solved using linear systems theory.
\newline
Core Transformations:
\begin{itemize}
    \item Lens Fourier Transform - Ideal thin lens performs a spatial Fourier transform of an input field located at its front focal plane, projecting the result into its back focal plane where spatial positions correspond to spatial frequencies.
    \item Free Space Propagation - Light propagation through homogeneous media is modeled by multiplying the spatial Fourier transform of the field by a transfer function, often implemented numerically using the Fast Fourier Transform(FFT) algorithm.
    \item Spatial Filtering - By placing masks(apertures or filters) in the Fourier plane(back focal plane), one can selectively modify amplitude or phase of specific spatial frequencies, enabling operations like low-pass filtering(smoothing) or high-pass filtering(edge enhancement).
    \item Fraunhofer Diffraction - Far-field diffraction pattern of an aperture is mathematically equivalent to the Fourier transform of the aperture's pupil function, linking physical diffraction directly to spectral analysis.
\end{itemize}
\newline\linebreak
\textbf{Continuous Fourier Transform - Math}
\begin{itemize}
    \item Fourier Transform acts as a mathematical resonance filter. The governing equation is:
    $$X(\omega) = \int_{-\infty}^{\infty} x(t) e^{-i\omega t} dt$$
    \item By using Euler’s formula ($e^{-i\omega t} = \cos(\omega t) - i\sin(\omega t)$), this integral physically takes raw signal $x(t)$ and multiplies it by a pure sine wave of a specific test frequency $\omega$. 
    \item If signal actually contains that test frequency, the peaks of signal will perfectly align with the peaks of the test wave. When multiplied together and integrated(calculating the total area under the curve), the result is a massive positive number indicating a strong match.
    \item If signal does not contain that frequency, the peaks and troughs misalign randomly. When integrated, the positive and negative areas cancel each other out to exactly zero.
    \item The transform systematically scans through every possible frequency $\omega$ from zero to infinity, plotting a spike wherever it finds a resonant match.
\end{itemize}
\newline\linebreak
\textbf{Discrete Fourier Transform(DFT) - Digital reality}
\begin{itemize}
    \item Computers cannot integrate continuous functions to infinity; they can only process finite, discrete grids of numbers(like the pixels in camera sensor).
    \item The Discrete Fourier Transform(DFT) performs the exact same matching process, but as a summation over $N$ individual data points instead of a continuous integral.
    \item To determine the amplitude of a single freq, the computer must perform $N$ multiplications. To check all $N$ possible freq, the computer must perform $N^2$ operations. 
    \item If a 1-megapixel camera image is fed into a standard DFT, the processor must execute 1 trillion calculations, which is prohibitively slow for real-time analysis.
\end{itemize}
\newline\linebreak
\textbf{Fast Fourier Transform(FFT) - Algorithm}
\begin{itemize}
    \item FFT solves the computational bottleneck by exploiting the geometric symmetry of sine waves.
    \item Instead of brute forcing the $N^2$ matrix, FFT uses a divide and conquer recursive method - splits data array into 2 smaller halves: even-indexed pixels and odd-indexed pixels. 
    \item It calculates the transform of those smaller, simpler arrays and geometrically stitches the results back together.
    \item This recursive halving mathematically reduces the processing time from $O(N^2)$ down to $O(N \log_2 N)$. 
    \item For 1-megapixel camera image, FFT algorithm drops the required calculations from 1 trillion down to roughly 20 million, allowing lab computers to extract live spatial frequencies and phase maps from interference patterns instantaneously.
\end{itemize}
\newline\linebreak
\textbf{Physical Fourier Transform}
\begin{itemize}
    \item Imagine a perfectly flat, wide laser beam(plane wave) hitting a spherical lens. Because it is flat and traveling perfectly $\parallel$ optical axis, the lens focuses all of it to a tiny, intense focal point.
    \item In Fourier terms, a flat plane wave has zero variation across its surface - spatial frequency of 0.
    \item The lens maps a spatial frequency of zero to the exact center coordinate(0,0) of the focal plane.
    \item Now, plane wave hits a lens at a slight upward angle($\theta$) - lens still focuses it to a tight point, but because of the angle, that focal point is shifted downward, off-center.
    \item The steeper the angle of the incoming light(higher the spatial frequency), the further away from the center it focuses.
    \item Golden Rule of Fourier Optics - At the exact focal plane of a lens, the physical distance from the center axis is directly proportional to the spatial frequency($k$) of the incoming light.
    $$x_{focal} \propto f \cdot k$$
    The focal plane is literally the 2D Fourier Transform of laser beam.
\end{itemize}
\textbf{Application - Spatial Filtering}
\begin{itemize}
    \item When laser beam travels across the table, it picks up noise. Dust on the mirrors, microscopic scratches on lenses, and diffraction from irises create high freq ripples/halos on otherwise perfect Gaussian beam.
    \item Focusing a dirty beam into a plasma target creates a messy, low intensity focal spot. So beam is cleaned using spatial filter.
    \begin{enumerate}
        \item \textbf{Transform}: Pass dirty beam through lens. Smooth Gaussian part of beam(low spatial frequency) focuses to a tiny, intense point exactly in the center; sharp, jagged noise from the dust(high spatial frequency) is scattered at wider angles, so it focuses into a faint halo outside that central point.
        \item \textbf{Filter}: Place a microscopic pinhole(often $20-50 \mu m$ wide) exactly at the focal plane, dead center.
        \item \textbf{Cut}: Pinhole physically blocks the high freq halo; acts as a low pass filter in the spatial frequency domain.
        \item \textbf{Inverse Transform}: Place a 2nd lens one focal length after the pinhole - performs an Inverse Fourier Transform, taking the light from the frequency domain back to the spatial domain. The beam emerges perfectly smooth and clean.
    \end{enumerate}
\end{itemize}
\hrule 
`,
  },
  {
    id: "15",
    title: "Beam Expansion",
    content: String.raw`\subsection*{Beam Expansion}
\textbf{Why}
\begin{itemize}
    \item \textbf{Intensity Management(avoiding damage)} - Astrella outputs roughly 7mJ in 35fs; if that energy is compressed into a beam that is only 5mm wide, the peak intensity is enough to melt dielectric coatings or crack vacuum windows via self-focusing.
    \item By expanding the beam diameter by a factor of 5, can increase the area by a factor of 25 - intensity drops by a factor of 25, making the beam safe to route across the table.
    \item \textbf{The Diffraction Limit} - directly connects to Fourier Transform; physical size of the beam on mirror(the spatial domain) dictates the angles it can take when focusing(the spatial frequency domain).
    \item The formula for the focused beam waist ($w_0$) is:
    $$w_0 = \frac{2\lambda f}{\pi D}$$
    A narrow(small D) input beam gives weak focal spot. To get the tightest possible spot to ignite a plasma($w_0$ gets smaller) - must fill the entire aperture of your focusing OAP(large D).
    \item \textbf{Collimation (Reducing Divergence)} - when expanded, the magnification factor($M = D_{out} / D_{in}$) directly reduces this spreading. If beam is expanded $5\times$, the divergence angle($\theta$) shrinks by a factor of 5, keeping the beam tight and parallel over the long distance to the vacuum chamber.
\end{itemize}
\textbf{How}
\begin{itemize}
    \item \textbf{Galilean - UF standard} - use a negative/concave input lens and a positive/convex output lens; compact, lighter, and avoids an internal focal point; preferred choice for UF lasers to prevent air breakdown or optical damage.
    \item $\to$ diverges/expands $\to$ collimation.
    \item \textbf{Keplerian} - use 2 positive/convex lenses with an internal focal point between them; offer higher expansion ratios and allow for spatial filtering, the concentrated energy at the focus makes them less suitable for high power applications.
    \item $\to$ converge to focus then naturally diverge $\to$ collimation.
\end{itemize}
\hrule
`,
  },
  {
    id: "16",
    title: "Laser Beam c/s, Profiles and Corrections",
    content: String.raw`\subsection*{Laser Beam c/s and Profiles}
TEM Mode = Laser beam c/s
\newline
Dictates exactly how photon energy is distributed in the x-y plane perpendicular to the direction the light is traveling.
\newline
Shape of scorch mark by burning a piece of burn paper in front of a laser, tells exactly what spatial mode the laser is operating in.
\newline\linebreak
\textbf{1. Gaussian - TEM$_{00}$}
\begin{itemize}
    \item Perfectly circular, symmetrical bell curve; intensity is highest at center and smoothly drops off toward the edges following the function
    $$I(r) = I_0 e^{-2r^2/w^2}$$
    \item Fundamental, lowest-order eigenmode of a stable optical cavity; If light is trapped bouncing back and forth between 2 spherical mirrors, the boundary conditions of the mirrors naturally force the light to adopt a Gaussian shape because it \textbf{suffers the least amount of diffraction loss at the edges}.
    \item Only spatial profile that is mathematically immune to the Fourier transform; a lens performs a spatial Fourier transform - but If Gaussian beam is shot through a lens, the focused spot on the other side is still a perfect Gaussian. It gives the tightest possible focal spot without any diffractive ringing.
    \item Applications - LPI, pushing maximum peak power into a target, coupling light into single-mode optical fibers,...
\end{itemize}
\textbf{Flat Top Beam}
\begin{itemize}
    \item Intensity is completely uniform across the entire circular(or rectangular) area, and then drops off a cliff to zero at the edges.
    \item Not naturally generated in any laser cavity. Gaussian beam is physically reshaped to get this.
    \item Applications - Semiconductor wafer annealing, laser eye surgery, laser ablation,...
    \item If a Gaussian beam is used to drill a hole in metal, the hole will be V-shaped because the center burns deeper than the edges; A flat-top beam drills a perfectly flat, cylindrical hole.
\end{itemize}
\textbf{Rectangular, Elliptical Beams}
\begin{itemize}
    \item Shape depends on gain medium. Standard SC laser diodes(cheap laser pointers, pump sources for bigger lasers) have long, flat, rectangular light emitting regions.
    \item Because of the Fourier limit, the axis that is physically narrowest at the diode face will diffract and spread out the fastest in the air. As the beam travels, it becomes a wildly diverging elliptical oval.
    \item Applications - unnecessary beam, no real applications.
\end{itemize}
\textbf{Donut Mode - Laguerre-Gaussian/Vortex)}
\begin{itemize}
    \item Bright ring of intensity with a perfect, pitch black node of absolute zero intensity in the dead center.
    \item Beam carries Orbital Angular Momentum(OAM) - while standard Gaussian beam has flat, parallel wavefronts, Vortex beam's wavefront twists as it travels through space. 
    \item Because the phase is spinning around the center, the phase is mathematically undefined exactly on the axis, forcing the amplitude to physically drop to zero. 
    \item Generate using Spiral Phase Plates(a piece of glass shaped like a spiral staircase) or SLMs.
    \item Applications - Optical tweezers(trapping microscopic particles inside the dark central minimum),...
\end{itemize}
\textbf{Correction}
\begin{enumerate}
    \item \textbf{Correcting Rectangular/Elliptical Beam}
    \begin{itemize}
        \item Usually faced in SC laser diodes because diode's light emitting region is microscopic rectangular slit and because of Fourier Limit, diffracts unusually.
        \item Solution - \textbf{Cyclindrical lens}: has curvature in only one dimension; acts as a lens on the x-axis, but acts like a flat window on the y-axis; by placing a highly curved cylindrical lens close to the diode to grab and collimate the rapidly expanding fast axis, and a second, weaker cylindrical lens further down the table to collimate the slow axis, can independently control the 2 dimensions, squishing the rectangular beam into a perfect, collimated circle.
        \item Solution - \textbf{Anamorphic Prism Pairs}: Instead of lenses, pass the elliptical beam through 2 triangular glass prisms; by tilting the prisms at specific angles, beam is geometrically stretched in exactly 1D as it refracts through the glass; literally stretching the short side of the rectangle until it matches the long side, creating a circular beam. 
    \end{itemize}
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{rec_circ.png}
    \end{figure}
    \item \textbf{Correction Flat-Top Beam}
    \begin{itemize}
        \item Unlike Gaussian, flat-top beam immediately begins to diffract; sharp outer edges start to ripple, and the flat center begins to spike and sag. 
        \item \textbf{Recover clean Gaussian}: pass the degraded beam through a Spatial Filter; only the smooth, low freq Gaussian core survives the pinhole.
        \item \textbf{Reconstruct flat-top}: flat-top profile degrades as it travels, so optical engineers route a stable Gaussian beam all the way across the optical table, and place the beam shaper(the diffractive optic or Pi-Shaper) as the very last component before the focusing lens to get rectangle profile.
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "17",
    title: "Photodetectors - Photodiodes, CCD/CMOS, PMT, APD, UF Streak",
    content: String.raw`\subsection*{Photodetectors - Photodiodes, CCD/CMOS, PMT, APD, UF Streak}
Photodetectors: Convert photons to electrons/current, i.e., measurable signal - PE effect.
\textbf{Photodiode}
\begin{itemize}
    \item Used to know when a pulse arrived or its total raw energy, but don't care about its spatial shape.
    \item SC p-n junction operated in reverse bias; apply a voltage across the chip to create a thick depletion region(internal electric field) where no free charges exist.
    \item When a laser photon hits this depletion region, it creates an electron-hole pair; strong E instantly rips the electron and hole in opposite directions before they can recombine, creating a sudden spike of electrical current that shoots down the BNC cable to the oscilloscope.
    \item Fast photodiode(to see a clean, sharp rising edge on an oscilloscope), must have small physical area. 
    \item The junction acts as a capacitor ($C = \frac{\epsilon A}{d}$) - large area(A) creates high capacitance, which acts like an electronic shock absorber, smoothing out and slowing down your signal. 
    \item 10GHz photodiode is so fast it can resolve ps features, but its active area is practically microscopic, making it incredibly frustrating to align in the dark.
\end{itemize}
\textbf{CCD and CMOS Cameras}
\begin{itemize}
    \item Used when needed to know the spatial profile(burn spots, interference fringes, or shadowgraphs).
    \item 2D grid of millions of microscopic photodiodes(pixels).
    \item Instead of immediately sweeping the electrons away to create a live current, the camera applies a small voltage to create a potential well at each pixel. 
    \item When fs probe pulse flashes, the photons knock electrons free, and they get trapped in the well. When the camera reads out, an ADC counts the exact number of electrons in each pixel and assigns a grayscale value(eg: 0-65,535 for a 16-bit camera).
    \item Blooming \& Saturation - A pixel has a finite Full Well Capacity(eg: 20k electrons); if incoming beam is not attenuated and some 50k photoelectrons fall into a single pixel, the well overflows; electrons physically spill over into the adjacent pixels. 
    \item On screen, the tightly focused laser spot will look like a massive, glowing, smeared-out cross or a giant white blob ruining spatial measurements - Blooming.
\end{itemize}
\textbf{Photomultiplier Tubes(PMT) \& APD - Amplifiers}
\begin{itemize}
    \item While observing Thomson scattering or looking at weak plasma fluorescence, we get only 10-20 photons hitting your detector. A standard camera/photodiode cannot see this; it will be buried in electronic thermal noise.
    \item PMT operates in a vacuum - single photon hits a photocathode, ejecting exactly one electron; that electron is accelerated by a high voltage(1000V) into a metal plate(dynode); it hits so hard that it knocks 5 secondary electrons loose;  those 5 are accelerated into the next plate, knocking 25 loose, then 125, then 625.
    \item Single photon cascade creates an avalanche of a million electrons, yielding a massive, easily measurable voltage spike.
    \item APDs do the exact same thing, but entirely inside a solid state Si chip using internal high voltage breakdown.
\end{itemize}
\textbf{Streak Camera - UF Domain}
\begin{itemize}
    \item Standard electronics(fast photodiode + oscilloscope) max out around 10-50ps. Cannot actively watch the temporal evolution of a plasma over range of 5ps.
    \item Streak camera completely bypasses the electronic speed limit by mapping time into space.
    \item UF light pulse hits a photocathode, converting the photon pulse into an identical flying cloud of electrons. As this electron cloud flies down a vacuum tube, it passes between 2 deflection plates.
    \item Rapidly increasing voltage is applied across those plates while the cloud is passing through - electrons at the very front of the cloud(earliest time) experience a low voltage and hit the bottom of a phosphor screen; electrons at the back of the cloud(latest time) experience a high voltage and are deflected to the top of the screen.
    \item By looking at the vertical smear(streak) on phosphor screen, can measure temporal events down to 100fs.
\end{itemize}
\hrule
`,
  },
  {
    id: "18",
    title: "Fringes",
    content: String.raw`\subsection*{Fringes - fringe shift, traveling fringe pattern, fringe width, number of fringes, etc.,}
Fringes are visual, spatial representation of phase difference.
\newline\linebreak
\textbf{Fringe Width, Number of Fringes}
\begin{itemize}
    \item Physical distance b/w 2 bright fringes on camera is determined by the angle($\theta$) at which the 2 beams cross.
    \item For small angles, the fringe width $\Lambda$ is inversely proportional to the crossing angle:
    $$\Lambda \approx \frac{\lambda}{\theta}$$
    \item If beams cross at a very steep, wide angle(large $\theta$), $\Lambda$ is small; fringes will be packed so tightly together they might be smaller than a single pixel on CCD camera, washing out into a gray blur.
    \item Number of fringes - total number of fringes is the width of beam(D) divided by the fringe width($\Lambda$). 
    \item Eg: To get exactly 10 thick, highly visible fringes across 10mm beam, tilt the mirror in the interferometer to make the crossing angle incredibly shallow(almost perfectly collinear).
\end{itemize}
\textbf{Fringe Shift - $\Delta\phi$}
\begin{itemize}
    \item Split a probe beam in 2; reference arm travels through empty vacuum, other arm travels through the plasma; they recombine at the camera to form straight, parallel fringes.
    \item Plasma is full of free electrons; gives it a refractive index(n) that is less than 1; phase velocity of light inside a plasma is actually faster than the speed of light in a vacuum.
    \item Beam that travels through the plasma arrives at the camera with its phase slightly advanced compared to the reference beam. This phase delay($\Delta \phi$) physically pushes the bright and dark peaks sideways on the camera sensor.
    \item A straight fringe will suddenly hook or bulge right where the plasma is. By counting exactly how many fractions of a fringe it shifted ($\Delta N = \Delta \phi / 2\pi$), computer can mathematically work backward(using an Abel inversion) to tell the exact 3D density of the plasma.
\end{itemize}
\textbf{Traveling Fringes - Heterodyne Interference}
\begin{itemize}
    \item Normally, fringes are perfectly stationary on camera screen; because both beams came from the same laser - have the same frequency.
    \item Phase difference between them depends only on their spatial paths, not on time. But, if freq of any 1 beam is slightly shifted(eg: by bouncing it off a rapidly moving mirror which causes a Doppler shift, or by passing it through an Acousto-Optic Modulator), the frequencies are no longer equal.
    \item Phase difference is now $\Delta \phi(t) = (\omega_1 - \omega_2)t$; it is constantly growing over time. 
    \item The constructive and destructive peaks continuously slide past each other. On camera, the fringes will look like they are continuously flowing or traveling sideways across the beam profile like a waterfall.
\end{itemize}
\hrule
`,
  },
  {
    id: "19",
    title: "Femtometer™",
    content: String.raw`\subsection*{Femtometer™ Few-Cycle Pulse Autocorrelators}
Commercially built by Femtolasers, now part of Spectra-Physics/MKS to measure pulses so short that it barely has any waves inside.
\newline
For a 35fs pulse (which contains about 13 full optical cycles of 800nm light), losing the phase is annoying, but acceptable. But, if pulse is compressed to 5fs, that pulse is less than 2 optical cycles long; basically a single spike of an E; phase underneath the envelope(CEP) completely dictates the peak electric field. 
\newline
Standard intensity autocorrelator will fail completely here - must use an Interferometric Autocorrelator.
\newline\linebreak
\textbf{Setup}
\begin{itemize}
    \item In standard autocorrelator, 2 beams cross non-collinearly inside BBO crystal generating 2nd harmonic down the middle.
    \item In Femtometer, system is like strict Michelson - 2 beams recombine collinearly.
    \item Because they have same spatial axis, electric fields physically add together before SHG - 
    $$E_{total}(t, \tau) = E_1(t) + E_2(t - \tau)$$
    \item Detector measure time-integrated intensity of SHG, which is $\propto$ E$_{total}^4$ - 
    $$I_{SHG}(\tau) \propto \int|(E_1(t) + E_2(t-\tau))^2|^2 dt$$
\end{itemize}
\textbf{8:1 Ratio}
\begin{itemize}
    \item Expanding the integral gives highly complex trace on screen - not smooth bell curve. It is wildly oscillating wave(\textbf{fringes}) trapped in larger envelope.
    \item Most critical diagnostic of autocorrelator is checking extreme limits - 
    \begin{itemize}
        \item Background($\tau=\infty$) - 2 pulses arrive at completely different times; do not overlap; BBO crystal sees pulse 1 and then 2; intensity is just $I_1^2+I_2^2$
        \item Peak($\tau=0$) - 2 pulses arrive at exact same fs perfectly in phase; electric fields add coherently($E_1+E_2=E_{total}$); BBO crystal squares the field so peak intensity is $E_{total}^2$; final measured SHG intensity is $(E_{total}^2)^2$
    \end{itemize}
    \item Ratio of peak-background simplifies to 8:1.
    \item If Femtometer trace on computer does not perfectly hit an 8:1 ratio; alignment is wrong, beams are clipping, or stage is jittering.
\end{itemize}
\hrule
`,
  },
  {
    id: "20",
    title: "Camera With/Without Lens",
    content: String.raw`\subsection*{Camera With/Without Lens}
Whether we use a lens in front of camera entirely depends on what the light is doing before it reaches the sensor.
\newline
In a laser lab - bare sensor(no lens) is used to record light that is already highly structured and directional; lens is added to record light that is scattering in all directions or to map a specific, distant physical location onto camera chip.
\newline\linebreak
\textbf{Without Lens - Bare Sensor}
\begin{itemize}
    \item Without lens, camera simply acts as an electronic piece of graph paper - it records the exact intensity of the light hitting that specific (x,y) coordinate in space.
    \item App-I: Laser Beam Profiling(Near-Field) - To know if laser beam is a perfect Gaussian or messy oval; beam is heavily attenuated(using wedges, ND filters) and fired directly onto the bare CCD chip; camera captures the exact c/s of the laser beam at that exact point in space.
    \item App-II: Collimated Shadowgraphy - Shine a wide, collimated probe beam across a plasma, the plasma will refract some of the light; place a bare camera sensor directly behind the plasma - the unrefracted light hits the sensor, while the refracted light misses it; casts a direct shadow of the plasma onto the sensor.
    \item Diffraction Limit - If sensor is placed too far away from the plasma, the shadow doesn't stay sharp; because of diffraction, the sharp edges of the shadow will blur, create ripples, and spread out as the light travels through the air toward the camera.
\end{itemize}
\textbf{With Lens - Imaging Relay}
\begin{itemize}
    \item Lens in front of camera, fundamentally changes the physics - camera is no longer recording what the light looks like at the sensor's physical location; it is recording an optical reconstruction of a distant object plane.
    \item App-III: Resolving Fine Details(Magnification) -  while taking a shadowgraph of plasma, but plasma is only $100 \mu m$ wide, a bare sensor will only register a tiny speck; lens uses the Thin Lens Equation($1/f = 1/d_o + 1/d_i$) to project that shadow onto the sensor; by moving the lens closer to the plasma($d_o$) and further from the camera($d_i$), can magnify($M = d_i/d_o$) plasma to completely fill the small(~mm) camera chip.
    \item App-II: Capturing Scattered Light(Emission): Plasma glows when formed; this self-emission is incoherent — the photons radiate outward in every possible direction(a full $4\pi$ solid angle); a bare sensor near a glowing plasma, just catches a uniform, blurry wash of light, no shape; with lens, the curved glass catches all the diverging rays of light and physically forces them to bend back together, reconverging on the camera sensor to form a sharp, distinct picture of the plasma channel.
\end{itemize}
\hrule
`,
  },
  {
    id: "21",
    title: "Pinhole Camera",
    content: String.raw`\subsection*{Pinhole Camera}
Placing a microscopic pinhole in front of a bare camera sensor transforms it into the oldest imaging device - Pinhole Camera.
In an UF laser lab, this is an absolutely essential diagnostic tool for imaging things that physically cannot be imaged by glass lenses.
\newline\linebreak
\textbf{Pinhole Image Formation}
\begin{itemize}
    \item When imaging glowing plasma using bare sensor, light from the top of the plasma hits the entire sensor, and light from the bottom hits the entire sensor. They overlap, resulting in a featureless, blurry wash.
    \item Pinhole acts as a brutal angular filter - it physically blocks 99.99\% of the scattered light and only allows a single, perfectly straight pencil of light from the top of the plasma to pass through and hit the bottom of the sensor. Light from the bottom of the plasma passes through and hits the top of the sensor.
    \item Perfectly maps specific spatial coordinates of the object to specific spatial coordinates on the CCD chip, generating a sharp, inverted image without using a single piece of curved glass.
\end{itemize}
\textbf{Why used inspite of having lenses?}
\begin{itemize}
    \item \textbf{XUV Imaging(primary use case)} -  Focusing 200GW Astrella pulse onto a solid metal target creates an overdense plasma that emits X-rays; standard optical lenses are completely opaque to X-rays - acts like a brick wall; also X-rays cannot easily be refracted -  cannot manufacture an X-ray lens.
    \item Pinhole is drilled into a piece of lead or tungsten in front of an X-ray CCD camera to take picture of the plasma's X-ray emission profile.
    \item \textbf{Infinite depth of field} - Because a pinhole does not rely on refraction or Thin Lens Equation, it does not have a focal plane; rays simply travel in straight lines whether an object is 10mm or 10m away, the rays; everything in the vacuum chamber(plasma, target mount, back wall) will be simultaneously in focus.
    \item \textbf{Extreme geometric attenuation} - Because the pinhole rejects almost all the off axis light, it acts as a massive attenuator, ensuring sensitive CCD is not blinded by the intense broadband flash of the plasma.
\end{itemize}
\textbf{Trade Off}
\begin{itemize}
    \item Hardest part of building a pinhole camera is choosing the hole size, because of - 
    \begin{enumerate}
        \item Geometric Blur(large pinhole): If the hole is wide (~$500\mu m$), a single point of light on plasma doesn't map to a single pixel on the sensor; it maps to a $500 \mu m$ wide circle - image becomes incredibly blurry.
        \item Diffraction Blur(small pinhole): When a wave is forced through an impossibly tight spatial aperture, it diffracts violently; small hole causes the light waves to bend and fan outward, creating a massive, smeared-out Airy disk on your sensor. 
        \end{enumerate}
        \item To get the sharpest possible image, find the exact mathematical focal point where geometric blur perfectly crosses diffraction blur - given by Lord Rayleigh’s optimal pinhole equation:
        $$d_{opt} = 1.9 \sqrt{f \lambda}$$
        where $d\to\ $ pinhole dia; $f\to\ $ distance from pinhole to the sensor.
\end{itemize}
\hrule
`,
  },
  {
    id: "22",
    title: "Ti:Sapphire Laser",
    content: String.raw`\subsection*{Ti:Sapphire Laser}
Until the invention of the Ti-doped Sapphire crystal, fs pulses were incredibly difficult to generate and completely impossible to amplify to high energies.
\newline\linebreak
\textbf{Gain Medium}
\begin{itemize}
    \item Sapphire($Al_2O_3$) crystal where small fraction of Al atoms are replaced by $Ti^{3+}$ ions.
    \item Pure sapphire has incredibly high thermal conductivity -  when pumped with massive amounts of power, it doesn't melt, shatter, or distort easily.
    \item Pump - $Ti^{3+}$ ions heavily absorb green light; Therefore, a Ti:Sapphire laser is always pumped by a secondary green laser(532nm Nd:YAG or Argon-ion laser).
    \item Bandwidth - When $Ti^{3+}$ fluoresce and emit light, they do not emit a single sharp color but emit a massive, broad spectrum of NIR light stretching from roughly 650nm to 1100nm(peaking around 800nm).
    \item Fourier Limit -the only mathematical way to create a pulse that is incredibly short in time($\Delta t$) is to build it out of a massive bandwidth of frequencies($\Delta \nu$)
    \item Because Ti:Sapphire has the broadest emission bandwidth of any conventional laser crystal, it is the only crystal capable of supporting pulses down to < 5fs.
\end{itemize}
\textbf{Pulse Generation - Kerr Lens Mode Locking(KLM)}
\begin{itemize}
    \item Just because a crystal has a broad bandwidth doesn't mean it automatically output fs pulses - normally, it still outputs a CW beam; To force it to pulse, the oscillator relies on a non-linear Optical Kerr Effect.
    \item At extreme intensities, the refractive index of sapphire physically changes. Intense center of the laser beam causes the crystal to act like a positive, converging lens.
    \item Mechanism - Inside the oscillator cavity, there are billions of random, small noise spikes of light - 1 random spike will naturally be slightly more intense than the rest.
    \item Self-Focusing - when the intense spike passes through the Ti:Sapphire crystal, Kerr effect kicks in - crystal turns into a temporary lens and tightly focuses that specific spike of light; CW wave is not focused.
    \item Slit - small metal slit(aperture) is placed inside the cavity - tight, intensely focused spike passes perfectly through the slit; wide CW light hits the metal walls and is destroyed.
    \item Result - to not lose energy laser crams all its energy to the slit leading to oscillation of single, highly intense spike; laser has been mode-locked.
\end{itemize}
\textbf{Amplification - CPA}
\begin{itemize}
    \item In case of Astrella, oscillator makes the 35fs pulse, but the energy is very small(~nJ); need around 7mJ to create plasma.
    \item Simply routing a 35fs pulse into a large Ti:Sapphire amplifier crystal and pumping will instantly exceed the damage threshold of sapphire - crystal will blow up.
    \item Stretch(Chirp) - Before amplifying, the 35fs pulse is sent into a pair of diffraction gratings; gratings force the red frequencies to travel a shorter path than the blue frequencies; this stretches the pulse out to hundreds of ps; because the energy is now spread out over a long time, the peak intensity drops by a factor of 10,000.
    \item Amplify - Long, low intensity pulse is routed into a massive Ti:Sapphire regenerative amplifier; crystal safely amplifies the energy to 7mJ.
    \item Compress - Amplified pulse is sent into a 2nd set of gratings that do the exact opposite; red light is delayed, blue light catches up, slamming all the colors back together to perfectly reconstruct the 35fs pulse, now with very high power.
\end{itemize}
\hrule
`,
  },
  {
    id: "23",
    title: "BBO Crystal - 2nd Harmonic Generation",
    content: String.raw`\subsection*{BBO Crystal - 2nd Harmonic Generation}
Beta-Barium Borate is predominantly used in non-linear optics - why?
\newline
But, 2nd harmonic won't be generated by just shooting a laser through a piece of BBO; have to actively fight the physics of optical dispersion to make it work.
\newline\linebreak
\textbf{Non-linear Physics - $\chi^{(2)}$}
\begin{itemize}
    \item Normally, when light passes through a dielectric material like glass, the electrons oscillate linearly with the electric field.
    \item But BBO is a non-centro-symmetric crystal - its molecular lattice lacks inversion symmetry. 
    \item When BBO crystal is hit with high intensity electric field, the electrons are pulled harder in one direction than the other; oscillation becomes distorted(nonlinear).
    \item Polarization of the material responds according to $P = \epsilon_0 (\chi^{(1)}E + \chi^{(2)}E^2 + ...)$.
    \item $\chi^{(2)}$ term - because electric field is squared($E^2$), the crystal takes two incoming photons of frequency $\omega$, destroys them, and instantaneously creates a single new photon with exactly twice the energy and frequency $2\omega$.
\end{itemize}
\textbf{$\omega\ \to\ 2\omega$}
\begin{itemize}
    \item To understand this, look at what the laser's electric field is actually doing to the electrons inside the BBO crystal lattice.
    \item Imagine an electron in standard glass; If a light wave hits it, the electric field pushes the electron up, then pulls it down; It swings smoothly like a pendulum; Because it swings at the exact frequency of the incoming light($\omega$), it re-radiates light at that exact same frequency($\omega$).
    \item Now imagine an electron inside BBO; BBO crystal lattice is asymmetrical; Electron sits in a lopsided/leaning potential well.
    \item Asymmetric swing -  when hihg power laser electric field pushes the electron up, it moves easily; But when the field pulls the electron down, the electron hits a rigid wall of neighboring atoms.
    \item Overtone - because the electron is violently slamming into this wall on every cycle, its physical motion is no longer a smooth sine wave; It becomes distorted; In Fourier terms, any distorted wave is made up of a fundamental frequency($\omega$) plus a second harmonic overtone($2\omega$).
    \item New wave - because the electron is physically vibrating at $2\omega$, it acts as a tiny antenna and radiates a brand new EM wave at $2\omega$.
    \item Conservation of energy - to radiate a $2\omega$ photon, the electron must absorb exactly that amount of energy from the pump beam; Therefore, it absorbs 2 $\omega$ photons, combines their energy, and emits one blue photon.
    \item As the 800nm($\omega$, red) pulse travels through the crystal, it acts like a snowplow, constantly generating new blue waves at every single $\mu m$.
    \item For the final blue beam to be bright, the blue wave generated at the front of the crystal must perfectly overlap with the blue wave generated at the back of the crystal.
    \item If they overlap perfectly, the amplitudes add($1+1 = 2$), and the intensity squares($2^2 = 4$) - constructive interference exploding.
    \item Only problem - dispersion; Blue light naturally travels slower through glass than red light; so, the blue wave generated at the front of the crystal gets left behind; By the time the red pulse reaches the back of the crystal, the new blue wave it generates is completely out of sync with the old blue wave - they undergo destructive interference, and the intensity drops back to zero.
\end{itemize}
\textbf{Phase-Matching Problem}
\begin{itemize}
    \item Because of dispersion, $2\omega$ beam travels slower through glass and crystals than $\omega$ beam does($n_{2\omega} > n_{\omega}$).
    \item As the $\omega$ pump beam travels through the crystal generating 2nd harmonic, that newly generated light lags behind the pump beam.
    \item Within a few $\mu m$, newly generated 2nd harmonic beam falls completely out of phase with the 2nd harmonic beam generated slightly earlier - They destructively interfere, and the SHG process completely kills itself. 
    \item Must perfectly match the velocities of the 2 colors so they stay in phase to get any usable SHG light out - Phase Matching.
\end{itemize}
\textbf{Birefringence Solution}
\begin{itemize}
    \item SHG is always slower than main freq beam.
    \item But BBO is birefringent, meaning its refractive index changes depending on the polarization and the angle at which the light travels through the lattice.
    \item \textbf{Type I Phase Matching} - send 800nm($\omega$) beam in as o-ray wave; crystal naturally generates the 400nm($2\omega$) blue light as e-ray wave, polarized at exactly 90 degrees to the pump beam.
    \item \textbf{Angle Tuning} - because the 400nm light is an e-ray, its refractive index physically changes as the crystal is tilted.
    \item Mount the BBO crystal on a high precision rotation stage; as crystal is gently tilted relative to the incoming laser beam, the index for the 400nm(blue light) drops.
    \item At exact specific angle($\theta \approx 29.2^\circ$ for 800nm in BBO) the index of the blue e-ray perfectly matches the index of the red o-ray; 2 waves travel at the exact same speed, constructive interference explodes, and blue beam emerges from the crystal.
\end{itemize}
\textbf{Ultrafast Penalty - Group Velocity Mismatch}
\begin{itemize}
    \item Cannot use a thick BBO crystal to measure a 5fs pulse, because of Group Velocity Mismatch(GVM).
    \item Phase matching only matches the phase velocity; even when perfectly phase-matched, the 400nm blue pulse travels slower than the 800nm red pulse.
    \item If using a thick BBO crystal(2mm thick), the 800nm pulse will physically outrun the 400nm pulse it is creating; blue pulse gets smeared out and stretched in time.
    \item To preserve a 35fs pulse duration, use an incredibly thin BBO crystal(often $50 \mu m$ or $100 \mu m$ thick); sacrifice conversion efficiency(get less blue light) to maintain perfect temporal resolution.
\end{itemize}
\hrule
`,
  },
  {
    id: "24",
    title: "FFT(Fast Fourier Transform) Algorithm",
    content: String.raw`\subsection*{FFT(Fast Fourier Transform) Algorithm}
Mathematically translates a signal from original domain(time/space) into the frequency domain, breaking down complex, messy data into pure constituent sine and cosine waves. 
\newline
In case of below image, FFT is being used to separate high freq interference fringes from the low freq background laser profile.
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{1.png}
\end{figure}
\textbf{Raw data - Spatial domain}
\newline
Looking at the cropped fringes and the corresponding 1D Fringe Profile - raw signal is a composite of 2 distinct physical features:
\begin{itemize}
    \item Broad, slowly varying intensity envelope representing the overall spatial profile of the laser beam.
    \item Superimposed on top of that is a rapidly oscillating sine wave representing the interference fringes.
\end{itemize}
\textbf{FFT output - Freq domain}
\newline
When FFT algorithm processes spatial data, it maps it into the 2D FFT(Spatial Frequencies) and 1D Spatial Frequency Profile plots. The algorithm physically separates the slow changing background from the fast changing fringes along an axis of spatial frequency.
\begin{itemize}
    \item Central Peak(DC Component) - Massive spike perfectly in the center of the plots represents a spatial frequency of zero(or near-zero); corresponds to the wide Gaussian beam envelope and any flat background illumination. 
    \item It changes very slowly across the pixels, so it lives at the lowest frequency coordinate.
    \item Side Lobes(Fringe Carrier Freq) - 2 distinct, symmetrical peaks represent the actual interference fringes; horizontal distance from the center to these peaks mathematically dictates the spatial frequency(how many pixels wide a single fringe is). 
    \item Because the raw fringes are vertical lines, the frequency components extend strictly along the horizontal axis in the 2D FFT.  
\end{itemize}
\textbf{How Transformation Occurs?}
\newline
FFT translates the physical cropped fringes into freq plots by treating the image strictly as a grid of numbers and systematically searching it for repeating patterns.
\begin{enumerate}
    \item \textbf{Digitizing the Spatial Domain}
    \begin{itemize}
        \item When the processing script reads cropped fringes image, the computer does not see a picture; it sees a 2D matrix of pixel intensity values, where black is near zero and pure white hits maximum intensity.
        \item 1D Fringe Profile plot shows exactly what a single horizontal row of this matrix looks like - flat baseline of near zero values that spikes up and down as it crosses the bright and dark vertical fringes.
    \end{itemize}
    \item \textbf{Mathematical Probing - 2D FFT}
    \begin{itemize}
        \item To build 2D FFT heatmap, the algorithm mathematically compares raw image matrix against thousands of test matrices - Test matrices are pure, perfect 2D sine waves(essentially mathematically generated black-and-white gratings) of different spacings and angles.
        \item Algorithm multiplies raw image by a test grating pixel-by-pixel and adds up the total sum.
        \item If it tests a flat, non-repeating gray screen(0  freq), it perfectly matches the overall average brightness of beam - resulting sum is big, which the algorithm plots as the bright horizontal streak perfectly in the center of the 2D FFT plot.
        \item If it tests a grating with perfectly vertical stripes that exactly match the physical spacing of laser fringes - bright peaks of the test wave perfectly align with the bright peaks of data; this big constructive sum is plotted as the distinct, bright side-lobes located horizontally away from the center.
        \item If the test grating is tilted/horizontal/has the wrong spacing - bright and dark spots multiply against each other and cancel out to near zero; These failed matches become the dark, purple background in the 2D plot.
    \end{itemize}
    \item \textbf{Extracting Freq profile}
    \begin{itemize}
        \item Final 1D Spatial Frequency Profile is just a data extraction step.
        \item Algorithm takes a single horizontal slice directly through the center of the 2D FFT heatmap, converting the color coded 2D matrix into a standard X-Y line graph.
        \item The central DC spike and the 2 symmetrical fringe freq spikes are exactly the same data points as the bright dots in the 2D plot, allowing to mathematically pinpoint the exact pixel index of the carrier frequency.
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "25",
    title: "Spatial Patterns - Diffraction Rings/Interference Patterns,...",
    content: String.raw`\subsection*{Spatial patterns}
Parasitic spatial patterns are physical manifestation of high freq spatial noise(physical objects, thermal gradients, nonlinear material interactions, etc.,) interfering with primary Gaussian beam. If these rings reach experimental vacuum chamber, they will create localized hotspots that can prematurely ionize a target, ruin a probe image, or destroy downstream optics.
\newline\linebreak
\textbf{Diffraction and Interference Patterns}
\begin{itemize}
    \item \textbf{Fresnel Edge Diffraction} - Sharp optical boundary, such as a clipped mirror edge or an undersized iris, acts as a spatial step function; Generates high freq sinc-wave ripples that propagate outward as concentric rings.
    \item \textbf{Holographic Dust Rings} - Microscopic particulates on lens surfaces scatter spherical waves that perfectly interfere with the main plane wave; Creates static, high contrast concentric bullseyes superimposed on the beam.
    \item \textbf{Speckle Patterns} - When coherent light reflects off a microscopically rough surface like a target card, randomized phase delays create a chaotic, granular mosaic of bright and dark microscopic spots.
\end{itemize}
\newline\linebreak
\textbf{UF and Nonlinear Distortions}
\begin{itemize}
    \item \textbf{Spatial Chirp} - In a CPA system, misaligned compressor gratings cause the red and blue frequencies to physically separate in space; Beam looks oval and changes color across its profile.
    \item \textbf{Hotspots and Filamentation} - If peak power exceeds the critical self-focusing threshold in air or glass, Kerr effect causes the beam to spontaneously collapse into intense, localized microscopic filaments.
    \item \textbf{Self-Phase Modulation Rings} - High intensity propagation through thick optical windows induces localized refractive index changes; Breaks the smooth profile into thick, high intensity rings due to extreme phase accumulation.
\end{itemize}
\newline\linebreak
\textbf{Preventions}
\begin{itemize}
    \item \textbf{Oversizing Optics} - Ensure all mirrors, lenses, and viewports possess a clear aperture at least 2.5-3 times larger than the $1/e^2$ beam diameter to eliminate hard-edge diffraction.
    \item \textbf{Spatial Filtering} - Focus the beam through a microscopic pinhole at the Fourier plane to physically block high freq spatial noise, allowing only the fundamental Gaussian mode to pass.
    \item \textbf{B-Integral Management} - Expand the beam diameter prior to routing it through vacuum viewports or thick optics to lower the peak intensity and prevent nonlinear Kerr distortions.
    \item \textbf{Rigorous Metrology} - Use near-field cameras and spatial interferometry to perfectly align compressor gratings and verify the complete elimination of spatial chirp.
\end{itemize}
\hrule
`,
  },
  {
    id: "26",
    title: "2D FFT Plot",
    content: String.raw`\subsection*{2D FFT Plot}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{2d_fft.png}
\end{figure}
2D FFT plot translates a standard photograph from the physical space domain(pixels) into the spatial frequency domain; Heatmap maps exactly how rapidly the brightness oscillates across the original image.
\newline\linebreak
\textbf{Axes - Spatial Freq}
\begin{itemize}
    \item Axes do not represent physical X-Y coordinates.
    \item The exact center of the plot is the origin, representing a spatial frequency of zero.
    \item Horizontal axis represents the horizontal spatial frequency - Moving left/right from the center means looking at patterns that oscillate horizontally(physically look like vertical stripes).
    \item Vertical axis represents the vertical spatial frequency - Moving up/down from the center represents patterns that oscillate vertically(horizontal stripes).
\end{itemize}
\newline\linebreak
\textbf{The DC Center(Zero Freq)}
\begin{itemize}
    \item Bright point directly in the middle represents the zero freq component - physically captures the average overall brightness of the image and the slow-varying, wide Gaussian envelope of main laser beam.
    \item Because the main beam profile changes so slowly across the camera sensor, it does not count as an oscillation, so it sits exactly at the origin.
\end{itemize}
\textbf{The Detected 2D Peaks(Fringes)}
\begin{itemize}
    \item 2 bright symmetrical dots flanking the center represent the actual laser interference fringes.
    \item Because these peaks sit strictly on the horizontal axis, the raw image contains a strong pattern oscillating horizontally, proving physical interference fringes are perfectly vertical.
    \item The physical distance from the center to these peaks dictates the fringe density - If the fringes in raw image were packed closer together(higher freq), these two cyan marks would move further outward away from the center.
    \item There are 2 identical peaks instead of one because the FFT of any real valued image always produces a mathematically symmetric mirror image around the origin.
\end{itemize}
\textbf{The Crosshair Streaks(Edge Artifacts)}
Distinct bright vertical line and a horizontal line forming a cross through the DC center - Boundary artifacts - FFT algorithm assumes the image tiles infinitely.
\newline
Because the physical edges of the camera sensor abruptly cut off the laser profile, that sharp step creates artificial horizontal and vertical high freq noise that bleeds strictly along the axes.
\newline\linebreak
\textbf{Background}
Dark, noisy purple background across the rest of the plot represents randomized spatial frequencies - Captures random phase noise, microscopic dust scattering on optics, and thermal read noise from the camera sensor distributed across all frequencies.
\newline\linebreak
\textbf{Transformation}
\hrule
`,
  },
  {
    id: "27",
    title: "IMPALA Algorithm",
    content: String.raw`\subsection*{IMPALA Algorithm - Iterative Multispectral Phase Analysis for LAsers}
Technique used to measure the spectrally resolved wavefront of an ultrashort laser pulse based on the linear far-field interferometry of multiple beamlets. It eliminates the need for complex spectrometers by extracting wavelength specific phase data directly from far-field intensity measurements.
\newline\linebreak
\textbf{Setup - Pinhole Mask}
\begin{itemize}
    \item Method relies on placing a specialized mask containing a pattern of tiny pinholes directly into the path of the laser beam.
    \item Pinholes break the main laser beam into several smaller beamlets - beamlets pass through the mask and are focused by a standard optical element(like a parabolic mirror or lens), causing them to overlap and physically interfere at the focal plane.
    \item Camera placed at this focal plane captures the resulting polychromatic far-field intensity, which appears as a complex speckle or interference pattern.
\end{itemize}
\textbf{Data Acquisition - Mask Rotation}
\newline
To capture the full spatial profile of the beam, single image is not enough. Process involves physically rotating the pinhole mask to different orientations and capturing the interference pattern at each step.
\newline\linebreak
\textbf{Phase Retrieval and Zernike Extraction}
\begin{itemize}
    \item Once camera captures the interference data across multiple mask rotations, the IMPALA algorithm performs the computational phase retrieval.
    \item In the far-field interference pattern, the physical distance between the interference fringes is dependent on the wavelength.
    \item Allows the algorithm to computationally isolate and resolve specific wavelengths from the raw polychromatic data without a prism or grating.
    \item For each specific wavelength and each mask rotation, the algorithm iteratively calculates the monochromatic wavefront.
    \item Once these individual monochromatic wavefronts are retrieved, the algorithm extracts their Zernike coefficients, providing a standardized mathematical description of the optical aberrations(defocus, astigmatism, coma) present at that specific color.
\end{itemize}
\textbf{Nonlinear Stitching Requirement}
\begin{itemize}
    \item Because IMPALA is strictly a linear measurement of spatial interference, it cannot independently measure the temporal arrival time of the different colors. 
    \item To build a complete 3D space-time map of a fs pulse, IMPALA must be paired with a separate nonlinear spectral phase measurement(FROG/SPIDER).
    \item This external nonlinear data provides the temporal anchor required to correctly stitch the individual monochromatic wavefronts back together into a single, cohesive ultrashort pulse.
\end{itemize}
\hrule
`,
  },
  {
    id: "28",
    title: "Zernike Polynomials",
    content: String.raw`\subsection*{Zernike Polynomials(Coefficients)}
Sequence of continuous mathematical functions that act as the standard building blocks for describing the exact 3D shape of a distorted optical wavefront.
\newline
When a laser beam passes through imperfect lenses, reflects off warped mirrors, or travels through atmospheric turbulence - its flat phase front becomes physically distorted. Zernike coefficients are the numerical weights assigned to these mathematical shapes, telling exactly how much of each specific distortion is present in the beam.
\newline\linebreak
\textbf{Mathematical Foundation - Unit Disk}
\begin{itemize}
    \item Most optical beams and lenses are circular. Zernike polynomials are mathematically designed to be orthogonal over a circular unit disk.
    \item Orthogonality - every single Zernike shape is mathematically independent; Cannot build 1 Zernike shape by adding together a combination of the others.
    \item Basis set - Because they are independent, they form a complete basis set - Just as a Fourier transform breaks a complex 1D wave into simple sine waves, Zernike polynomials break a complex 2D spatial wavefront into a sum of simple, recognizable 3D geometric bowls and saddles.
    \item Coordinates - defined using polar coordinates ($r, \theta$).
\end{itemize}
\textbf{Aberrations Pyramid}
\newline
Polynomials are ordered in a hierarchy, starting from simple macroscopic shapes and moving up to highly complex, microscopic ripples. The Zernike coefficient is simply the amplitude(typically measured in fractions of a wavelength, like $\lambda/4$) of that specific shape.
\begin{itemize}
    \item \textbf{Zero Order(Piston)} - Flat, uniform phase shift across the entire beam; does not change the shape of the focal spot at all.
    \item \textbf{First Order(Tilt)}: Entire wavefront is a flat plane, but it is physically tilted; means beam is pointing in the slightly wrong direction and will miss the center of camera.
    \item \textbf{Second Order} - 
    \begin{itemize}
        \item \textbf{Defocus} - Wavefront is a perfect parabolic bowl; camera is simply sitting slightly in front of or behind the true focal plane.
        \item \textbf{Astigmatism} - saddle shape; beam focuses at different distances for the X and Y axes, usually caused by tilting a spherical lens or mirror. 
    \end{itemize}
    \item \textbf{Third Order(Coma)} - Wavefront has a cubic distortion, causing the focused laser spot to look like a comet with a smudged tail; classic signature of an optical component being aligned off-axis.
    \item \textbf{Fourth Order(Spherical Aberration)} - Wavefront looks like a sombrero; light rays at the outer edge of your beam focus at a different geometric point than the light rays in the exact center, a fundamental flaw of using spherical lenses instead of parabolic ones.
\end{itemize}
\textbf{Why IMPALA uses Zernike Coefficients?}
\begin{itemize}
    \item If IMPALA algorithm just gave a raw 2D array of a million phase values, the data would be useless for alignment.
    \item By projecting that messy phase map onto the Zernike basis set, IMPALA collapses a million pixels down to roughly 15 to 20 numbers(coefficients).
    \item If the software reports a large coefficient for Astigmatism, can immediately understand the physical solution - check if focusing mirror is tilted at an angle too steep relative to incoming beam.
\end{itemize}
\hrule
`,
  },
  {
    id: "29",
    title: "Focal Spot Characterization, Profile Extraction, Gaussian Fitting",
    content: String.raw`\subsection*{Focal Spot Characterization, Profile Extraction, Gaussian Fitting}
Characterizing the focal spot is the definitive method for calculating the absolute peak intensity delivered to target, requiring translating raw camera pixels into a mathematical Gaussian model. 
\newline
This process takes the visual light on sensor and converts it into strict thermodynamic variables.
\newline\linebreak
\textbf{Focal Spot Math}
$$d=\frac{4M^2\lambda f}{\pi D_{in}};\ \omega_0=\frac{\lambda f}{\pi \omega_{in}}$$
While using a microscope objective and collimated beam overfills the lens entrance aperture, the hard edge of the objective clips the beam - no longer focuses as pure Gaussian but as a diffraction limited Airy disk.
\newline
Diffraction limited spot size - $d=1.22\frac{\lambda}{\text{NA}}$
\newline\linebreak
\textbf{Focal Spot Plotting - Pixel to Spatial coordinates}
\begin{itemize}
    \item When bare camera sensor is placed exactly at the focal plane of microscope objective, the camera software outputs a 2D matrix of digital brightness values.
    \item Plotting this data requires taking the known physical size of each pixel on your specific sensor(such as the $1.55 \mu m$ pixel pitch of a modern CMOS chip) and converting the arbitrary pixel index(0, 1, 2...) into a physical spatial axis.
    \item This generates a true scale 2D heatmap or 3D surface plot representing the exact physical geometry of the concentrated light.
\end{itemize}
\textbf{Extracting the Profile - 1D Slice}
\begin{itemize}
    \item A raw 2D array containing millions of pixels is computationally heavy and visually noisy.
    \item To analyze the beam mathematically - reduce its dimensionality -  programmatically locate the absolute brightest pixel in the array(centroid) and extract a single horizontal row of pixels(X-axis) and a single vertical column(Y-axis) intersecting at that exact point. 
    \item This collapses the 2D heatmap into 2 1D line graphs showing intensity versus physical distance from the center.
\end{itemize}
\textbf{Gaussian Fitting - Algorithm}
\begin{itemize}
    \item Lab laser profiles are jagged, contaminated by thermal camera noise, air currents, and optical dust scattering; cannot accurately measure its width by just counting bright pixels. 
    \item Instead, use a computational regression algorithm(typically a least-squares optimizer in Python) to drop a perfect, theoretical Gaussian equation over your raw data:
    $$I(r) = I_0 e^{-2r^2/\omega_0^2}$$
    \item The algorithm iteratively adjusts the theoretical peak height($I_0$) and the theoretical beam radius($\omega_0$) until this perfect mathematical curve smoothly overlaps the noisy data with the lowest possible error.
\end{itemize}
\textbf{Calculations}
\begin{itemize}
    \item The goal of the Gaussian fitting is to mathematically lock down $\omega_0$, which is the exact $1/e^2$ beam waist(the radius where the beam's intensity drops to 13.5\% of the maximum). 
    \item Once $\omega_0$ is accurately measured in $\mu m$, calculate the focal area($A = \pi \omega_0^2 / 2$).
    \item By taking the known energy of pulse and dividing it by the pulse duration and this calculated focal area, can derive the true peak intensity in $W/cm^2$ to predict plasma ionization thresholds.
\end{itemize}
\hrule
`,
  },
  {
    id: "30",
    title: "USAF Resolution Targets",
    content: String.raw`\subsection*{USAF Resolution Targets}
USAF 1951 resolution targets are microscopic rulers made of alternating dark and bright bars. Each pattern has a precise physical size that can be compared against it's size in pixels.
\newline\linebreak
\textbf{Groups and Elements}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{usaf_target.jpeg}
\end{figure}
\begin{itemize}
    \item \textbf{Group(G)} - identifies overall size range of patterns. Higher group numbers = smaller bars.
    \item \textbf{Element(E)} - identifies 1 of 6 progressively smaller patterns within the group.
    \item Each element consists of 2 sets of 3 bars - vertical and horizontal. Both represent same spatial freq, allowing to check resolution in perpendicular directions.
\end{itemize}
\textbf{Line Pair(lp)?}
\begin{itemize}
    \item 1 dark bar + 1 bright bar = 1 lp.
    \item eg: if 1 dark bar is 15.625$\mu$m wide and adjacent bright bar is also 15.625$\mu$m long, then 1lp = 31.25$\mu$m.
    \item Distance from center of 1 dark bar to another is also 1lp - called the \textbf{Period}. 3 dark bars contain 2 complete center-to-center periods.
    \item Real size of 1 lp $\to\ f=2^{G+(E-1)/6}$. Here f: spatial freq(lp/mm)
    \item eg: G5, E1 has f = 32lp/mm $\to$ 32 complete center-to-center periods fit in 1mm; $\therefore$ actual physical period $\to\ P=1/f = \frac{1}{32\times10^{-3}}=31.25\mu m$
\end{itemize}
\textbf{Measurement}
\begin{itemize}
    \item Camera stores brightness at each pixel - dark bar gives low intensity and surrounding bright region gives high intensity.
    \item Camera turns bars into intensity profile - 
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{usaf_measurement.png}
    \end{figure}
    \item Instead of looking at single row of noisy pixels, smooth intensity profiles is produced by averaging many rows parallel to the bars.
    \item eg: 3 dark bar centers are detected at 3 horizontal pixel coordinates : 120px, 301px, 482px; center-to-center periods are calculated as : 
    $$d_{12} = 301-120=181px$$
    $$d_{23}=482-301=181px$$
    $$\text{avg period} = 181px$$
    \item WKT real period = 31.25$\mu$m, calculated lp period = 181px.
    \item \textbf{Calibration factor:}
    $$C=\frac{\text{Real period}}{\text{Measured pixel period}}\ \to\ C=\frac{31.25}{181}=0.17265\mu m/px$$
    \item Any distance in any images taken under exactly same calibrated conditions , at exact same object plane can be converted to real physical distance.
    \item eg: fringe spacing for any interference fringe pattern is 200px; Actual physical fringe spacing is :
    $$\Lambda = 200\times0.17625 = 41.44\mu m$$
    \item \textbf{Optical Magnification:} 
    \begin{itemize}
        \item Magnification compares physical image size on camera sensor with original size of target.
        \item To obtain actual mag. camera's eff. pixel pitch must be known.
        $$M_{act} = \text{eff. pixel pitch}\ /\ \text{C}$$
        \item eg: eff. pixel pitch = 3.45$\mu$m/px; C=0.17625$\mu$m\px; M$_{act}\approx$19.7X
    \end{itemize}
\end{itemize}
\hrule`,
  },

  {
    id: "31",
    title: "Finite Conjugate/Inifinty Corrected Microscope Objectives",
    content: String.raw`\subsection*{Finite Conjugate/Inifinty Corrected Microscope Objectives}
Difference is the geometric path of light rays exiting the rear aperture of objectives - dictates how modular/flexible optical setup can be.
\newline\linebreak
\textbf{Finite Conjugate Objective - Fixed Path}
\begin{itemize}
    \item Designed to project a focused image at an exact, fixed distance.
    \item Ray Geometry - when a point source is placed at the focal point, light exiting the rear of the objective is actively converging at focus.
    \item Limitation - Because light is converging, optical path is rigid. Introduction of thick piece of glass(BS, ND filter, polarizer) into this converging beam leads to refraction through the flat glass and then to severe spherical aberration and physically shifts focal plane.
\end{itemize}
\textbf{Infinity Corrected Objective - Parallel Path}
\begin{itemize}
    \item Does not focus light; designed to project image to optical infinity.
    \item Ray Geometry - when a point source is placed at focal point, light exiting the rear aperture is collimated; requires a secondary optical element(tube lens) further down the line to catch this parallel light and focus it.
    \item Advantage - Can insert as many optical components as required in it's path while preserving its wavefronts.
\end{itemize}
\hrule
`,
  },

  {
    id: "32",
    title: "Notations - Cartesian, Polar, Phasor, etc.,",
    content: String.raw`\subsection*{Notations - Cartesian, Polar, Phasor, etc.,}
\begin{enumerate}
    \item \textbf{Trigonometric(Regular) Notations}
    \begin{itemize}
        \item Literal description of physical quantity through space time.
        \item eg: electric field
        $$E(z,t)=E_0cos(kz-\omega t+\phi)$$
        $E_0\ \to\ $peak amplitude; $kz-\omega t\ \to\ $propagating term; $\phi\ \to\ $spatial phase offset.
        \item Limitation - While physically accurate, calculating interference with cosines is computationally inaccurate.
        \item overlapping beamlets requires expanding massive, complex trigonometric identities to find resulting pattern.
    \end{itemize}
    \item \textbf{Complex Exponential Notation}
    \begin{itemize}
        \item To bypass trig., quantity is translated into complex field using Euler's formula: $e^{i\theta}=cos\theta +isin\theta$
        \item Electric field:
        $$E(z,t)=E_0e^{(kz-\omega t+\phi)}$$
        \item Advantage - By treating wave as exponent, complex calculus becomes easier.
        \item When solving wave equations, taking spatial/temporal derivative simply pulls constant($ik$ or $-i\omega$) to the front of the equation, preserving the core wave function rather than flipping cosines into negative sines.
        \item Because cameras and targets only interact with real energy, entire simulation can be run in complex space and physical answer can be extracted at the very end by taking the real part: $Re\{E\}$.
    \end{itemize}
    \item \textbf{Phasor Notation}
    \begin{itemize}
        \item Striped down shortcut used strictly for linear optics.
        \item During interference of  multiple beams split from same coherent laser source, every beam shares the identical temporal freq.
        $$\tilde{E} = E_0 e^{i\phi}$$
        \item Advantage - Because the time term($e^{-i\omega t}$) is identical and constantly spinning for all waves in the setup, it can be mathematically factored out entirely. 
        \item Phasors freeze time, reducing a dynamic, propagating laser beam down to just two static variables - amplitude($E_0$) and spatial phase shift($\phi$).
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "33",
    title: "Types of Fringes",
    content: String.raw`\subsection*{Types of Fringes}
Fringes act as a topological contour map of the phase difference between 2 overlapping optical wavefronts. The physical shape of the resulting pattern directly reveals the geometric relationship and the optical aberrations present in the interfering beams.
\newline\linebreak
\textbf{Shape}
\begin{enumerate}
    \item Straight Fringes - Linear Phase Gradient
    \begin{itemize}
        \item Occur when 2 perfectly flat plane waves intersect at a slight geometric angle. 
        \item Because the wavefronts are flat, OPD b/w them accumulates at a strict linear rate across the camera sensor. 
        \item Act as a pure 1D spatial carrier frequency(like a barcode) and are the ideal baseline pattern for interferometry, as they can be easily cleanly isolated using a 1D Fast Fourier Transform.
    \end{itemize}
    \item Circular Fringes - Quadratic Phase Gradient
    \begin{itemize}
        \item Often called Newton's rings - occur when a flat plane wave interferes with an expanding spherical wave, or when 2 spherical waves with different radii of curvature overlap. 
        \item Phase difference scales quadratically with the radial distance from the center. 
        \item In lab setting, circular fringes indicate either a severe defocus aberration in one of the beam paths or the presence of microscopic point-source scattering(such as a dust particle on a lens generating a spherical wave).
    \end{itemize}
    \item Curved/Distorted Fringes - Topological Phase Maps
    \begin{itemize}
        \item When a reference plane wave interferes with a wavefront that has passed through a complex refractive medium(such as laser induced plasma/thermal gradient/warped optical window), the initially straight fringes physically bend.
        \item Fringes curve to trace the exact OPD across the 2D space. 
        \item A physical shift or bend of exactly one full fringe spacing corresponds to a localized phase delay of exactly one wavelength.
    \end{itemize}
\end{enumerate}
\textbf{Dimension}
\begin{enumerate}
    \item 1D
    \begin{itemize}
        \item Optical intensity oscillates strictly along a single axis, indicating a simple angular tilt between two coherent sources.
    \end{itemize}
    \item 2D
    \begin{itemize}
        \item Optical intensity oscillates in both the X and Y axes simultaneously.
        \item Occurs when dealing with extreme, asymmetric optical aberrations(like severe astigmatism crossed with coma) or in deliberate multi-beam interference. 
        \item If 3-4 beams overlap simultaneously non-collinearly, the resulting interference pattern forms a complex 2D optical lattice( hexagonal grid) rather than simple linear stripes.
    \end{itemize}
\end{enumerate}
\textbf{2D Fringes}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{2d_fringes.png}
\end{figure}
\begin{itemize}
    \item Unlike simple 1D straight fringes caused by 2 overlapping beams, this pattern exhibits intensity modulation in both the horizontal and vertical axes simultaneously.
    \item The geometric structure(bright central peak surrounded by a symmetrical, clustered array of secondary bright spots) proves that multiple coherent beams are overlapping in that space.
    \item In lab context, this is the classic far-field interference pattern generated by a spatial mask - when primary laser beam is passed through a multi-hole pinhole array; mask physical breaks the single wavefront into a grid of smaller beamlets.
    \item When a lens focuses those beamlets, they all cross paths at the exact same focal plane; Their electric fields mathematically add together in 2D space, creating this highly structured, multi-lobed optical lattice rather than simple linear stripes.
\end{itemize}
\textbf{Information from 2D Fringes}
\newline
Can extract complete spatial phase profile, optical aberrations and spatial coherence of original beam.
\begin{itemize}
    \item Info from Pattern:
    \begin{itemize}
        \item Relative Phase - exact spacing, contrast, and physical shift of the interference lobes reveal the phase delay between the different beamlets created by the mask.
        \item Wavefront Aberrations - If incoming beam was perfectly flat, resulting optical lattice would be perfectly symmetric; any geometric distortion/smudging/intensity imbalance in these side lobes mathematically maps to specific optical errors like astigmatism/coma/spherical aberration.
        \item Spatial Coherence - sharpness(fringe visibility) of the bright spots relative to the dark valleys tells how coherent laser source is across its spatial profile.
    \end{itemize}
    \item Plots needed for analysis:
    \begin{itemize}
        \item 2D FFT - needed to mathematically isolate high freq interference lobes from the central DC envelope.
        \item 2D Phase Map - topological heatmap generated by the phase retrieval software, showing the physical 3D shape of the laser's wavefront.
        \item Zernike Coefficient Bar Chart - histogram plot that takes the messy 2D phase map and breaks it down into standard optical aberration values(measured in fractions of $\lambda$).
        \item 1D Cross-Sectional Lineouts - standard X and Y line graphs taken directly through the center of the raw interference pattern to measure the exact peak-to-valley contrast ratio of the fringes.
    \end{itemize}
    \item \textbf{Inverse Mask Geometry Prediction - Phase Retrieval}
    \begin{itemize}
        \item Because this far-field image is mathematically the squared Fourier transform of the light passing through the mask, the exact geometry of the mask(hole size, shape, and grid spacing) is completely encoded in the diffraction pattern. 
        \item Problem is camera only records light intensity, permanently losing the optical phase data required to simply run a direct inverse Fourier transform.
        \item To solve this, algorithms like the \textbf{Gerchberg-Saxton(GS)} or \textbf{Error Reduction} algorithm are used. 
        \item Raw image is fed into the algorithm along with a physical constraint(eg: mask is made of solid metal with fully transparent holes). 
        \item Software computationally bounces back and forth between the spatial and freq domain, iteratively guessing and refining the missing phase data. 
        \item Once the algorithm converges, it performs a final inverse Fourier transform, outputting a high-fidelity 2D picture of your physical mask.
    \end{itemize}
\end{itemize}
\hrule
`,
  },
  {
    id: "34",
    title: "Gerchberg-Saxton(GS) Algorithm",
    content: String.raw`\subsection*{Gerchberg-Saxton(GS) Algorithm}
\begin{itemize}
    \item Fundamentally operating as an Error Reduction algorithm, GS is a computational method used to mathematically recover the lost optical phase of a beam by iteratively bouncing between the spatial domain and the frequency domain.
    \item When a camera captures a diffraction pattern or focal spot, it only records the intensity(the amplitude squared) of the light; phase(timing of the wave) is permanently lost. 
    \item Because an optical field requires both amplitude and phase to be mathematically complete, a single inverse Fourier transform cannot be used to see what the beam looked like before it was focused. 
    \item GS algorithm solves this by using known physical constraints to computationally guess the missing phase.
\end{itemize}
\textbf{Iterative Loop}
\newline
Algorithm relies on knowing the intensity profile in two different planes — source plane(the physical mask,lens) \& Fourier plane(camera sensor).
\begin{enumerate}
    \item Step 1: The Initial Guess - Algorithm starts at the source plane; Takes the known physical amplitude(eg: geometric layout of the holes in mask) and assigns a completely random mathematical phase to it.
    \item Step 2: Forward Propagation - Software performs 2D FFT to computationally propagate this guessed wave to the focal plane; Output is matrix of complex numbers containing a calculated amplitude and a calculated phase.
    \item Step 3: The Far-Field Constraint - Algorithm discards its computationally guessed amplitude and replaces it with the actual, physical intensity captured by camera; Keeps the calculated phase intact.
    \item Step 4: Inverse Propagation - Software performs an inverse FFT on this merged data, propagating the wave backward in space to return to the source plane.
    \item Step 5: The Near-Field Constraint - Back at the starting plane, algorithm again discards the computationally calculated amplitude; Replaces it with the strict physical constraint of mask(eg: enforcing that the amplitude must be exactly zero wherever there is solid metal); Keeps the new, slightly refined phase.
\end{enumerate}
\textbf{Error Reduction and Convergence}
\begin{itemize}
    \item Loop repeats hundreds/thousands of times. 
    \item It is classified as Error Reduction algorithm because at each step, the strict application of real world physical boundaries forces the mathematically guessed phase to become more accurate.
    \item The mean squared error between the computer's simulated diffraction pattern and physical camera image strictly decreases with every cycle. 
    \item Once that error bottoms out and stops changing, the algorithm has converged, successfully rebuilding the complete 3D electric field of the original beam.
\end{itemize}
\hrule
`,
  },
  {
    id: "35",
    title: "Near-Field, Far-Field",
    content: String.raw`\subsection*{Near-Field, Far-Field}
Difference is how a laser wavefront fundamentally evolves as it propagates away from an aperture. These 2 regimes dictate which mathematical models must be used to calculate diffraction and interference.
\newline\linebreak
\textbf{Near-Field : Fresnel Diffraction}
\newline
Physical space immediately following an optical boundary/component.
\begin{itemize}
    \item \textbf{Physics} -  When a collimated beam hits the holes in a mask, the light passing through violently diffracts, creating highly curved, spherical wavefronts.
    \item In this region, the waves from different edges of a single hole are crossing paths at steep angles.
    \item \textbf{Visual Pattern} - Light pattern is highly unstable and changes completely with every mm.
    \item Looks like a messy, rippling mix of the physical shadow of optics and complex interference rings.
    \item \textbf{Math} - Because the wavefronts are strongly curved, simple geometry cannot be used; must calculate the exact phase delay of every individual ray using complex Fresnel integrals.
\end{itemize}
\textbf{Far-Field : Fraunhofer Diffraction}
\newline
Optical regime achieved after light has traveled a distance from the optical component(mask/aperture/...)
\begin{itemize}
    \item \textbf{Physics} - After sufficient propagation, the violently curved spherical wavefronts gently flatten out, effectively becoming parallel plane waves.
    \item \textbf{Visual Pattern} - The diffraction pattern locks into its final, permanent shape. Going further back in the far-field, the interference fringes simply scale up in size, but their geometric structure never changes again.
    \item \textbf{Math} - In the far-field, the complex integrals collapse;  The electric field distribution becomes the exact, literal 2D spatial Fourier Transform of the optical component.
\end{itemize}
\textbf{Focal Plane}
\begin{itemize}
    \item In a lab setting, achieving true far-field Fraunhofer diffraction organically might require propagating the beam for dozens of m, which is impossible on a standard optical table.
    \item This is the exact physical purpose of a focusing optic - when a beam passes through an optical component and is incident on a focusing lens directly after it, the lens physically bends the optical paths to perfectly mimic infinite propagation.
    \item The lens instantly pulls the true far-field Fourier transform(complex 2D multi-lobed interference fringes) directly onto the camera sensor located at the exact focal plane.
    \item This duality is the entire engine of the Gerchberg-Saxton error reduction algorithm.
    \item When the algorithm runs its iterative loop, the near-field constraint forces the math to obey the hard physical boundaries of the solid mask, while the far-field constraint forces the math to obey the actual optical fringe intensity captured by the camera at the focal plane.
\end{itemize}
\hrule
`,
  },
  {
    id: "36",
    title: "Laser Phase",
    content: String.raw`\subsection*{Laser Phase}
\newline
Because optical sensors and cameras only detect the time averaged intensity(amp squared) of light, phase is completely invisible to direct measurement; yet it physically dictates how a laser beam focuses, interferes, and compresses.
\newline\linebreak
\textbf{Phase} is the exact position of EM wave within its oscillation cycle at any specific point in space and time. It tells where/when something is within its oscillations irrespective of amp(how big the motion is) or freq(how fast the motion repeats).
\newline
Phase is measured in angles. 1 complete cycle is 360$^\circ$ or 2$\pi$ rad.
\begin{itemize}
    \item 0$^\circ$ - wave is at 0.
    \item 90$^\circ(\pi/2)$ - crest.
    \item $180^\circ(\pi)$ - back to 0.
    \item $270^\circ(3\pi/2)$ - trough.
\end{itemize}
\newline\linebreak
\textbf{Spatial Phase - Wavefront Geometry}
\begin{itemize}
    \item Describes the physical 3D surface connecting all points of the laser beam that are at the exact same point in their oscillation cycle.
    \item Ideally, perfectly collimated beam has a flat spatial phase, meaning the wavefront is a perfect geometric plane; When focused, every part of the wave arrives at the focal spot at the exact same instant, constructively interfering to create the maximum possible peak intensity.
    \item In reality, passing a beam through glass optics/windows/turbulent air delays certain parts of the beam relative to others, physically wrinkling the flat surface.
    \item This localized phase delay, $\phi(x,y)$, is what physically causes the optical aberrations(like astigmatism and spherical aberration) that are mathematically described by Zernike coefficients.
    \item Because a camera cannot see this wrinkled surface, the spatial phase must be extracted using far-field interferometry or computational phase retrieval algorithms like Gerchberg-Saxton.
\end{itemize}
\textbf{Spectral Phase - Pulse Compressor}
\begin{itemize}
    \item UF fs lasers are not monochromatic - has thousands of different freq(colors) traveling together.
    \item Spectral phase($\phi(\omega)$ dictates the exact temporal timing of how all colors overlap.
    \item If all freq are perfectly locked in phase, their peaks overlap at one single point in time; they constructively interfere to form shortest, most explosive burst of light physically possible - like 30fs pulse.
    \item When this broadband pulse passes through any dispersive media(BM, lens, ...), higher freq travel slower.
    \item Phase of blue is delayed causing colors to separate and pulse to smear out in time - pulse becomes chirped; intensity drops.
    \item Above phase distortion is corrected by bouncing beam of pair of parallel diffraction gratings which imparts reverse dispersion - flattening the spectral phase to 0.
\end{itemize}
\textbf{Carrier Envelope Phase - CEP}
\begin{itemize}
    \item Laser pulse has a Gaussian envelope containing rapidly oscillating internal carrier wave.
    \item During HHG, absolute timing of raw electric field becomes critical.
    \item CEP - Absolute physical offset b/w peak of envelope and highest peak of internal electric field.
    \item For long ps pulses, this drift is negligible. But for fs pulses, shift in CEP fundamentally alters the instantaneous electric field strength at the moment of peak intensity - completely changes ionization dynamics and kinetic trajectories of accelerated e$^-$. 
\end{itemize}
\hrule
`,
  },
  {
    id: "37",
    title: "Separation Vector",
    content: String.raw`\subsection*{Separation Vector}
2D geometric arrow pointing directly from the center of 1 pinhole to center of another on a physical mask. It dictates exactly how interference fringes for that specific pair of holes will appear on camera sensor.
\newline
\begin{itemize}
    \item For a 4-hole mask, light from every single hole interferes with the light from every other hole; 4-hole geometry creates 6 distinct intersecting pairs, meaning there are 6 unique separation vectors simultaneously generating their own interference patterns in the exact same focal space.
    \item Vector controls 2 physical properties:
    \begin{enumerate}
        \item Magnitude - fringe spacing/spatial freq.
        \begin{itemize}
            \item Physical length of the vector(distance b/w the 2 holes) determines the spatial frequency of the fringes.
            \item If 2 holes are close together(short vector), they create wide, spread-out fringes(low spatial freq). 
            \item If 2 holes are far apart(long vector), the beams cross at a steeper angle, creating tightly packed, narrow fringes(high spatial freq).
        \end{itemize}
        \item Direction - fringe orientation
        \begin{itemize}
            \item Angle of the vector on the mask determines the tilt of the fringes on the camera.
            \item Resulting interference stripes are always perfectly orthogonal to their separation vector. 
            \item If the 2 holes sit on a horizontal line(horizontal vector), the interference stripes will be strictly vertical. If the holes are situated diagonally across the mask, the resulting fringes will tilt diagonally across the sensor.
        \end{itemize}
    \end{enumerate}
\end{itemize}
\textbf{4-hole pattern}
\begin{itemize}
    \item When the complex, overlapping 2D interference lattice is run through a 2D FFT, the math uses these unique spatial freq to untangle the beams. 
    \item In the resulting Fourier plane plot, each specific separation vector manifests as an isolated, distinct pair of bright amplitude spikes at exact coordinates. 
    \item This mathematical separation is what allows computational algorithms to isolate and extract the optical phase data for one specific pair of holes while completely ignoring the other five. 
\end{itemize}
\hrule
`,
  },
  {
    id: "38",
    title: "Angular Distribution of Charged Particle Beams",
    content: String.raw`\subsection*{Angular Distribution of Charged Particle Beams}
Angular distribution of a charged particle beam describes it's geometric divergence.
\newline
While laser photons in vacuum travel in straight lines, charged particles(accelerated from LPI) constantly fight complex EM forces that push them off-axis. Angular distribution is fundamentally a map of the transverse momentum of the particles($p_\perp$) relative to their forward longitudinal momentum($p_\parallel$).
\newline
For a highly directional beam, we need a tight angular distribution(measured in mrad) - requires $p_\parallel >> p_\perp$.
\newline\linebreak
\textbf{Initial Emittance and Betatron Oscillations)}
\begin{itemize}
    \item When $e^-$ are violently ionized and injected into an acceleration phase, they are not perfectly aligned - they enter with thermal KE, giving them initial transverse momentum. 
    \item As they are accelerated forward, the strong EM restoring forces inside the plasma channel whip the $e^-$ side-to-side. 
    \item These transverse sinusoidal paths are called betatron oscillations - when the electrons exit the plasma and enter a vacuum, whatever transverse angle they possessed at the exact moment of exit permanently locks in, dictating the beam's geometric spread.
\end{itemize}
\textbf{Space Charge Effect - Coulomb Repulsion}
\begin{itemize}
    \item Because all the particles in the beam share the same electrical charge, they violently repel each other. 
    \item In low energy particle beams, this space-charge force rapidly blows the beam apart, resulting in a wide, diffuse angular distribution.
\end{itemize}
\textbf{Relativistic Self-Pinching}
\begin{itemize}
    \item As a particle beam approaches the speed of light, the physics drastically changes - the forward moving charges constitute an electrical current, which generates a strong azimuthal magnetic field around the beam.
    \item This self generated magnetic field physically pinches the electrons inward via the Lorentz force, combating the outward Coulomb repulsion.
    \item Mathematically, the repulsive electric force is suppressed by the relativistic Lorentz factor ($\gamma$). 
    \item In highly relativistic beams, the space-charge effect almost entirely cancels out, allowing the beam to maintain a highly collimated, narrow angular distribution.
\end{itemize}
\textbf{Measurement and Plotting}
\begin{itemize}
    \item Unlike optical laser fringes, particle beams cannot be measured with a standard CCD camera. In labs, the beam is typically fired into a scintillating phosphor screen(LANEX).
    \item Resulting plot is a 2D Angular Profile; The axes are not physical distance(X and Y), but divergence angles ($\theta_x$ and $\theta_y$). 
    \item A high-quality beam appears as a tight, intensely bright Gaussian spot at the origin $(0,0)$, while a beam suffering from severe transverse scattering will appear as a wide, scattered cloud spreading across high mrad values.
\end{itemize}
\hrule
`,
  },
  {
    id: "39",
    title: "Plasma Lifecycle, Measurement, Dynamics, ...",
    content: String.raw`\subsection*{Plasma Lifetime, Measurement, Dynamics, ...}
Lifecycle of laser-plasma is highly transient, dictated by violent initial energy deposition and subsequent thermodynamic expansion.
\newline\linebreak
\textbf{Timeline of Plasma Dynamics}
\begin{enumerate}
    \item \textbf{0-30fs : Electron dynamics and excitaiton}
    \begin{itemize}
        \item As the fs pulse arrives, the target undergoes multiphoton and tunnel ionization almost instantaneously. 
        \item The extreme ponderomotive force physically pushes the ultra-light electrons out of the high intensity regions. 
        \item If crossing two beams, this is the exact window where the electrons stack into the dark fringes, creating a strong space-charge field. The heavy ions, constrained by their massive inertia, remain entirely frozen in place.
    \end{itemize}
    \item \textbf{1-100ps : Ion mobility and ambipolar diffusion}
    \begin{itemize}
        \item Laser pulse is long gone, but the plasma remains violently out of equilibrium. 
        \item The displaced electrons exert a massive electrostatic pull on the stationary ions(ambipolar diffusion). Over tens of ps, the ions begin to move. 
        \item For a structured optical plasma grating, this is its functional lifetime - As the ions heat up and expand hydrodynamically, the sharp density peaks of the grating physically wash out and smear into a uniform plasma cloud.
    \end{itemize}
    \item \textbf{1ns-beyond : Recombination and dissipation}
    \begin{itemize}
        \item Plasma rapidly expands into the surrounding vacuum - as the density drops, the plasma cools, electrons recombine with the ions to emit broadband radiation, and the macroscopic structure completely dissipates.
    \end{itemize}
\end{enumerate}
\textbf{For a 1kHz system, wait time b/w 2 pulses is 1ms. For a 5kHz, it's 200$\mu$s. Plasma lifecycle is much shorter.}
\newline\linebreak
\textbf{Measuring UF Plasma}
Because electronic sensors and mechanical shutters are very slow to capture fs/ps dynamics, plasma lifetime is always measured using optical pump-probe diagnostics.
\newline
In this setup, single laser pulse is split - Massive pump strikes target and initiates plasma dynamics; weaker probe through a motorized delay line arrives at plasma exactly $\Delta t$ after pump.
\begin{enumerate}
    \item \textbf{Time Resolved Interferometry(Density Measurement)}
    \begin{itemize}
        \item To measure the absolute density and physical expansion of the plasma cloud, the probe beam is passed sideways through the plasma and overlapped with a pristine reference beam(often in a Mach-Zehnder configuration). 
        \item The plasma acts as a transient refractive medium, shifting the spatial phase of the probe. 
        \item By capturing the interference fringes on a camera at different $\Delta t$ delays, you can mathematically extract the 2D electron density map($n_e$) and watch the plasma physically expand over ps.
    \end{itemize}
    \item \textbf{Diffraction Efficiency(Grating Lifetime Measurement)}: 
    \begin{itemize}
        \item To specifically measure the lifespan of a plasma grating, there is no need of an interferometer.
        \item Fire the probe beam directly at the grating structure and measure the intensity of the diffracted light(first-order beam) hitting a photodiode. 
        \item By sliding the optical delay line, map the diffracted intensity over time. When the signal drops to zero, it proves the thermal ion motion has completely washed out the grating structure, marking the end of the grating's functional lifetime.
    \end{itemize}
\end{enumerate}
\hrule
`,
  },
  {
    id: "40",
    title: "USAF Resolution Targets",
    content: String.raw`\subsection*{USAF Resolution Targets}
USAF 1951 resolution targets are microscopic rulers made of alternating dark and bright bars. Each pattern has a precise physical size that can be compared against it's size in pixels.
\newline\linebreak
\textbf{Groups and Elements}
\begin{figure}[H]
    \centering
    \includegraphics[width=\linewidth]{usaf_target.jpeg}
\end{figure}
\begin{itemize}
    \item \textbf{Group(G)} - identifies overall size range of patterns. Higher group numbers = smaller bars.
    \item \textbf{Element(E)} - identifies 1 of 6 progressively smaller patterns within the group.
    \item Each element consists of 2 sets of 3 bars - vertical and horizontal. Both represent same spatial freq, allowing to check resolution in perpendicular directions.
\end{itemize}
\textbf{Line Pair(lp)?}
\begin{itemize}
    \item 1 dark bar + 1 bright bar = 1 lp.
    \item eg: if 1 dark bar is 15.625$\mu$m wide and adjacent bright bar is also 15.625$\mu$m long, then 1lp = 31.25$\mu$m.
    \item Distance from center of 1 dark bar to another is also 1lp - called the \textbf{Period}. 3 dark bars contain 2 complete center-to-center periods.
    \item Real size of 1 lp $\to\ f=2^{G+(E-1)/6}$. Here f: spatial freq(lp/mm)
    \item eg: G5, E1 has f = 32lp/mm $\to$ 32 complete center-to-center periods fit in 1mm; $\therefore$ actual physical period $\to\ P=1/f = \frac{1}{32\times10^{-3}}=31.25\mu m$
\end{itemize}
\textbf{Measurement}
\begin{itemize}
    \item Camera stores brightness at each pixel - dark bar gives low intensity and surrounding bright region gives high intensity.
    \item Camera turns bars into intensity profile - 
    \begin{figure}[H]
        \centering
        \includegraphics[width=\linewidth]{usaf_measurement.png}
    \end{figure}
    \item Instead of looking at single row of noisy pixels, smooth intensity profiles is produced by averaging many rows parallel to the bars.
    \item eg: 3 dark bar centers are detected at 3 horizontal pixel coordinates : 120px, 301px, 482px; center-to-center periods are calculated as : 
    $$d_{12} = 301-120=181px$$
    $$d_{23}=482-301=181px$$
    $$\text{avg period} = 181px$$
    \item WKT real period = 31.25$\mu$m, calculated lp period = 181px.
    \item \textbf{Calibration factor:}
    $$C=\frac{\text{Real period}}{\text{Measured pixel period}}\ \to\ C=\frac{31.25}{181}=0.17265\mu m/px$$
    \item Any distance in any images taken under exactly same calibrated conditions , at exact same object plane can be converted to real physical distance.
    \item eg: fringe spacing for any interference fringe pattern is 200px; Actual physical fringe spacing is :
    $$\Lambda = 200\times0.17625 = 41.44\mu m$$
    \item \textbf{Optical Magnification:} 
    \begin{itemize}
        \item Magnification compares physical image size on camera sensor with original size of target.
        \item To obtain actual mag. camera's eff. pixel pitch must be known.
        $$M_{act} = \text{eff. pixel pitch}\ /\ \text{C}$$
        \item eg: eff. pixel pitch = 3.45$\mu$m/px; C=0.17625$\mu$m\px; M$_{act}\approx$19.7X
    \end{itemize}
\end{itemize}
\hrule
`,
  },
  {
    id: "41",
    title: "Spatiotemporal Wavefront Engineering",
    content: String.raw`\subsection*{Spatiotemporal Wavefront Engineering}
Deliberate sculpting of UF laser pulse so that its spatial and temporal properties are no longer independent.
\begin{itemize}
    \item Conventionally, laser pulse is treated as independent.
    $$E(x,y,z)=E(x,y)\ \cdot\ E(t)$$
    \item This assumes every point in beam's c/s has same spectrum, pulse duration and arrival time.
    \item Spatiotemporal engineering breaks this separability, coupling space and time - STC(spatiotemporal couplings).
    \item Essentially couples space and freq, $\phi(x,y,\omega)$ to control how intensity evolves in 4D(x,y,z,t).
    \item STC's were treated as optical defects that smear out a UF pulse and ruin intensity.
    \item Wavefront engineering uses STC's as precision control knobs for extreme light-matter interactions.
\end{itemize}
\hrule
`,
  },
  {
    id: "42",
    title: "Same-color and 2-color Interference",
    content: String.raw`\subsection*{Same-color and 2-color Interference}
\begin{itemize}
    \item Overlapping 2 non-collinear beams creates a periodic spatial interference pattern(grating) defined by grating vector K-k$_1$-k$_2$.
    \item Whether pattern remains frozen or moves across target depends on freq difference b/w the 2 beams.
    $$E(r,t)=E_1e^{i(k_1r-\omega_1t)}+E_2e^{i(k_2r-\omega_2t)}$$
    $$I\propto|E|^2\ \to\ I(r,t)=I_1+I_2+2\sqrt{I_1I_2}cos(K\cdot r-\Delta\omega t+\Delta\phi)$$
\end{itemize}
\textbf{Same-color : Static grating}
\begin{itemize}
    \item $\Delta\omega t$ term vanishes. Fringes are permanently locked in space.
    \item When static pattern hits plasma target, F$_P$ sweeps e$^-$ out of stationary bright fringes and piles them into dark fringes.
    \item Ambipolar diffusion pulls heavy ions into same dark regions forming static plasma grating - standing density modulation.
\end{itemize}
\textbf{2-color : Traveling grating}
\begin{itemize}
    \item $\Delta\omega t$ term remains active - to keep phase argument($K\cdot r-\Delta\omega t$) constant, position r of any given fringe must shift continuously with time.
    \item Small $\Delta\omega$ - resonant plasma gratings:
    \begin{itemize}
        \item Moving optical pattern drags the ponderomotive potential across the plasma at v$_{phase}$.
        \item if v$_{phase}$ is tuned to ion velocity, the moving fringes resonantly push ions.
        \item Drives a high amp., self-sustaining plasma grating.
    \end{itemize}
    \item Large $\Delta\omega = 2\omega-\omega=\omega$ - harmonics:
    \begin{itemize}
        \item Freq difference becomes beat freq $\to\ \Delta\omega = \omega_b$. Oscillates at optical speeds.
        \item Very fast for heavy ions or slow ponderomotive potential to track as traveling grating.
        \item Instead $\omega+2\omega$ interference breaks symmetry of instantaneous E waveform - used in relativistic HHG to control e$^-$ re-collision trajectories and unclock even-order harmonics.
    \end{itemize}
\end{itemize}
\hrule
`,
  },
  {
    id: "43",
    title: "Group Delay Dispersion - GDD",
    content: String.raw`\subsection*{Group Delay Dispersion - GDD}
Quantitative measure of how severely an optical medium/component stretches an ultra short laser pulse in time. Because a broadband pulse has a wide spectrum of freq, GDD describes how much the arrival time(group delay) shifts as a function of freq.
\newline\linebreak
\textbf{Math - Spectral Phase Expansion}
\begin{itemize}
    \item In freq domain, passing a pulse through any linear optical medium multiplies its electric field by spectral phase factor - $e^{i\phi(\omega)}$
    \item Expanding $\phi(\omega)$ as Taylor series around the laser's $\omega_0$ separates the physical effects:
    $$\phi(\omega) = \phi_0 + \underbrace{\phi'(\omega_0)}_{\text{GD}}(\omega - \omega_0) + \frac{1}{2}\underbrace{\phi''(\omega_0)}_{\text{GDD}}(\omega - \omega_0)^2 + \frac{1}{6}\underbrace{\phi'''(\omega_0)}_{\text{TOD}}(\omega - \omega_0)^3 + \dots$$
    \begin{itemize}
        \item $\phi_0$(Zero order) - Shifts the CEP without moving the pulse envelope.
        \item GD = $\frac{d\phi}{d\omega}$(First order, Group Delay) - Shifts the entire pulse envelope uniformly in time(fs); does not distort the pulse shape.
        \item GDD = $\frac{d^2\phi}{d\omega^2} = \frac{d(GD)}{d\omega}$(Second order, Group Delay Dispersion) - Introduces a linear frequency sweep(linear chirp), symmetrically stretching the pulse in time(fs$^2$).
        \item TOD = $\frac{d^3\phi}{d\omega^3}$(Third order Dispersion) - Causes asymmetric temporal distortion, creating unwanted pre-pulses or post-pulse ringing(fs$^3$).
    \end{itemize}
\end{itemize}
\textbf{GVD bs GDD}
\begin{itemize}
    \item GVD - intrinsic material property defined per unit length.
    $$GVD = \frac{\delta^2k}{\delta\omega^2},\ \ fs^2/mm$$
    \item GDD - total accumulated dispersion of a specific optic of thickness L
    $$GDD=GVD\cdot L$$
\end{itemize}
\textbf{Impact on a 30fs Pulse}
\begin{itemize}
    \item For a transform-limited Gaussian pulse wit an initial FWHM duration $\tau_0$, passing through a system with total GDD stretches the output duration as:
    $$\tau_{out}=\tau_0\sqrt{1+\bigg(\frac{4\ ln2\cdot GDD}{\tau_0^2}\bigg)^2}$$
    \item Because $\tau_0$ sits in the denominator, pulse broadening scales aggressively as pulse gets shorter.
    \item eg: Passing a 30fs pulse through 10mm of fused Si(GDD~360fs$^2$) stretches it to around 45fs, immediately cutting peak intensity by 1/3.
\end{itemize}
\textbf{Positive-Negative GDD; Compensation}
\begin{enumerate}
    \item Positive GDD - Normal dispersion
    \begin{itemize}
        \item Standard transmissive optics(lens, BS, windows, air) have positive GDD in visible and near-IR.
        \item Lower freq(red) travel faster creating a positive chirp.
    \end{itemize}
    \item Negative GDD - Anomalous dispersion
    \begin{itemize}
        \item Engineered optics(diffraction gratings, prism pairs, chirped pairs) force red light to travel a longer geometric path than blue.
    \end{itemize}
    \item Compensation - Pre-chirping in lab
    \begin{itemize}
        \item To ensure fs pulse arrives fully compressed at the target, negative GDD is added by intentionally detuning the laser's internal grating compressor.
        \item Pulse leaves the laser slightly stretched(-ve chirped) and as it passes through optical medium, it accumulates +ve GDD and cancels the -ve GDD = net 0 GDD.
    \end{itemize}
\end{enumerate}
\hrule
`,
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
