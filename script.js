
// /* Goodluck Suppliers: data-driven rendering, motion and quotation form */

// // ==========================================
// // 1. BUSINESS CONFIGURATION
// // ==========================================

// const PHONE_EMAIL = 'goodluck_supplier@yahoo.in';

// const CATS = [
//   ['Paints', 'paint-bucket', 'Interior and exterior paints for commercial spaces.'],
//   ['Silicon & Sealants', 'droplet', 'Silicones and sealants for fittings, glazing and joints.'],
//   ['Electrical', 'zap', 'Wires, switchgear, lighting and batteries.'],
//   ['Tools', 'wrench', 'Hand tools and power tools for maintenance teams.'],
//   ['Safety Items', 'hard-hat', 'Protective and safety supplies for facilities.'],
//   ['Hardware', 'hammer', 'Fasteners and general hardware.'],
//   ['Plumbing & Pipe Fittings', 'pipette', 'Pipes, fittings and plumbing consumables.']
// ];

// const BRANDS = {
//   'Paints': ['Asian Paints', 'Jotun', 'Dulux', 'Birla Cements'],
//   'Silicon & Sealants': ['Wacker', 'Soudal', 'Fevi Seal',"Dowsil"],
//   'Electrical': ['Philips', 'Panasonic', 'Polycab', 'Anchor', 'Duracell',"Schinder","Legrand"],
//   'Tools': ['Taparia', 'Bosch', 'JK', 'Yuri'],
//   'Safety Items': ['3M',"Udyogi","Karam","Heapro"],
//   "Plumbing" : ["Astral","Prince","Finolex","Jaguar","Hindware","Cera"]
// };

// const PRODUCTS = [
//   ['Copper House Wire 1.5 sq mm', 'Electrical', '30', 'Metre'],
//   ['Single Pole MCB 16A', 'Electrical', '179', 'Piece'],
//   ['PVC Pipe 2 inch', 'Plumbing', '95', 'Metre'],
//   ['MS Hex Nuts & Bolts', 'Hardware', '75', 'Kg'],
//   ['Interior Emulsion Paint 20L', 'Paints', '2,600', 'Bucket'],
//   ['Adjustable Spanner 10 inch', 'Tools', '350', 'Piece'],
//   ['LED Bulb 9W', 'Electrical', '89', 'Piece'],
//   ['PVC Solvent Cement', 'Plumbing', '140', 'Tin']
// ];


// // ==========================================
// // 2. HELPER FUNCTIONS
// // ==========================================

// const $ = (s, r = document) => r.querySelector(s);
// const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// const esc = t => String(t).replace(/[&<>"]/g, c => ({
//   '&': '&amp;',
//   '<': '&lt;',
//   '>': '&gt;',
//   '"': '&quot;'
// }[c]));


// // ==========================================
// // 3. RENDER WEBSITE CONTENT
// // ==========================================

// function render() {

//   // Render categories
//   $('#cats').innerHTML = CATS.map(([n, i, d]) => `
//     <article class="cat rv">
//       <i data-lucide="${i}"></i>
//       <h3>${esc(n)}</h3>
//       <p>${d}</p>
//       <a href="#quote" data-enq="${esc(n)}">Enquire</a>
//     </article>
//   `).join('');


//   // Render brands
//   $('#brandGrid').innerHTML = Object.entries(BRANDS).map(([c, b]) => `
//     <div class="bgroup rv">
//       <b>${esc(c)}</b>
//       <div class="blist">
//         ${b.map(x => `<span class="brand">${esc(x)}</span>`).join('')}
//       </div>
//     </div>
//   `).join('');


//   // Render footer categories
//   $('#fcats').innerHTML = CATS.map(c => `
//     <a href="#categories">${esc(c[0])}</a>
//   `).join('');


//   // Render product filters
//   const cats = ['All', ...new Set(PRODUCTS.map(p => p[1]))];

//   $('#filters').innerHTML = cats.map((c, i) => `
//     <button class="fb${i ? '' : ' on'}" data-f="${esc(c)}">
//       ${esc(c)}
//     </button>
//   `).join('');


