const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main.js","./app.css"])))=>i.map(i=>d[i]);
import{_ as k}from"./preload-helper.js";const x=window.location.protocol==="file:";if(x){const n=document.createElement("link");n.rel="stylesheet",n.href="./src/styles.css",document.head.appendChild(n);const a="./public/assets",c=window.location.pathname.toLowerCase().endsWith("/about.html")||window.location.pathname.toLowerCase().endsWith("\\about.html")?"about":"home",m=[{bg:"var(--yellow)",fg:"var(--ink)",icon:`${a}/service-ux.png`,invert:"",title:"<span>UIUX</span><span>Design</span>"},{bg:"var(--purple)",fg:"var(--white)",icon:`${a}/service-coding.png`,invert:"service-card__icon--invert",title:"<span>Website</span><span>Development</span>"},{bg:"var(--orange)",fg:"var(--white)",icon:`${a}/service-brand.png`,invert:"service-card__icon--invert",title:"<span>Branding</span><span>Identity</span>"},{bg:"var(--blue)",fg:"var(--ink)",icon:`${a}/service-logo.png`,invert:"",title:"<span>Logo</span><span>Design</span>"}],b=[{title:"Libertans - Creative Agency",body:"Revolutionize your online presence with AI. Our artificial intelligence-powered website solutions blend smart experiences with strong visual identity to keep your digital space ahead of the curve.",image:`${a}/project-1.png`,reverse:""},{title:"Brand Identity Design",body:"Today we're sharing our exploration for Payme, a finance brand system designed to feel bold, practical, and instantly memorable across every touchpoint.",image:`${a}/project-3.png`,reverse:"project-row--reverse"},{title:"Fintech Mobile App",body:"Loan Planner is a mobile lending experience designed to make borrowing and repayment feel clear, accessible, and frictionless from the very first screen.",image:`${a}/project-2.png`,reverse:""},{title:"Finance Landing Page",body:"A finance-first landing page concept that balances trust, speed, and conversion with expressive visuals, sharp typography, and clear user flow.",image:`${a}/project-4.png`,reverse:"project-row--reverse"}],y=[{label:"100+ Startups",text:"Creative collaborations shaped across branding, product thinking, and launch-ready digital design."},{label:"One Team",text:"Strategy, visual identity, interface design, and development direction working together from day one."},{label:"Built for Momentum",text:"Founder-friendly communication, fast feedback loops, and a process that stays clear as the work evolves."}],f=[{bg:"var(--yellow)",fg:"var(--ink)",icon:`${a}/service-brand.png`,invert:"",title:"<span>Strategy</span><span>with Shape</span>",body:"We start with positioning, audience, and narrative so every visual decision supports a bigger business goal."},{bg:"var(--purple)",fg:"var(--white)",icon:`${a}/service-logo.png`,invert:"service-card__icon--invert",title:"<span>Identity</span><span>with Memory</span>",body:"Distinctive type, color, and composition systems help brands feel recognizable long after the first visit."},{bg:"var(--orange)",fg:"var(--white)",icon:`${a}/service-ux.png`,invert:"service-card__icon--invert",title:"<span>Experiences</span><span>with Flow</span>",body:"We design interfaces that feel confident and intuitive, keeping clarity high from first impression to action."},{bg:"var(--blue)",fg:"var(--ink)",icon:`${a}/service-coding.png`,invert:"",title:"<span>Systems</span><span>that Scale</span>",body:"Every page, component, and motion detail is built to stay consistent as your product and team keep growing."}],$=[{number:"01",title:"Discover",body:"We align on goals, audience, offer, and the brand story your product needs to communicate clearly."},{number:"02",title:"Shape Direction",body:"We explore visual systems, page structure, and messaging direction until the right concept feels obvious."},{number:"03",title:"Deliver with Detail",body:"We refine, document, and hand over launch-ready assets that feel polished and easy for teams to use."}],i=(e="home",s="")=>`${e==="about"?"./about.html":"./index.html"}${s}`,t=(e,s,r="",u="")=>{const g=`button button--${s}${u?` ${u}`:""}`;return r?`<a class="${g}" href="${r}">${e}</a>`:`<button class="${g}" type="button">${e}</button>`},l=(e="")=>`
          <div class="sticker ${e}">
            <img class="sticker__shadow" src="${a}/sticker-shadow.svg" alt="" aria-hidden="true" />
            <img class="sticker__outline" src="${a}/sticker-outline.svg" alt="" aria-hidden="true" />
            <div class="sticker__text">
              <span>Instead of</span>
              <span>Art work...</span>
            </div>
          </div>
        `,o=(e="dark",s="")=>`
          <div class="swirl-mark ${s}">
            <img src="${e==="light"?`${a}/swirl-outline-light.svg`:`${a}/path-499.svg`}" alt="" aria-hidden="true" />
            <img src="${e==="light"?`${a}/swirl-outline-dark.svg`:`${a}/path-500.svg`}" alt="" aria-hidden="true" />
          </div>
        `,d=e=>`
          <div class="marquee marquee--dark">
            <div class="marquee__track">
              <div class="marquee__group">
                ${e.map(s=>`
                      <span class="marquee__item">
                        <img src="${a}/star-fill-light.svg" alt="" aria-hidden="true" />
                        <span>${s}</span>
                      </span>
                    `).join("")}
              </div>
              <div class="marquee__group" aria-hidden="true">
                ${e.map(s=>`
                      <span class="marquee__item">
                        <img src="${a}/star-fill-light.svg" alt="" aria-hidden="true" />
                        <span>${s}</span>
                      </span>
                    `).join("")}
              </div>
            </div>
          </div>
        `,v=e=>`
          <header class="topbar reveal">
            <nav class="topbar__nav" aria-label="Primary">
              <a class="${e==="about"?"is-active":""}" href="${i("about")}">About Us</a>
              <a href="${i("home","#service")}">Service</a>
              <a href="${i("home","#case-studies")}">Case studies</a>
            </nav>
            <a class="topbar__brand" href="${i("home")}">PixelSymmetry</a>
            <div class="topbar__cta">
              ${t("Let's talk","orange",i(e,"#footer"))}
            </div>
          </header>
        `,p=e=>`
          <footer class="footer" id="footer">
            <div class="container footer__inner">
              <div class="footer__brand reveal">
                <div class="footer__title">PixelSymmetry</div>
                <p>Diving your brands success with innovative digital strategies and data driven insights</p>
                <form class="footer__subscribe">
                  <input type="email" placeholder="Email address" aria-label="Email address" />
                  <button type="button">Suscribe</button>
                </form>
              </div>

              <div class="footer__links">
                <div class="footer__column reveal">
                  <a href="${i("home")}">Home</a>
                  <a href="${i("about")}">About Us</a>
                  <a href="${i("home","#service")}">Services</a>
                  <a href="${i("home","#case-studies")}">Case Studies</a>
                </div>
                <div class="footer__column reveal">
                  <a href="${i(e,"#top")}">Behance</a>
                  <a href="${i(e,"#top")}">Instagram</a>
                  <a href="${i(e,"#top")}">Linked In</a>
                  <a href="${i(e,"#top")}">Dribbble</a>
                </div>
                <div class="footer__column reveal">
                  <a href="${i(e,"#footer")}">Privacy Policy</a>
                  <a href="${i(e,"#footer")}">Terms & Conditions</a>
                  <a href="${i(e,"#footer")}">Legal Terms</a>
                  <a href="${i(e,"#footer")}">Cookies Policy</a>
                </div>
              </div>
            </div>

            <div class="container footer__bottom">
              <img class="footer__line" src="${a}/footer-line.svg" alt="" aria-hidden="true" />
              <div class="footer__copyright">© 2023 Pixel Symmetry. All rights reserved</div>
              ${o("light","footer__swirl")}
            </div>
          </footer>
        `,h=(e,s)=>`
          <section class="cta-section">
            <div class="container">
              <div class="cta-panel">
                <div class="cta-panel__copy">
                  <h2 class="reveal">${s.map(r=>`<span>${r}</span>`).join("")}</h2>
                </div>
                ${l("sticker--cta reveal")}
                <a class="cta-panel__button reveal" href="${i(e,"#footer")}">
                  <span>Let's Talk</span>
                  <img src="${a}/cta-arrow.svg" alt="" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        `,_=()=>`
          <div class="site-shell">
            <section class="hero-section" id="top">
              <div class="container">
                ${v("home")}

                <div class="hero-grid">
                  <div class="hero-copy">
                    <h1 class="reveal">Empowering your<br />brand in the digital age.</h1>
                    <p class="reveal">Diving your brands success with innovative digital strategies and data driven insights</p>
                    <div class="hero-actions reveal">
                      ${t("Let's talk","orange",i("home","#footer"))}
                      ${t("Join Discord","white")}
                    </div>
                  </div>
                  <div class="hero-art reveal">
                    ${l()}
                  </div>
                </div>
              </div>
            </section>

            ${d(["Website","Illustration","Application","Branding","Product design"])}

            <section class="about-section" id="about-us">
              <div class="container">
                <div class="section-heading section-heading--center">
                  <h2 class="reveal">Connecting dots for engaging<br />startup experiences</h2>
                  <img class="heading-spark reveal" src="${a}/arrow-spark.svg" alt="" aria-hidden="true" />
                </div>

                <div class="about-grid">
                  <div class="frame reveal">
                    <img src="${a}/about-photo.png" alt="Team gathered around a screen during a strategy session" />
                  </div>

                  <div class="about-card reveal">
                    <h3>About US</h3>
                    <p>"At Pixel Symmetry, we're more than just a team; we're artists, visionaries, and problem solvers. With unwavering dedication, we craft visually striking and effective solutions. From branding to digital experiences, we bring creativity and innovation to every project, ensuring your success in an ever-evolving design landscape."</p>
                    ${t("Learn more","yellow",i("about"))}
                  </div>
                </div>
              </div>
            </section>

            <section class="services-section" id="service">
              <div class="container">
                <div class="section-heading section-heading--compact">
                  <div>
                    <h2 class="reveal">100+ Startups, Proven<br />Results Driven Approach.</h2>
                    <p class="reveal">"Elevate Your Vision with Our Comprehensive Design Services: From Captivating Branding to Cutting-Edge Digital Solutions, We Bring Your Ideas to Life."</p>
                  </div>
                  ${o("dark","reveal")}
                </div>

                <div class="services-grid">
                  ${m.map(e=>`
                        <article class="service-card reveal" style="--service-bg:${e.bg};--service-fg:${e.fg};">
                          <div class="service-card__icon-wrap">
                            <img class="service-card__icon ${e.invert}" src="${e.icon}" alt="" aria-hidden="true" />
                          </div>
                          <h3>${e.title}</h3>
                        </article>
                      `).join("")}
                </div>
              </div>
            </section>

            ${d(["Our Projects","Our Projects","Our Projects","Our Projects"])}

            <section class="projects-section" id="case-studies">
              <div class="container">
                <div class="projects-list">
                  ${b.map(e=>`
                        <article class="project-row ${e.reverse} reveal">
                          <div class="frame project-row__media">
                            <img src="${e.image}" alt="${e.title}" />
                          </div>
                          <div class="project-row__content">
                            <h3>${e.title}</h3>
                            <p>${e.body}</p>
                            ${t("Learn more","purple")}
                          </div>
                        </article>
                      `).join("")}
                </div>
              </div>
            </section>

            ${h("home",["Let's Build a Brand","that Makes an Impact"])}
            ${p("home")}
          </div>
        `,w=()=>`
          <div class="site-shell">
            <section class="about-page-hero" id="top">
              <div class="container">
                ${v("about")}

                <div class="about-page-hero__grid">
                  <div class="about-page-hero__copy">
                    <span class="eyebrow reveal">About PixelSymmetry</span>
                    <h1 class="reveal">We design bold digital<br />brands with clarity<br />and character.</h1>
                    <p class="reveal">We combine strategy, identity, interface design, and development thinking to help ambitious startups look sharper, communicate better, and launch with confidence.</p>
                    <div class="hero-actions reveal">
                      ${t("View work","orange",i("home","#case-studies"))}
                      ${t("Our process","white",i("about","#our-process"))}
                    </div>
                  </div>

                  <div class="about-page-hero__art reveal">
                    ${l()}
                  </div>
                </div>

                <div class="about-highlights">
                  ${y.map(e=>`
                        <article class="about-highlight reveal">
                          <span class="about-highlight__label">${e.label}</span>
                          <p>${e.text}</p>
                        </article>
                      `).join("")}
                </div>
              </div>
            </section>

            <section class="about-story-section" id="about-story">
              <div class="container">
                <div class="section-heading section-heading--center">
                  <h2 class="reveal">We turn brave ideas into<br />distinctive digital presence</h2>
                  <img class="heading-spark reveal" src="${a}/arrow-spark.svg" alt="" aria-hidden="true" />
                </div>

                <div class="about-story__grid">
                  <div class="frame reveal">
                    <img src="${a}/about-photo.png" alt="Pixel Symmetry team collaborating around a screen" />
                  </div>

                  <div class="about-story__content reveal">
                    <h3>A small studio with a sharp point of view.</h3>
                    <p>PixelSymmetry was shaped for brands that want more than pretty layouts. We care about the feeling your work creates, the clarity your message carries, and the way every screen supports action.</p>
                    <p>Our approach blends concept thinking with execution detail, helping founders and teams move from scattered ideas to a visual system that feels coherent, memorable, and ready to scale.</p>

                    <div class="about-story__meta">
                      <div class="about-story__meta-item">Brand systems that feel expressive without losing structure.</div>
                      <div class="about-story__meta-item">Landing pages and product surfaces built to feel confident and clear.</div>
                      <div class="about-story__meta-item">A collaborative pace that keeps momentum high and feedback easy.</div>
                    </div>

                    ${t("Explore services","yellow",i("home","#service"))}
                  </div>
                </div>
              </div>
            </section>

            ${d(["Strategy","Identity","Experience","Motion","Development"])}

            <section class="about-values-section">
              <div class="container">
                <div class="section-heading section-heading--compact">
                  <div>
                    <h2 class="reveal">What guides every project<br />we take on.</h2>
                    <p class="reveal">The work stays expressive, but it never loses purpose. Every choice is made to strengthen recognition, usability, and the confidence of the people behind the brand.</p>
                  </div>
                  ${o("dark","reveal")}
                </div>

                <div class="about-values-grid">
                  ${f.map(e=>`
                        <article class="about-value-card reveal" style="--service-bg:${e.bg};--service-fg:${e.fg};">
                          <div class="about-value-card__icon-wrap">
                            <img class="service-card__icon ${e.invert}" src="${e.icon}" alt="" aria-hidden="true" />
                          </div>
                          <h3>${e.title}</h3>
                          <p>${e.body}</p>
                        </article>
                      `).join("")}
                </div>
              </div>
            </section>

            <section class="about-process-section" id="our-process">
              <div class="container">
                <div class="section-heading section-heading--compact section-heading--light">
                  <div>
                    <h2 class="reveal">How we move from first<br />idea to finished launch.</h2>
                    <p class="reveal">Every project is built to stay collaborative, fast, and clear from first conversation to final handoff.</p>
                  </div>
                  ${o("light","reveal")}
                </div>

                <div class="about-process-grid">
                  ${$.map(e=>`
                        <article class="process-card reveal">
                          <div class="process-card__number">${e.number}</div>
                          <h3>${e.title}</h3>
                          <p>${e.body}</p>
                        </article>
                      `).join("")}
                </div>
              </div>
            </section>

            <section class="about-spotlight-section">
              <div class="container">
                <div class="about-spotlight">
                  <div class="about-spotlight__copy reveal">
                    <h2>Built to give ambitious<br />teams real momentum.</h2>
                    <p>Whether we are shaping a fresh identity or sharpening a product website, we build systems that feel distinctive on the surface and dependable underneath.</p>
                    ${t("See case studies","orange",i("home","#case-studies"))}
                  </div>

                  <div class="frame about-spotlight__media reveal">
                    <img src="${a}/project-2.png" alt="Featured project interface layouts displayed on mobile screens" />
                  </div>
                </div>
              </div>
            </section>

            ${h("about",["Tell us what you're","building next."])}
            ${p("about")}
          </div>
        `;c==="home"&&window.location.hash==="#about-us"&&window.location.replace(i("about")),document.title=c==="about"?"Pixel Symmetry | About Us":"Pixel Symmetry",document.getElementById("root").innerHTML=c==="about"?w():_(),window.requestAnimationFrame(()=>{window.setTimeout(()=>{if(!window.location.hash){window.scrollTo(0,0);return}const e=document.getElementById(window.location.hash.slice(1));e&&e.scrollIntoView()},80)})}else k(()=>import("./main.js"),__vite__mapDeps([0,1]),import.meta.url);
