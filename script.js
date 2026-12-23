(function () {
  'use strict';

  var WHATSAPP_NUMBER = '2348000000000';
  var STORAGE_KEY = 'joy_signature_last_booking_v1';

  var SERVICE_TITLES = {
    'nail-art': 'Nail Art and Extensions',
    'mani-pedi': 'Manicure and Pedicure',
    eyelashes: 'Eyelash Extensions',
  };

  var PORTFOLIO_ITEMS = [
    {
      id: 'lavender-stiletto',
      title: 'Lavender Pearl Stiletto',
      category: 'Good Nails Only',
      serviceId: 'nail-art',
      webpSrc: './assets/images/hero_lavender_stiletto_1797837039309.webp',
      jpgSrc: './assets/images/hero_lavender_stiletto_1797837039309.jpg',
      alt: 'Glossy lavender stiletto acrylic nails with subtle pearl finish against off-white linen',
      caption: 'Long sculpted stiletto extensions glazed with a soft iridescent lavender sheen.',
      finishDetail: 'Acrylic extension · Pearl chrome glaze',
    },
    {
      id: 'crimson-french',
      title: 'Cherry Red French Tips',
      category: 'Good Nails Only',
      serviceId: 'nail-art',
      webpSrc: './assets/images/portfolio_red_french_1797837038768.webp',
      jpgSrc: './assets/images/portfolio_red_french_1797837038768.jpg',
      alt: 'Sleek almond nails with glossy cherry red French tips over a sheer milky nude base',
      caption: 'Sharp almond silhouette with a crisp cherry-red French tip over a translucent nude base.',
      finishDetail: 'Almond gel · Glossy French tip',
    },
    {
      id: 'blush-chrome',
      title: 'Blush Chrome & Gold Leaf',
      category: 'Pink Lovers',
      serviceId: 'nail-art',
      webpSrc: './assets/images/portfolio_pink_chrome_1797837039380.webp',
      jpgSrc: './assets/images/portfolio_pink_chrome_1797837039380.jpg',
      alt: 'Medium coffin blush pink nails with pearl chrome shimmer and delicate rose gold foil accents',
      caption: 'Soft baby-pink medium coffin extensions finished with mirror pearl sheen and fine rose gold foil.',
      finishDetail: 'Coffin extensions · Minimal foil art',
    },
    {
      id: 'rose-pearl-art',
      title: 'Rose Jelly & Pearl 3D Art',
      category: 'Pink Lovers',
      serviceId: 'nail-art',
      webpSrc: './assets/images/portfolio_rose_art_1797837040012.webp',
      jpgSrc: './assets/images/portfolio_rose_art_1797837040012.jpg',
      alt: 'Translucent dusty rose almond nails decorated with dainty micro pearls and clear 3D dewdrop gel art',
      caption: 'Dusty rose jelly base dressed with hand-placed micro pearls and clear sculpted dewdrop textures.',
      finishDetail: 'Almond gel · 3D pearl detailing',
    },
    {
      id: 'clean-spa-mani',
      title: 'Sheer Milky Rose Manicure',
      category: 'Good Nails Only',
      serviceId: 'mani-pedi',
      webpSrc: './assets/images/portfolio_mani_pedi_1797837039450.webp',
      jpgSrc: './assets/images/portfolio_mani_pedi_1797837039450.jpg',
      alt: 'Impeccably groomed short squoval nails with clean sheer milky rose gloss manicure on a crisp white towel',
      caption: 'Precision cuticle work, balanced squoval shaping, and a breathable milky rose gloss finish.',
      finishDetail: 'Manicure & grooming · Cuticle care',
    },
    {
      id: 'wispy-volume-lashes',
      title: 'Wispy Hybrid Volume Lashes',
      category: 'Lashes Lovers',
      serviceId: 'eyelashes',
      webpSrc: './assets/images/portfolio_volume_lashes_1797837040310.webp',
      jpgSrc: './assets/images/portfolio_volume_lashes_1797837040310.jpg',
      alt: 'Editorial macro close-up of wispy hybrid volume eyelash extensions with natural feathered curls',
      caption: 'Feathered, lightweight curl mapping crafted for soft everyday definition or evening fullness.',
      finishDetail: 'Lash extensions · Style options TBD',
    },
  ];

  var LASH_GUIDE = [
    {
      name: 'Classic Set',
      detail: 'Natural one-to-one lengthening for effortless everyday wear. Final pricing TBD.',
    },
    {
      name: 'Hybrid Set',
      detail: 'Balanced blend of single lashes and soft fans for light wispy texture. Final pricing TBD.',
    },
    {
      name: 'Volume Set',
      detail: 'Full, plush fanned coverage tailored for special occasions and bold definition. Final pricing TBD.',
    },
  ];

  var activeFilter = 'All';
  var visibleItems = PORTFOLIO_ITEMS.slice();
  var lightboxIndex = 0;
  var selectedLocation = 'Studio';
  var referenceLook = '';

  // Elements
  var portfolioGrid = document.getElementById('portfolioGrid');
  var filterTabs = document.getElementById('filterTabs');

  var lightbox = document.getElementById('lightbox');
  var lightboxMeta = document.getElementById('lightboxMeta');
  var lightboxSourceWebp = document.getElementById('lightboxSourceWebp');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxTitle = document.getElementById('lightboxTitle');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');
  var lightboxPrev = document.getElementById('lightboxPrev');
  var lightboxNext = document.getElementById('lightboxNext');
  var lightboxBookBtn = document.getElementById('lightboxBookBtn');

  var bookingForm = document.getElementById('bookingForm');
  var bookingName = document.getElementById('bookingName');
  var bookingPhone = document.getElementById('bookingPhone');
  var bookingService = document.getElementById('bookingService');
  var bookingDate = document.getElementById('bookingDate');
  var bookingTime = document.getElementById('bookingTime');
  var locationButtons = document.querySelectorAll('.toggle-btn');
  var travelNote = document.getElementById('travelNote');
  var formError = document.getElementById('formError');
  var referenceBanner = document.getElementById('referenceBanner');
  var referenceLabel = document.getElementById('referenceLabel');
  var clearReferenceBtn = document.getElementById('clearReferenceBtn');

  var bookingConfirmation = document.getElementById('bookingConfirmation');
  var confirmationSummary = document.getElementById('confirmationSummary');
  var confirmWhatsAppBtn = document.getElementById('confirmWhatsAppBtn');
  var editRequestBtn = document.getElementById('editRequestBtn');

  var currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  if (bookingDate) {
    bookingDate.min = new Date().toISOString().split('T')[0];
  }

  // Hero & static image fallback
  document.querySelectorAll('[data-image-fallback] img').forEach(function (img) {
    img.addEventListener('error', function () {
      var container = img.closest('[data-image-fallback]');
      var label = container ? container.getAttribute('data-image-fallback') : img.alt;
      var pic = img.closest('picture');
      if (pic && pic.parentNode) {
        var fallback = document.createElement('div');
        fallback.className = 'image-fallback';
        fallback.setAttribute('role', 'img');
        fallback.setAttribute('aria-label', img.alt);
        fallback.textContent = label || img.alt;
        pic.parentNode.replaceChild(fallback, pic);
      }
    });
  });

  function scrollToBooking() {
    var target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }

  function setReferenceLook(label) {
    referenceLook = label || '';
    if (referenceLook) {
      referenceLabel.textContent = referenceLook;
      referenceBanner.hidden = false;
    } else {
      referenceLabel.textContent = '';
      referenceBanner.hidden = true;
    }
  }

  function preselectService(serviceId, lookLabel) {
    if (bookingService && SERVICE_TITLES[serviceId]) {
      bookingService.value = serviceId;
    }
    setReferenceLook(lookLabel || '');
    // Show form if user previously submitted
    bookingConfirmation.hidden = true;
    bookingForm.hidden = false;
    scrollToBooking();
  }

  document.querySelectorAll('[data-scroll-book]').forEach(function (btn) {
    btn.addEventListener('click', scrollToBooking);
  });

  document.querySelectorAll('[data-book-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      preselectService(btn.getAttribute('data-book-service'), '');
    });
  });

  if (clearReferenceBtn) {
    clearReferenceBtn.addEventListener('click', function () {
      setReferenceLook('');
    });
  }

  // Portfolio rendering
  function renderPortfolio() {
    visibleItems =
      activeFilter === 'All'
        ? PORTFOLIO_ITEMS.slice()
        : PORTFOLIO_ITEMS.filter(function (item) {
            return item.category === activeFilter;
          });

    var isLashesTab = activeFilter === 'Lashes Lovers';
    portfolioGrid.innerHTML = '';

    visibleItems.forEach(function (item, idx) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'portfolio-card' + (isLashesTab ? ' is-wide' : '');
      button.setAttribute('aria-label', 'View ' + item.title + ' full size');

      var thumb = document.createElement('div');
      thumb.className = 'portfolio-thumb';

      var picture = document.createElement('picture');
      var source = document.createElement('source');
      source.srcset = item.webpSrc;
      source.type = 'image/webp';
      var img = document.createElement('img');
      img.src = item.jpgSrc;
      img.alt = item.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.className = 'portfolio-img';
      img.addEventListener('error', function () {
        var fallback = document.createElement('div');
        fallback.className = 'image-fallback';
        fallback.textContent = item.title;
        if (picture.parentNode) {
          picture.parentNode.replaceChild(fallback, picture);
        }
      });

      picture.appendChild(source);
      picture.appendChild(img);
      thumb.appendChild(picture);

      var expand = document.createElement('span');
      expand.className = 'portfolio-expand';
      expand.setAttribute('aria-hidden', 'true');
      expand.innerHTML =
        '<svg class="icon-sm" viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
      thumb.appendChild(expand);

      var title = document.createElement('h3');
      title.className = 'portfolio-card-title';
      title.textContent = item.title;

      var meta = document.createElement('p');
      meta.className = 'portfolio-card-meta';
      var catSpan = document.createElement('span');
      catSpan.textContent = item.category;
      meta.appendChild(catSpan);

      var detailSpan = document.createElement('span');
      detailSpan.className = 'portfolio-detail-desktop';
      detailSpan.textContent = ' · ' + item.finishDetail;
      meta.appendChild(detailSpan);

      button.appendChild(thumb);
      button.appendChild(title);
      button.appendChild(meta);

      button.addEventListener('click', function () {
        openLightbox(idx);
      });

      portfolioGrid.appendChild(button);
    });

    if (isLashesTab) {
      var guide = document.createElement('div');
      guide.className = 'lash-guide-card';

      var top = document.createElement('div');
      var eyebrow = document.createElement('p');
      eyebrow.className = 'eyebrow';
      eyebrow.textContent = 'Lash Menu Placeholder';

      var heading = document.createElement('h3');
      heading.className = 'lash-guide-title';
      heading.textContent = 'Choose your preferred lash finish';

      var list = document.createElement('div');
      list.className = 'lash-guide-list';
      LASH_GUIDE.forEach(function (opt) {
        var row = document.createElement('div');
        row.className = 'lash-guide-item';
        var name = document.createElement('p');
        name.className = 'lash-guide-name';
        name.textContent = opt.name;
        var desc = document.createElement('p');
        desc.className = 'lash-guide-desc';
        desc.textContent = opt.detail;
        row.appendChild(name);
        row.appendChild(desc);
        list.appendChild(row);
      });

      top.appendChild(eyebrow);
      top.appendChild(heading);
      top.appendChild(list);

      var cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'btn btn-primary btn-lg lash-guide-cta';
      cta.textContent = 'Request Lash Appointment';
      cta.addEventListener('click', function () {
        preselectService('eyelashes', '');
      });

      guide.appendChild(top);
      guide.appendChild(cta);
      portfolioGrid.appendChild(guide);
    }
  }

  if (filterTabs) {
    filterTabs.addEventListener('click', function (event) {
      var btn = event.target.closest('.filter-tab');
      if (!btn) return;
      activeFilter = btn.getAttribute('data-filter') || 'All';
      filterTabs.querySelectorAll('.filter-tab').forEach(function (tab) {
        var isActive = tab === btn;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });
      renderPortfolio();
    });
  }

  // Lightbox
  function updateLightboxContent() {
    var item = visibleItems[lightboxIndex];
    if (!item) return;

    lightboxMeta.textContent =
      item.category + ' · ' + (lightboxIndex + 1) + ' / ' + visibleItems.length;
    lightboxSourceWebp.srcset = item.webpSrc;
    lightboxImg.src = item.jpgSrc;
    lightboxImg.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;

    var hasMultiple = visibleItems.length > 1;
    lightboxPrev.hidden = !hasMultiple;
    lightboxNext.hidden = !hasMultiple;
  }

  function openLightbox(index) {
    lightboxIndex = index;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  lightboxPrev.addEventListener('click', function () {
    lightboxIndex = (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxContent();
  });
  lightboxNext.addEventListener('click', function () {
    lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
    updateLightboxContent();
  });
  lightboxBookBtn.addEventListener('click', function () {
    var item = visibleItems[lightboxIndex];
    closeLightbox();
    if (item) {
      window.setTimeout(function () {
        preselectService(item.serviceId, item.title);
      }, 40);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowRight' && visibleItems.length > 1) {
      lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
      updateLightboxContent();
    } else if (event.key === 'ArrowLeft' && visibleItems.length > 1) {
      lightboxIndex = (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
      updateLightboxContent();
    }
  });

  // Location toggle
  locationButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectedLocation = btn.getAttribute('data-location') || 'Studio';
      locationButtons.forEach(function (entry) {
        var active = entry === btn;
        entry.classList.toggle('is-selected', active);
        entry.setAttribute('aria-pressed', String(active));
      });
      travelNote.hidden = selectedLocation !== 'Home Service';
    });
  });

  // Booking confirmation helpers
  function buildWhatsAppUrl(booking) {
    var lines = [
      'Hello Joy Signature, I would like to book an appointment:',
      '• Name: ' + booking.name,
      '• Phone/WhatsApp: ' + booking.phone,
      '• Service: ' + booking.serviceTitle,
    ];
    if (booking.referenceLook) {
      lines.push('• Style Reference: ' + booking.referenceLook);
    }
    lines.push('• Preferred Date: ' + booking.preferredDate);
    lines.push('• Preferred Time: ' + booking.preferredTime);
    lines.push('• Location: ' + booking.locationType);

    return (
      'https://wa.me/' +
      WHATSAPP_NUMBER +
      '?text=' +
      encodeURIComponent(lines.join('\n'))
    );
  }

  function showConfirmation(booking) {
    confirmationSummary.innerHTML = '';
    var rows = [
      ['Name', booking.name],
      ['Phone / WhatsApp', booking.phone],
      ['Service', booking.serviceTitle],
    ];
    if (booking.referenceLook) {
      rows.push(['Reference look', booking.referenceLook]);
    }
    rows.push(['Date & time', booking.preferredDate + ' at ' + booking.preferredTime]);
    rows.push(['Location', booking.locationType]);

    rows.forEach(function (pair) {
      var row = document.createElement('div');
      row.className = 'summary-row';
      var dt = document.createElement('dt');
      dt.textContent = pair[0];
      var dd = document.createElement('dd');
      dd.textContent = pair[1];
      row.appendChild(dt);
      row.appendChild(dd);
      confirmationSummary.appendChild(row);
    });

    confirmWhatsAppBtn.href = buildWhatsAppUrl(booking);
    bookingForm.hidden = true;
    bookingConfirmation.hidden = false;
  }

  function showError(msg) {
    formError.textContent = msg;
    formError.hidden = false;
  }

  bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var trimmedName = bookingName.value.trim();
    var trimmedPhone = bookingPhone.value.trim();
    var chosenDate = bookingDate.value;

    if (!trimmedName) {
      showError('Please enter your name so Joy Signature knows who is booking.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, '').length < 7) {
      showError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!chosenDate) {
      showError('Please pick your preferred appointment date.');
      return;
    }

    formError.hidden = true;

    var record = {
      name: trimmedName,
      phone: trimmedPhone,
      serviceTitle: SERVICE_TITLES[bookingService.value] || 'Nail Art and Extensions',
      preferredDate: chosenDate,
      preferredTime: bookingTime.value,
      locationType: selectedLocation,
      referenceLook: referenceLook || '',
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch (err) {
      // Ignore storage errors in private browsing.
    }

    showConfirmation(record);
  });

  editRequestBtn.addEventListener('click', function () {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // Ignore storage errors.
    }
    bookingConfirmation.hidden = true;
    bookingForm.hidden = false;
  });

  // Restore saved booking mockup if present
  try {
    var savedRaw = window.localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      var parsed = JSON.parse(savedRaw);
      if (parsed && parsed.name && parsed.serviceTitle) {
        showConfirmation(parsed);
      }
    }
  } catch (err) {
    // Ignore storage errors.
  }

  // Initial render
  renderPortfolio();
})();