//   // Render products
//   const ic = {
//     Electrical: 'zap',
//     Plumbing: 'pipette',
//     Hardware: 'hammer',
//     Paints: 'paint-bucket',
//     Tools: 'wrench'
//   };

//   $('#prods').innerHTML = PRODUCTS.map(([n, c, p, u]) => `
//     <article class="prod rv" data-c="${esc(c)}" data-n="${esc(n.toLowerCase())}">
//       <i data-lucide="${ic[c] || 'package'}"></i>
//       <span class="tag">${esc(c)}</span>
//       <h3>${esc(n)}</h3>
//       <div class="price">₹${p} <small>/ ${u}</small></div>
//       <button type="button" data-enq="${esc(n)}">Enquire</button>
//     </article>
//   `).join('');

// }


// // ==========================================
// // 4. PRODUCT CATALOGUE SEARCH AND FILTER
// // ==========================================

// function catalogue() {

//   let f = 'All';

//   const apply = () => {

//     const q = $('#search').value.trim().toLowerCase();

//     let k = 0;

//     $$('.prod').forEach(el => {

//       const ok =
//         (f === 'All' || el.dataset.c === f) &&
//         el.dataset.n.includes(q);

//       el.hidden = !ok;

//       if (ok) k++;

//     });

//     $('#empty').hidden = k > 0;

//   };


//   $('#search').addEventListener('input', apply);


//   $('#filters').addEventListener('click', e => {

//     const b = e.target.closest('.fb');

//     if (!b) return;

//     $$('.fb').forEach(x => x.classList.remove('on'));

//     b.classList.add('on');

//     f = b.dataset.f;

//     apply();

//   });

// }


// // ==========================================
// // 5. PRODUCT ENQUIRY BUTTONS
// // ==========================================

// function enquire() {

//   document.addEventListener('click', e => {

//     const a = e.target.closest('[data-enq]');

//     if (!a) return;

//     const t = $('#qf [name=products]');

//     if (!t.value.includes(a.dataset.enq)) {

//       t.value += (t.value ? '\n' : '') + a.dataset.enq;

//     }

//     if (a.tagName === 'BUTTON') {

//       $('#quote').scrollIntoView({
//         behavior: 'smooth'
//       });

//       setTimeout(() => {
//         t.focus({ preventScroll: true });
//       }, 600);

//     }

//   });

// }


// // ==========================================
// // 6. NAVIGATION AND MOBILE MENU
// // ==========================================

// function nav() {

//   const n = $('#nav');
//   const m = $('#menu');
//   const b = $('#burger');
//   const ind = $('#ind');

//   const links = $$('a', m);


//   const move = a => {

//     if (!a) return;

//     ind.style.left = a.offsetLeft + 'px';
//     ind.style.width = a.offsetWidth + 'px';

//   };


//   addEventListener('scroll', () => {

//     n.classList.toggle('on', scrollY > 20);

//   }, { passive: true });


//   b.addEventListener('click', () => {

//     const o = m.classList.toggle('open');

//     b.setAttribute('aria-expanded', o);

//   });


//   links.forEach(a => {

//     a.addEventListener('click', () => {

//       m.classList.remove('open');

//       b.setAttribute('aria-expanded', false);

//     });

//     a.addEventListener('mouseenter', () => move(a));

//   });


//   m.addEventListener('mouseleave', () => {

//     move($('a.cur', m));

//   });


//   const io = new IntersectionObserver(es => {

//     es.forEach(e => {

//       if (e.isIntersecting) {

//         links.forEach(a => {

//           a.classList.toggle(
//             'cur',
//             a.hash === '#' + e.target.id
//           );

//         });

//         move($('a.cur', m));

//       }

//     });

//   }, {
//     rootMargin: '-45% 0px -50% 0px'
//   });


//   links.forEach(a => {

//     const s = $(a.hash);

//     if (s) io.observe(s);

//   });

// }


// // ==========================================
// // 7. SCROLL REVEAL ANIMATIONS
// // ==========================================

// function reveal() {

//   const io = new IntersectionObserver(es => {

//     es.forEach(e => {

//       if (e.isIntersecting) {

//         e.target.classList.add('in');

