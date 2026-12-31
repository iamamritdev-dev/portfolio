const pageMarkup = `
    <a class="skip-link" href="#main">Skip to content</a>
    <div class="cursor-aura" aria-hidden="true"></div>
    <header class="site-header" id="top">
      <a class="wordmark" href="#top" aria-label="Amrit K.C., home">AMRIT<span>.</span></a>
      <nav class="site-nav" id="siteNav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#work">Projects</a>
        <a href="#stack">Stack</a>
        <a href="#contact">Contact</a>
        <div class="nav-socials" aria-label="Social profiles">
          <a href="https://github.com/iamamritdev-dev" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.48-1.34-5.48-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.82 5.64-5.5 5.94.43.38.82 1.11.82 2.24 0 1.62-.02 2.93-.02 3.33 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z"/></svg></a>
          <a href="https://www.instagram.com/amritkc.dev/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="icon-dot" cx="17.5" cy="6.8" r="1"/></svg></a>
          <a href="https://www.facebook.com/share/1DkDzJZraX/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.05 1.47-4.05 4.16V9.9H7.5v3.1h2.73V21h3.27Z"/></svg></a>
        </div>
      </nav>
      <button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="siteNav" aria-expanded="false">
        <span></span><span></span>
      </button>
    </header>

    <main id="main">
      <section class="hero" aria-labelledby="hero-title">
        <img class="hero-image" src="assets/hero-myphoto.jpg" alt="Portrait of Amrit K.C., a student developer based in Nepal" fetchpriority="high" width="1672" height="941">
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="hero-topline">
          <span>STUDENT DEVELOPER <span class="topline-divider">/</span> INDEPENDENT BUILDER</span>
          <span>BASED IN NEPAL</span>
        </div>
        <div class="hero-title-wrap">
          <h1 class="hero-name" id="hero-title" aria-label="Amrit K.C.">
            <span class="name-line" data-stagger>AMRIT</span>
            <span class="name-line name-line-secondary" data-stagger>K.C.</span>
          </h1>
          <p class="hero-description">I make useful things for the <span>real world.</span></p>
        </div>
        <div class="hero-bottom">
          <p>Founder &amp; developer of <a href="#nebmitra">NEBmitra</a>.<br>Curious about what technology can do.</p>
          <a class="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><span class="scroll-line" aria-hidden="true"></span></a>
        </div>
      </section>

      <section class="about section-wrap" id="about" aria-labelledby="about-title">
        <div class="section-kicker reveal"><span>01</span> A little about me <span class="kicker-line"></span><span>THE PERSON BEHIND THE BUILD</span></div>
        <div class="about-layout">
          <h2 class="about-heading reveal" id="about-title">Ideas are easy.<br><span>Useful is harder.</span></h2>
          <div class="about-copy reveal">
            <p>I’m Amrit K.C. — a student developer from Nepal interested in software, the web, and AI. I enjoy turning ideas into useful digital products, then learning from the people and problems they’re made for.</p>
            <p>I learn independently, build practical projects, and keep refining how I solve problems. NEBmitra is my clearest example: an education platform I founded and develop for Nepal’s NEB Class 11 and 12 students.</p>
            <a class="text-link" href="about.html">A little more about me <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div class="about-foot reveal">
          <span>LEARN BY DOING</span><span>MAKE IT USEFUL</span><span>KEEP IT SIMPLE</span><span>STAY CURIOUS</span>
        </div>
      </section>

      <section class="work section-wrap" id="work" aria-labelledby="work-title">
        <div class="work-head reveal">
          <div>
            <div class="section-kicker"><span>02</span> Selected work <span class="kicker-line"></span><span>MADE ALONG THE WAY</span></div>
            <h2 class="work-title" id="work-title">Things I’ve<br><span>put into the world.</span></h2>
          </div>
          <p class="work-intro">A small collection of projects, made to learn by building and to make something useful along the way.</p>
        </div>
        <div class="project-controls">
          <div class="project-pagination" id="projectPagination" role="group" aria-label="Choose a project"></div>
          <div class="project-arrows">
            <button class="project-arrow" id="projectPrevious" type="button" aria-label="Previous project">←</button>
            <span class="project-counter" id="projectCounter" aria-live="polite">01 / 05</span>
            <button class="project-arrow" id="projectNext" type="button" aria-label="Next project">→</button>
          </div>
        </div>
        <div class="project-track" id="projectTrack" aria-label="Project showcase" tabindex="0">
          <article class="project-card is-current" id="nebmitra" aria-label="1 of 5: NEBmitra" aria-current="true">
            <a class="project-visual" href="https://nebmitra.com" target="_blank" rel="noopener noreferrer" aria-label="Visit NEBmitra.com">
              <img src="assets/NEBmitra.png" alt="NEBmitra education platform project preview" loading="lazy" width="1536" height="1024">
              <span class="project-image-label">EDUCATION PLATFORM</span>
              <span class="project-image-index">01 / 05</span>
            </a>
            <div class="project-details">
              <div>
                <p class="project-kind">EDUCATION PLATFORM <span aria-hidden="true">/</span> ONGOING</p>
                <h3>NEBmitra</h3>
                <p class="project-description">An education platform I founded and develop for Nepal’s NEB Class 11 and 12 students, bringing study resources, notes, guides, model questions, question banks, and useful tools together.</p>
                <ul class="project-tags" aria-label="Technologies used">
                  <li>Next.js</li><li>React</li><li>TypeScript</li><li>Tailwind CSS</li>
                </ul>
              </div>
              <div class="project-actions">
                <a class="project-action" href="https://nebmitra.com" target="_blank" rel="noopener noreferrer">VISIT NEBMITRA.COM <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
          <article class="project-card" id="gpa-calculator" aria-label="2 of 5: GPA Calculator">
            <a class="project-visual" href="https://neb.amritkc.com.np" target="_blank" rel="noopener noreferrer" aria-label="Open GPA Calculator">
              <img src="assets/gpap.webp" alt="GPA Calculator project preview" loading="lazy" width="1536" height="1024">
              <span class="project-image-label">STUDENT TOOL</span>
              <span class="project-image-index">02 / 05</span>
            </a>
            <div class="project-details">
              <div>
                <p class="project-kind">STUDENT TOOL <span aria-hidden="true">/</span> WEB PROJECT</p>
                <h3>GPA Calculator</h3>
                <p class="project-description">A student-focused calculator for adding subjects and grades, and working out an estimated GPA.</p>
                <ul class="project-tags" aria-label="Technologies used">
                  <li>HTML</li><li>CSS</li><li>JavaScript</li>
                </ul>
              </div>
              <div class="project-actions">
                <a class="project-action" href="https://neb.amritkc.com.np" target="_blank" rel="noopener noreferrer">OPEN CALCULATOR <span aria-hidden="true">↗</span></a>
                <a class="project-action source" href="https://github.com/iamamritdev-dev/neb-gpa" target="_blank" rel="noopener noreferrer">SOURCE CODE <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
          <article class="project-card" id="flappy-game" aria-label="3 of 5: Flappy Game">
            <a class="project-visual" href="https://iamamritdev-dev.github.io/Flappy-Game/games/flappy/" target="_blank" rel="noopener noreferrer" aria-label="Play Flappy Game">
              <img src="assets/gamex.webp" alt="GamesX browser games collection featuring FlappyX" loading="lazy" width="1536" height="1024">
              <span class="project-image-label">BROWSER GAME</span>
              <span class="project-image-index">03 / 05</span>
            </a>
            <div class="project-details">
              <div>
                <p class="project-kind">BROWSER GAME <span aria-hidden="true">/</span> JAVASCRIPT</p>
                <h3>Flappy Game</h3>
                <p class="project-description">A browser-based Flappy game, built to practise animation, events, game logic, and state.</p>
                <ul class="project-tags" aria-label="Technologies used">
                  <li>HTML</li><li>CSS</li><li>JavaScript</li>
                </ul>
              </div>
              <div class="project-actions">
                <a class="project-action" href="https://iamamritdev-dev.github.io/Flappy-Game/games/flappy/" target="_blank" rel="noopener noreferrer">PLAY THE GAME <span aria-hidden="true">↗</span></a>
                <a class="project-action source" href="https://github.com/iamamritdev-dev/Flappy-Game" target="_blank" rel="noopener noreferrer">SOURCE CODE <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
          <article class="project-card" id="bubble-game" aria-label="4 of 5: Bubble Game">
            <a class="project-visual" href="https://iamamritdev-dev.github.io/Bubble-game-/" target="_blank" rel="noopener noreferrer" aria-label="Play Bubble Game">
              <img src="assets/bubble.webp" alt="Bubble Game project preview" loading="lazy" width="1536" height="1024">
              <span class="project-image-label">BROWSER GAME</span>
              <span class="project-image-index">04 / 05</span>
            </a>
            <div class="project-details">
              <div>
                <p class="project-kind">BROWSER GAME <span aria-hidden="true">/</span> JAVASCRIPT</p>
                <h3>Bubble Game</h3>
                <p class="project-description">A fast-paced bubble game using dynamic DOM updates, score keeping, and timed interactions.</p>
                <ul class="project-tags" aria-label="Technologies used">
                  <li>HTML</li><li>CSS</li><li>JavaScript</li>
                </ul>
              </div>
              <div class="project-actions">
                <a class="project-action" href="https://iamamritdev-dev.github.io/Bubble-game-/" target="_blank" rel="noopener noreferrer">PLAY THE GAME <span aria-hidden="true">↗</span></a>
                <a class="project-action source" href="https://github.com/iamamritdev-dev/Bubble-game-" target="_blank" rel="noopener noreferrer">SOURCE CODE <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
          <article class="project-card" id="hamro-academy" aria-label="5 of 5: Hamro Academy">
            <a class="project-visual" href="https://iamamritdev-dev.github.io/School-website/" target="_blank" rel="noopener noreferrer" aria-label="Visit Hamro Academy website">
              <img src="assets/school.websi.png" alt="Hamro Academy website homepage preview" loading="lazy" width="1023" height="767">
              <span class="project-image-label">SCHOOL WEBSITE</span>
              <span class="project-image-index">05 / 05</span>
            </a>
            <div class="project-details">
              <div>
                <p class="project-kind">SCHOOL WEBSITE <span aria-hidden="true">/</span> 2026</p>
                <h3>Hamro Academy</h3>
                <p class="project-description">A responsive school website showcasing Hamro Academy’s admissions, academic programs, campus facilities, and school information.</p>
                <ul class="project-tags" aria-label="Technologies used">
                  <li>HTML</li><li>CSS</li><li>JavaScript</li>
                </ul>
              </div>
              <div class="project-actions">
                <a class="project-action" href="https://iamamritdev-dev.github.io/School-website/" target="_blank" rel="noopener noreferrer">VISIT HAMRO ACADEMY <span aria-hidden="true">↗</span></a>
                <a class="project-action source" href="https://github.com/iamamritdev-dev/School-website" target="_blank" rel="noopener noreferrer">SOURCE CODE <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
        </div>
        <p class="project-hint">DRAG OR SCROLL TO EXPLORE <span aria-hidden="true">→</span></p>
      </section>

      <section class="stack section-wrap" id="stack" aria-labelledby="stack-title">
        <div class="section-kicker reveal"><span>03</span> Tools of the trade <span class="kicker-line"></span><span>ALWAYS LEARNING</span></div>
        <div class="stack-layout">
          <h2 class="stack-title reveal" id="stack-title">My kind of<br><span>toolbox.</span></h2>
          <ul class="tech-list reveal">
            <li><span>01</span>HTML<span class="tech-mark">↗</span></li>
            <li><span>02</span>CSS<span class="tech-mark">↗</span></li>
            <li><span>03</span>JavaScript<span class="tech-mark">↗</span></li>
            <li><span>04</span>TypeScript<span class="tech-mark">↗</span></li>
            <li><span>05</span>React<span class="tech-mark">↗</span></li>
            <li><span>06</span>Next.js<span class="tech-mark">↗</span></li>
            <li><span>07</span>Tailwind CSS<span class="tech-mark">↗</span></li>
            <li><span>08</span>Python<span class="tech-mark">↗</span></li>
            <li><span>09</span>Git<span class="tech-mark">↗</span></li>
            <li><span>10</span>GitHub<span class="tech-mark">↗</span></li>
          </ul>
        </div>
      </section>

      <section class="philosophy" aria-label="Personal philosophy">
        <div class="philosophy-meta reveal"><span>04 / A WORKING PRINCIPLE</span><span>LESS, BUT BETTER.</span></div>
        <blockquote class="philosophy-quote reveal">Simplicity<br>is the soul of<br><span>efficiency.</span></blockquote>
        <span class="philosophy-mark" aria-hidden="true">A.K.C.</span>
      </section>

      <section class="contact section-wrap" id="contact" aria-labelledby="contact-title">
        <div class="section-kicker reveal"><span>05</span> Open invitation <span class="kicker-line"></span><span>MAKE THE NEXT THING MATTER</span></div>
        <div class="contact-layout">
          <h2 class="contact-title reveal" id="contact-title">LET’S<br><span>BUILD</span><br>SOMETHING<span class="contact-period">.</span></h2>
          <div class="contact-aside reveal">
            <p>Have an idea, a question, or a project worth making? I’d like to hear about it.</p>
            <a class="email-link" href="mailto:iamamrit.dev@gmail.com">iamamrit.dev@gmail.com <span aria-hidden="true">↗</span></a>
            <div class="social-block">
              <span class="social-heading">FIND ME AROUND</span>
              <div class="social-links">
                <a href="https://github.com/iamamritdev-dev" target="_blank" rel="noopener noreferrer"><span class="social-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.48-1.34-5.48-5.95 0-1.31.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.82 5.64-5.5 5.94.43.38.82 1.11.82 2.24 0 1.62-.02 2.93-.02 3.33 0 .32.22.7.83.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z"/></svg></span> GitHub <b aria-hidden="true">↗</b></a>
                <a href="https://www.instagram.com/amritkc.dev/" target="_blank" rel="noopener noreferrer"><span class="social-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="icon-dot" cx="17.5" cy="6.8" r="1"/></svg></span> Instagram <b aria-hidden="true">↗</b></a>
                <a href="https://www.facebook.com/share/1DkDzJZraX/" target="_blank" rel="noopener noreferrer"><span class="social-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.05 1.47-4.05 4.16V9.9H7.5v3.1h2.73V21h3.27Z"/></svg></span> Facebook <b aria-hidden="true">↗</b></a>
              </div>
              <a class="repository-note" href="https://github.com/iamamritdev-dev/sajilo-site" target="_blank" rel="noopener noreferrer">
                <span>ANOTHER PUBLIC REPOSITORY</span>
                <strong>Sajilo Site <span aria-hidden="true">↗</span></strong>
                <small>Source only — no live site link listed.</small>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <a class="wordmark" href="#top" aria-label="Back to top">AMRIT<span>.</span></a>
      <p>INDEPENDENTLY MADE IN NEPAL.</p>
      <span class="copyright">© <span id="year">2026</span> AMRIT K.C.</span>
      <a class="back-top" href="#top">BACK TO TOP ↑</a>
    </footer>
`;

document.body.innerHTML = pageMarkup;