//         io.unobserve(e.target);

//       }

//     });

//   }, {
//     threshold: .15
//   });


//   $$('.rv').forEach(el => {

//     const sib = [...el.parentElement.children].indexOf(el);

//     el.style.setProperty(
//       '--d',
//       Math.min(sib, 6) * .08 + 's'
//     );

//     io.observe(el);

//   });

// }


// // ==========================================
// // 8. QUOTATION FORM + EMAIL + WHATSAPP
// // ==========================================

// // function form() {

// //   const f = $('#qf');
// //   const err = $('#err');


// //   // Field names for validation messages
// //   const L = {

// //     name: 'Customer name',
// //     company: 'Company name',
// //     phone: 'Phone number',
// //     email: 'Email address',
// //     products: 'Products required',
// //     qty: 'Quantity',
// //     extra: 'Additional requirements'

// //   };


// //   // Create quotation message
// //   const msg = d => `Quotation request

// // Name: ${d.name}
// // Company: ${d.company}
// // Phone: ${d.phone}
// // Email: ${d.email}

// // Products required:
// // ${d.products}

// // Quantity: ${d.qty}

// // Additional requirements:
// // ${d.extra || 'None'}`;


// //   // Validate form fields
// //   const valid = () => {

// //     const d = Object.fromEntries(new FormData(f));

// //     let bad = [];


// //     $$('[required]', f).forEach(i => {

// //       const v = i.value.trim();

// //       const no =
// //         !v ||
// //         (
// //           i.type === 'email' &&
// //           !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
// //         ) ||
// //         (
// //           i.type === 'tel' &&
// //           v.replace(/\D/g, '').length < 8
// //         );


// //       i.classList.toggle('bad', no);

// //       if (no) bad.push(L[i.name] || i.name);

// //     });


// //     if (bad.length) {

// //       err.textContent =
// //         'Please complete: ' + bad.join(', ') + '.';

// //       return null;

// //     }


// //     err.textContent = '';


// //     Object.keys(d).forEach(k => {

// //       d[k] = String(d[k] ?? '').trim();

// //     });


// //     return d;

// //   };


// //   // Prevent default form submission and page reload
// //   f.addEventListener('submit', e => {

// //     e.preventDefault();

// //   });


// //   // Handle email and WhatsApp buttons
// //   $$('[data-send]', f).forEach(b => {

// //     b.addEventListener('click', e => {

// //       e.preventDefault();


// //       // Validate customer information
// //       const d = valid();

// //       if (!d) return;


// //       const subject =
// //         'Quotation Request from ' +
// //         d.company + ' (' + d.name + ')';

// //       const body = msg(d);


// //       // --------------------------------------
// //       // EMAIL ENQUIRY - OPEN GMAIL COMPOSE
// //       // --------------------------------------

// //       if (b.dataset.send === 'mail') {

// //         const gmailURL =
// //           'https://mail.google.com/mail/?view=cm&fs=1' +
// //           '&to=' + encodeURIComponent(PHONE_EMAIL) +
// //           '&su=' + encodeURIComponent(subject) +
// //           '&body=' + encodeURIComponent(body);


// //         // Open Gmail in a new browser tab
// //         const newTab = window.open(gmailURL, '_blank');


// //         // Fallback if browser blocks the new tab
// //         if (!newTab) {

// //           window.location.href =
// //             `mailto:${PHONE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// //         }

// //       }


// //       // --------------------------------------
// //       // WHATSAPP ENQUIRY
// //       // --------------------------------------

// //       else {

// //         const whatsappURL =
// //           `https://wa.me/${b.dataset.send}?text=${encodeURIComponent(body)}`;

// //         window.open(whatsappURL, '_blank');

// //       }

// //     });

// //   });

// // }



// function form() {

//   const f = $('#qf');
//   const err = $('#err');

//   const L = {
//     name: 'Customer name',
//     company: 'Company name',
//     phone: 'Phone number',
//     email: 'Email address',
//     products: 'Products required',
//     qty: 'Quantity',
//     extra: 'Additional requirements'
//   };

//   // Build quotation message
//   const msg = d => `Quotation request

// Name: ${d.name}
// Company: ${d.company}
// Phone: ${d.phone}
// Email: ${d.email}

// Products required:
// ${d.products}

// Quantity: ${d.qty}

// Additional requirements:
// ${d.extra || 'None'}`;

//   // Validate form
//   const valid = () => {

//     const d = Object.fromEntries(new FormData(f));
//     let bad = [];

//     $$('[required]', f).forEach(i => {

//       const v = i.value.trim();

//       const no =
//         !v ||
//         (i.type === 'email' &&
//           !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) ||
//         (i.type === 'tel' &&
//           v.replace(/\D/g, '').length < 8);

//       i.classList.toggle('bad', no);

//       if (no) bad.push(L[i.name] || i.name);

//     });

//     if (bad.length) {
//       err.textContent =
//         'Please complete: ' + bad.join(', ') + '.';
//       return null;
//     }

//     err.textContent = '';

//     Object.keys(d).forEach(k => {
//       d[k] = String(d[k] ?? '').trim();
//     });

//     return d;
//   };

//   // Prevent page reload
//   f.addEventListener('submit', e => {
//     e.preventDefault();
//   });

//   // Email and WhatsApp buttons
//   $$('[data-send]', f).forEach(b => {

//     b.addEventListener('click', e => {

//       e.preventDefault();

//       const d = valid();
//       if (!d) return;

//       const subject =
//         'Quotation Request from ' +
//         d.company + ' (' + d.name + ')';

//       const body = msg(d);

//       // Encode email information
//       const mailtoURL =
//         `mailto:${PHONE_EMAIL}` +
//         `?subject=${encodeURIComponent(subject)}` +
//         `&body=${encodeURIComponent(body)}`;

//       // ==================================
//       // EMAIL: MOBILE + DESKTOP SUPPORT
//       // ==================================

//       if (b.dataset.send === 'mail') {

//         const isMobile =
//           /Android|iPhone|iPad|iPod|Mobile/i.test(
//             navigator.userAgent
//           );

//         if (isMobile) {

//           // Mobile: open the device's default email app.
//           // Gmail can be selected as the default email app.
//           window.location.href = mailtoURL;

//         } else {

//           // Desktop/laptop: open Gmail compose in browser.
//           const gmailURL =
//             'https://mail.google.com/mail/?view=cm&fs=1' +
//             '&to=' + encodeURIComponent(PHONE_EMAIL) +
//             '&su=' + encodeURIComponent(subject) +
//             '&body=' + encodeURIComponent(body);

//           const newTab = window.open(
//             gmailURL,
//             '_blank',
//             'noopener,noreferrer'
//           );

//           // If browser blocks the new tab, use default email app.
//           if (!newTab) {
//             window.location.href = mailtoURL;
//           }

//         }

//       }

//       // ==================================
//       // WHATSAPP SUPPORT
//       // ==================================

//       else {

//         const whatsappURL =
//           `https://wa.me/${b.dataset.send}` +
//           `?text=${encodeURIComponent(body)}`;

//         window.open(
//           whatsappURL,
//           '_blank',
//           'noopener,noreferrer'
//         );

//       }

//     });

//   });

// }


// // ==========================================
// // 9. INITIALISE WEBSITE
// // ==========================================

// document.addEventListener('DOMContentLoaded', () => {

//   render();

//   catalogue();

//   enquire();

//   nav();

//   reveal();

//   form();


//   // Dynamic copyright year
//   $('#yr').textContent = new Date().getFullYear();


//   // Initialise Lucide icons
//   window.lucide && lucide.createIcons();

// });


// // Refresh Lucide icons after page load
// addEventListener('load', () => {

//   window.lucide && lucide.createIcons();

// });




/* Goodluck Suppliers: Website functionality */

// ==========================================
// 1. BUSINESS CONFIGURATION
// ==========================================

const PHONE_EMAIL = 'goodluck_supplier@yahoo.in';

const CATS = [
    ['Paints', 'paint-bucket', 'Interior and exterior paints for commercial spaces.'],
    ['Silicon & Sealants', 'droplet', 'Silicones and sealants for fittings, glazing and joints.'],
    ['Electrical', 'zap', 'Wires, switchgear, lighting and batteries.'],
    ['Tools', 'wrench', 'Hand tools and power tools for maintenance teams.'],
    ['Safety Items', 'hard-hat', 'Protective and safety supplies for facilities.'],
    ['Hardware', 'hammer', 'Fasteners and general hardware.'],
    ['Plumbing & Pipe Fittings', 'pipette', 'Pipes, fittings and plumbing consumables.']
];

const BRANDS = {
    'Paints': ['Asian Paints', 'Jotun', 'Dulux', 'Birla Cements'],
    'Silicon & Sealants': ['Wacker', 'Soudal', 'Fevi Seal', 'Dowsil'],
    'Electrical': ['Philips', 'Panasonic', 'Polycab', 'Anchor', 'Duracell', 'Schinder', 'Legrand'],
    'Tools': ['Taparia', 'Bosch', 'JK', 'Yuri'],
    'Safety Items': ['3M', 'Udyogi', 'Karam', 'Heapro'],
    'Plumbing': ['Astral', 'Prince', 'Finolex', 'Jaguar', 'Hindware', 'Cera']
};


// ==========================================
// 2. HELPER FUNCTIONS
// ==========================================

const $ = (s, r = document) => r.querySelector(s);

const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const esc = t => String(t).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
}[c]));


// ==========================================
// 3. RENDER WEBSITE CONTENT
// ==========================================

function render() {

    // Render categories

    $('#cats').innerHTML = CATS.map(([n, i, d]) => `
        <article class="cat rv">
            <i data-lucide="${i}"></i>
            <h3>${esc(n)}</h3>
            <p>${esc(d)}</p>
            <a href="#quote" data-enq="${esc(n)}">Enquire</a>
        </article>
    `).join('');


    // Render brands

    $('#brandGrid').innerHTML = Object.entries(BRANDS).map(([c, b]) => `
        <div class="bgroup rv">
            <b>${esc(c)}</b>

            <div class="blist">
                ${b.map(x => `
                    <span class="brand">${esc(x)}</span>
                `).join('')}
            </div>
        </div>
    `).join('');


    // Render footer categories

    $('#fcats').innerHTML = CATS.map(c => `
        <a href="#categories">${esc(c[0])}</a>
    `).join('');

}


// ==========================================
// 4. CATEGORY ENQUIRY BUTTONS
// ==========================================

function enquire() {

    document.addEventListener('click', e => {

        const a = e.target.closest('[data-enq]');

        if (!a) return;

        const t = $('#qf [name=products]');

        if (!t.value.includes(a.dataset.enq)) {

            t.value += (t.value ? '\n' : '') + a.dataset.enq;

        }

    });

}


// ==========================================
// 5. NAVIGATION AND MOBILE MENU
// ==========================================

function nav() {

    const n = $('#nav');
    const m = $('#menu');
    const b = $('#burger');
    const ind = $('#ind');

    const links = $$('a', m);

    const move = a => {

        if (!a) return;

        ind.style.left = a.offsetLeft + 'px';
        ind.style.width = a.offsetWidth + 'px';

    };


    addEventListener('scroll', () => {

        n.classList.toggle('on', scrollY > 20);

    }, { passive: true });


    b.addEventListener('click', () => {

        const o = m.classList.toggle('open');

        b.setAttribute('aria-expanded', o);

    });


    links.forEach(a => {

        a.addEventListener('click', () => {

            m.classList.remove('open');

            b.setAttribute('aria-expanded', false);

        });

        a.addEventListener('mouseenter', () => move(a));

    });


    m.addEventListener('mouseleave', () => {

        move($('a.cur', m));

    });


    const io = new IntersectionObserver(es => {

        es.forEach(e => {

            if (e.isIntersecting) {

                links.forEach(a => {

                    a.classList.toggle(
                        'cur',
                        a.hash === '#' + e.target.id
                    );

                });

                move($('a.cur', m));

            }

        });

    }, {
        rootMargin: '-45% 0px -50% 0px'
    });


    links.forEach(a => {

        const s = $(a.hash);

        if (s) io.observe(s);

    });

}


// ==========================================
// 6. SCROLL REVEAL ANIMATIONS
// ==========================================

function reveal() {

    const io = new IntersectionObserver(es => {

        es.forEach(e => {

            if (e.isIntersecting) {

                e.target.classList.add('in');

                io.unobserve(e.target);

            }

        });

    }, {
        threshold: .15
    });


    $$('.rv').forEach(el => {

        const sib = [...el.parentElement.children].indexOf(el);

        el.style.setProperty(
            '--d',
            Math.min(sib, 6) * .08 + 's'
        );

        io.observe(el);

    });

}


// ==========================================
// 7. QUOTATION FORM + EMAIL + WHATSAPP
// ==========================================

function form() {

    const f = $('#qf');
    const err = $('#err');

    const L = {
        name: 'Customer name',
        company: 'Company name',
        phone: 'Phone number',
        email: 'Email address',
        products: 'Products required',
        qty: 'Quantity'
    };


    // Create quotation message

    const msg = d => `Quotation request

Name: ${d.name}
Company: ${d.company}
Phone: ${d.phone}
Email: ${d.email}

Products required:
${d.products}

Quantity: ${d.qty}

Additional requirements:
${d.extra || 'None'}`;


    // Validate form

    const valid = () => {

        const d = Object.fromEntries(new FormData(f));

        let bad = [];

        $$('[required]', f).forEach(i => {

            const v = i.value.trim();

            const no =
                !v ||
                (
                    i.type === 'email' &&
                    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)
                ) ||
                (
                    i.type === 'tel' &&
                    v.replace(/\D/g, '').length < 8
                );

            i.classList.toggle('bad', no);

            if (no) bad.push(L[i.name] || i.name);

        });


        if (bad.length) {

            err.textContent =
                'Please complete: ' + bad.join(', ') + '.';

            return null;

        }


        err.textContent = '';

        Object.keys(d).forEach(k => {

            d[k] = String(d[k] ?? '').trim();

        });

        return d;

    };


    // Prevent default form submission

    f.addEventListener('submit', e => {

        e.preventDefault();

    });


    // Handle email and WhatsApp buttons

    $$('[data-send]', f).forEach(b => {

        b.addEventListener('click', e => {

            e.preventDefault();

            const d = valid();

            if (!d) return;


            const subject =
                'Quotation Request from ' +
                d.company + ' (' + d.name + ')';

            const body = msg(d);


            // EMAIL FUNCTIONALITY

            if (b.dataset.send === 'mail') {

                const mailtoURL =
                    `mailto:${PHONE_EMAIL}` +
                    `?subject=${encodeURIComponent(subject)}` +
                    `&body=${encodeURIComponent(body)}`;


                const isMobile =
                    /Android|iPhone|iPad|iPod|Mobile/i.test(
                        navigator.userAgent
                    );


                if (isMobile) {

                    // Mobile: open default email application

                    window.location.href = mailtoURL;

                } else {

                    // Desktop: open Gmail in browser

                    const gmailURL =
                        'https://mail.google.com/mail/?view=cm&fs=1' +
                        '&to=' + encodeURIComponent(PHONE_EMAIL) +
                        '&su=' + encodeURIComponent(subject) +
                        '&body=' + encodeURIComponent(body);

                    const newTab = window.open(
                        gmailURL,
                        '_blank'
                    );

                    if (!newTab) {

                        window.location.href = mailtoURL;

                    }

                }

            }


            // WHATSAPP FUNCTIONALITY

            else {

                const whatsappURL =
                    `https://wa.me/${b.dataset.send}` +
                    `?text=${encodeURIComponent(body)}`;

                window.open(whatsappURL, '_blank');

            }

        });

    });

}


// ==========================================
// 8. INITIALISE WEBSITE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    render();

    enquire();

    nav();

    reveal();

    form();


    // Dynamic copyright year

    $('#yr').textContent = new Date().getFullYear();


    // Initialise Lucide icons

    window.lucide && lucide.createIcons();

});


// Refresh icons after page load

addEventListener('load', () => {

    window.lucide && lucide.createIcons();

});
