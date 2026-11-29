// PT ADVANCED FREIGHT MANAGEMENT GLOBAL LOGISTIC (AFM GL)
// Mobile-First, Section Roll/Drawer (Fungsi Gulung) & Instant WhatsApp RFQ

document.addEventListener('DOMContentLoaded', () => {
  initQuickRfqForm();
  initSectionRolls();
  initInternalAccordions();
  initImageModals();
  initClipboardButtons();
  initMobileMenu();
  initNavAnchorScrollWithAutoUnroll();
  initSharePreview();
  initScrollToTop();
});

// ============================================================
// 1. FUNGSI GULUNG (SECTION ROLL / EXPANDABLE DRAWER)
// ============================================================
function initSectionRolls() {
  const rollSections = document.querySelectorAll('.roll-section');

  rollSections.forEach(sec => {
    const trigger = sec.querySelector('.roll-trigger');
    const badgeText = sec.querySelector('.roll-badge-text');

    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isUnrolled = sec.classList.contains('unrolled');

      if (isUnrolled) {
        sec.classList.remove('unrolled');
        if (badgeText) badgeText.textContent = 'Buka Detail';
      } else {
        sec.classList.add('unrolled');
        if (badgeText) badgeText.textContent = 'Tutup Detail';
      }
    });
  });

  // Global "Buka Semua / Tutup Semua" button if present
  const toggleAllBtn = document.getElementById('toggleAllRollsBtn');
  if (toggleAllBtn) {
    let allOpen = false;
    toggleAllBtn.addEventListener('click', () => {
      allOpen = !allOpen;
      rollSections.forEach(sec => {
        const badgeText = sec.querySelector('.roll-badge-text');
        if (allOpen) {
          sec.classList.add('unrolled');
          if (badgeText) badgeText.textContent = 'Tutup Detail';
        } else {
          sec.classList.remove('unrolled');
          if (badgeText) badgeText.textContent = 'Buka Detail';
        }
      });
      toggleAllBtn.innerHTML = allOpen 
        ? `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/></svg><span>Tutup Semua Bagian</span>`
        : `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg><span>Buka Semua Bagian</span>`;
    });
  }
}

// When user clicks a nav link, auto unroll the target section and scroll
function initNavAnchorScrollWithAutoUnroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      // If the target element is a roll-section or inside one, unroll it
      const parentRoll = targetEl.classList.contains('roll-section') 
        ? targetEl 
        : targetEl.closest('.roll-section');

      if (parentRoll) {
        parentRoll.classList.add('unrolled');
        const badgeText = parentRoll.querySelector('.roll-badge-text');
        if (badgeText) badgeText.textContent = 'Tutup Detail';
      }

      // Smooth scroll after slight delay for DOM expansion
      setTimeout(() => {
        parentRoll?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    });
  });
}

// ============================================================
// 2. INSTANT WHATSAPP RFQ FORM (NO CALCULATOR MATH)
// ============================================================
function initQuickRfqForm() {
  const form = document.getElementById('quickRfqForm');
  const originInput = document.getElementById('rfqOrigin');
  const destInput = document.getElementById('rfqDestination');
  const cargoInput = document.getElementById('rfqCargo');
  const weightInput = document.getElementById('rfqWeight');
  const notesInput = document.getElementById('rfqNotes');
  const toast = document.getElementById('toastNotice');
  const quickDestChips = document.querySelectorAll('.quick-dest-chip');

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');
    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2800);
  }

  // Quick suggestion chips for destination
  quickDestChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const destValue = chip.dataset.dest;
      if (destInput && destValue) {
        destInput.value = destValue;
        quickDestChips.forEach(c => c.classList.remove('bg-navy-primary', 'text-white', 'border-navy-primary'));
        chip.classList.add('bg-navy-primary', 'text-white', 'border-navy-primary');
      }
    });
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Defensive input sanitization & length limits
      const sanitizeInput = (val, maxLen) => {
        return (val || '')
          .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
          .trim()
          .slice(0, maxLen);
      };

      const origin = sanitizeInput(originInput?.value, 60) || 'Makassar';
      const dest = sanitizeInput(destInput?.value, 60);
      const cargo = sanitizeInput(cargoInput?.value, 80);
      const weight = sanitizeInput(weightInput?.value, 50);
      const notes = sanitizeInput(notesInput?.value, 250) || '-';

      if (!dest) {
        showToast('⚠️ Silakan masukkan kota tujuan pengiriman');
        destInput?.focus();
        return;
      }
      if (!cargo) {
        showToast('⚠️ Silakan pilih atau isi jenis barang');
        cargoInput?.focus();
        return;
      }
      if (!weight) {
        showToast('⚠️ Silakan masukkan estimasi berat kargo');
        weightInput?.focus();
        return;
      }

      // Format WhatsApp message safely
      const waText = encodeURIComponent(
        `*PERMINTAAN PENAWARAN PENGIRIMAN KARGO*\n` +
        `Kepada: *PT Advanced Freight Management Global Logistic (AFM GL)*\n\n` +
        `Halo Admin AFM GL, saya ingin menanyakan penawaran dan jadwal pengiriman barang:\n` +
        `📍 *Kota Asal:* ${origin}\n` +
        `🎯 *Kota Tujuan:* ${dest}\n` +
        `📦 *Jenis Barang:* ${cargo}\n` +
        `⚖️ *Berat / Volume:* ${weight}\n` +
        `📝 *Catatan Khusus:* ${notes}\n\n` +
        `Mohon konfirmasi ketersediaan armada, rute perjalanan, dan penawaran resminya. Terima kasih.`
      );

      const waUrl = `https://wa.me/6285240086288?text=${waText}`;
      
      showToast('🚀 Membuka WhatsApp Admin...');
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
}

// ============================================================
// 3. INTERNAL ACCORDION (FOR SUB-ITEMS INSIDE SECTIONS)
// ============================================================
function initInternalAccordions() {
  const accordionGroups = document.querySelectorAll('.accordion-group');

  accordionGroups.forEach(group => {
    const items = group.querySelectorAll('.accordion-item');

    items.forEach(item => {
      const header = item.querySelector('.accordion-header');
      if (!header) return;

      header.addEventListener('click', (e) => {
        e.stopPropagation(); // Avoid triggering parent roll
        const isActive = item.classList.contains('active');

        // Close other items in the same group to keep compact
        items.forEach(otherItem => otherItem.classList.remove('active'));

        if (!isActive) {
          item.classList.add('active');
        }
      });
    });
  });
}

// ============================================================
// 4. IMAGE ZOOM & PINCH-TO-ZOOM ENGINE
// ============================================================
function initImageModals() {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const modalImgContainer = document.getElementById('modalImageContainer');
  const modalCaption = document.getElementById('modalCaption');
  const modalName = document.getElementById('modalName');
  const modalRoleBadge = document.getElementById('modalRoleBadge');
  const modalSubCaption = document.getElementById('modalSubCaption');
  const modalFooterText = document.getElementById('modalFooterText');
  const closeModalBtn = document.getElementById('closeImageModal');
  const zoomInBtn = document.getElementById('modalZoomIn');
  const zoomOutBtn = document.getElementById('modalZoomOut');
  const zoomResetBtn = document.getElementById('modalZoomReset');
  const zoomLevelBadge = document.getElementById('modalZoomLevel');
  const triggers = document.querySelectorAll('.open-image-modal');

  // Director Message Modal
  const dirModal = document.getElementById('directorModal');
  const openDirBtn = document.getElementById('openDirectorModalBtn');
  const closeDirBtn = document.getElementById('closeDirectorModal');

  // Pinch & Pan State Variables
  let scale = 1;
  let posX = 0;
  let posY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialPinchDistance = 0;
  let initialScale = 1;
  let lastTapTime = 0;

  function updateTransform(withTransition = true) {
    if (!modalImg) return;
    if (withTransition) {
      modalImg.classList.remove('is-dragging');
    } else {
      modalImg.classList.add('is-dragging');
    }

    // Clamp coordinates to prevent image from escaping viewport
    const maxTranslateX = Math.max(0, (scale - 1) * 220);
    const maxTranslateY = Math.max(0, (scale - 1) * 220);
    if (scale <= 1) {
      posX = 0;
      posY = 0;
    } else {
      posX = Math.min(Math.max(posX, -maxTranslateX), maxTranslateX);
      posY = Math.min(Math.max(posY, -maxTranslateY), maxTranslateY);
    }

    modalImg.style.transform = `scale(${scale}) translate(${posX / scale}px, ${posY / scale}px)`;
    if (zoomLevelBadge) {
      zoomLevelBadge.textContent = `${Math.round(scale * 100)}%`;
    }
  }

  function resetZoom() {
    scale = 1;
    posX = 0;
    posY = 0;
    isDragging = false;
    initialPinchDistance = 0;
    updateTransform(true);
  }

  function setScale(newScale, withTransition = true) {
    scale = Math.min(Math.max(1, newScale), 4);
    if (scale === 1) {
      posX = 0;
      posY = 0;
    }
    updateTransform(withTransition);
  }

  // Zoom Button Controls
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setScale(scale + 0.5, true);
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setScale(scale - 0.5, true);
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      resetZoom();
    });
  }

  // Open Modal Handler
  triggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = btn.dataset.imageSrc;
      const title = btn.dataset.imageTitle;
      const role = btn.dataset.imageRole;
      const caption = btn.dataset.imageCaption || 'Dokumen Resmi PT AFM GL';

      if (modal && modalImg) {
        modalImg.src = src;

        if (modalRoleBadge) {
          if (role) {
            modalRoleBadge.textContent = role;
            modalRoleBadge.classList.remove('hidden');
          } else {
            modalRoleBadge.classList.add('hidden');
          }
        }

        if (modalName) {
          modalName.textContent = title || caption;
        }

        if (modalSubCaption) {
          let cleanSubCaption = caption || '';
          // Strip duplicate name from subcaption if present
          if (title && cleanSubCaption.includes(title)) {
            cleanSubCaption = cleanSubCaption.replace(title, '').replace(/^\s*[—–-]\s*/, '').trim();
          }
          if (cleanSubCaption && cleanSubCaption !== title) {
            modalSubCaption.textContent = cleanSubCaption;
            modalSubCaption.classList.remove('hidden');
          } else if (role) {
            modalSubCaption.textContent = `${role} • PT Advanced Freight Management Global Logistic`;
            modalSubCaption.classList.remove('hidden');
          } else {
            modalSubCaption.classList.add('hidden');
          }
        }

        if (modalCaption) {
          modalCaption.textContent = title || caption;
        }

        if (modalFooterText) {
          // Never repeat the person's name in footer; show company identity
          modalFooterText.textContent = 'PT Advanced Freight Management Global Logistic';
        }

        resetZoom();
        document.body.classList.add('modal-open');
        modal.classList.remove('hidden');
      }
    });
  });

  // Close Modal Handler
  function closeModal() {
    if (modal) {
      modal.classList.add('hidden');
      resetZoom();
      document.body.classList.remove('modal-open');
    }
  }

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Touch Pinch & Pan Gestures (Fungsi Cubit Zoom di Modal)
  if (modalImgContainer) {
    modalImgContainer.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        // Pinch start
        initialPinchDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        initialScale = scale;
      } else if (e.touches.length === 1) {
        // Double-tap detection: toggle between 1x and 2.5x
        const now = Date.now();
        if (now - lastTapTime < 300) {
          if (scale > 1.2) {
            resetZoom();
          } else {
            setScale(2.5, true);
          }
          lastTapTime = 0;
          return;
        }
        lastTapTime = now;

        // Single touch pan if zoomed in
        if (scale > 1) {
          isDragging = true;
          startX = e.touches[0].clientX - posX;
          startY = e.touches[0].clientY - posY;
        }
      }
    }, { passive: false });

    modalImgContainer.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && initialPinchDistance > 0) {
        e.preventDefault();
        const currentDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = currentDistance / initialPinchDistance;
        setScale(initialScale * factor, false);
      } else if (e.touches.length === 1 && isDragging && scale > 1) {
        e.preventDefault();
        posX = e.touches[0].clientX - startX;
        posY = e.touches[0].clientY - startY;
        updateTransform(false);
      }
    }, { passive: false });

    modalImgContainer.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) {
        initialPinchDistance = 0;
      }
      if (e.touches.length === 0) {
        isDragging = false;
        updateTransform(true);
      }
    });

    // Touchcancel handler prevents gesture getting stuck on incoming calls/swipes
    modalImgContainer.addEventListener('touchcancel', () => {
      initialPinchDistance = 0;
      isDragging = false;
      updateTransform(true);
    });

    // Mouse Wheel Zoom for Desktop
    modalImgContainer.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.3 : -0.3;
      setScale(scale + delta, true);
    }, { passive: false });

    // Mouse Drag to Pan when zoomed in (Desktop)
    modalImgContainer.addEventListener('mousedown', (e) => {
      if (scale > 1) {
        isDragging = true;
        startX = e.clientX - posX;
        startY = e.clientY - posY;
        updateTransform(false);
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (isDragging && scale > 1) {
        posX = e.clientX - startX;
        posY = e.clientY - startY;
        updateTransform(false);
      }
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        updateTransform(true);
      }
    });
  }

  // Direct Pinch on Homepage Showcase Card
  const showcaseContainer = document.getElementById('showcaseContainer');
  if (showcaseContainer) {
    let showcaseInitialDistance = 0;
    showcaseContainer.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        showcaseInitialDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    showcaseContainer.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && showcaseInitialDistance > 0) {
        const currentDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        // If user pinches out on homepage showcase, trigger full modal zoom!
        if (currentDistance - showcaseInitialDistance > 25) {
          const showcaseImg = document.getElementById('showcaseHeroImg');
          if (showcaseImg && modal && modalImg) {
            modalImg.src = showcaseImg.src;
            if (modalRoleBadge) {
              modalRoleBadge.textContent = 'Jaringan Logistik Multimoda';
              modalRoleBadge.classList.remove('hidden');
            }
            if (modalName) {
              modalName.textContent = 'Profil Showcase PT AFM Global Logistic';
            }
            if (modalSubCaption) {
              modalSubCaption.textContent = 'PT Advanced Freight Management Global Logistic • KBLI 52311 • ALFI / ILFA DPW Sulselbar';
              modalSubCaption.classList.remove('hidden');
            }
            if (modalFooterText) {
              modalFooterText.textContent = 'Profil Showcase PT AFM Global Logistic • Jaringan Logistik Multimoda';
            }
            document.body.classList.add('modal-open');
            modal.classList.remove('hidden');
            setScale(1.8, true);
            showcaseInitialDistance = 0;
          }
        }
      }
    }, { passive: true });

    showcaseContainer.addEventListener('touchend', () => {
      showcaseInitialDistance = 0;
    });

    showcaseContainer.addEventListener('touchcancel', () => {
      showcaseInitialDistance = 0;
    });
  }

  // Director Modal Logic
  function openDirectorModal() {
    if (dirModal) {
      dirModal.classList.remove('hidden');
      document.body.classList.add('modal-open');
    }
  }

  function closeDirectorModal() {
    if (dirModal) {
      dirModal.classList.add('hidden');
      document.body.classList.remove('modal-open');
    }
  }

  if (openDirBtn && dirModal) {
    openDirBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDirectorModal();
    });
  }
  if (closeDirBtn && dirModal) {
    closeDirBtn.addEventListener('click', closeDirectorModal);
    dirModal.addEventListener('click', (e) => {
      if (e.target === dirModal) closeDirectorModal();
    });
  }

  // Close modals on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.classList.contains('hidden')) closeModal();
      if (dirModal && !dirModal.classList.contains('hidden')) closeDirectorModal();
    }
  });
}

// ============================================================
// 5. CLIPBOARD COPY TOAST (WITH CROSS-BROWSER FALLBACK)
// ============================================================
function initClipboardButtons() {
  const copyBtns = document.querySelectorAll('.btn-copy');
  const toast = document.getElementById('toastNotice');

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
    toast.classList.add('opacity-100', 'translate-y-0');

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2500);
  }

  function copyFallback(text) {
    try {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '0';
      textArea.setAttribute('readonly', '');
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      return successful;
    } catch (err) {
      return false;
    }
  }

  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const val = btn.dataset.copyText;
      if (!val) return;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(val).then(() => {
          showToast(`✓ Berhasil disalin: ${val}`);
        }).catch(() => {
          if (copyFallback(val)) {
            showToast(`✓ Berhasil disalin: ${val}`);
          } else {
            showToast(`✓ Berhasil disalin!`);
          }
        });
      } else {
        if (copyFallback(val)) {
          showToast(`✓ Berhasil disalin: ${val}`);
        } else {
          showToast(`✓ Berhasil disalin!`);
        }
      }
    });
  });
}

// ============================================================
// 6. MOBILE NAVIGATION DRAWER
// ============================================================
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuToggle');
  const menu = document.getElementById('mobileMenuContent');
  const links = document.querySelectorAll('.mobile-link');

  if (menuBtn && menu) {
    const toggleMenu = (open) => {
      const shouldOpen = open !== undefined ? open : menu.classList.contains('hidden');
      if (shouldOpen) {
        menu.classList.remove('hidden');
        menu.classList.add('mobile-drawer-anim');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        menu.classList.add('hidden');
        menu.classList.remove('mobile-drawer-anim');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    links.forEach(l => {
      l.addEventListener('click', () => {
        toggleMenu(false);
      });
    });

    // Close on click outside mobile menu
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !menuBtn.contains(e.target) && !menu.classList.contains('hidden')) {
        toggleMenu(false);
      }
    });
  }
}

// ============================================================
// 7. SHARE PREVIEW & OPEN GRAPH THUMBNAIL UTILITY
// ============================================================
function initSharePreview() {
  // If hosted on a web server (http or https), upgrade relative og:image to full absolute URL
  if (window.location.protocol.startsWith('http')) {
    try {
      const absoluteThumbUrl = new URL('assets/images/og-thumbnail-afm.jpg', window.location.href).href;
      
      const ogImg = document.querySelector('meta[property="og:image"]');
      const ogImgSec = document.querySelector('meta[property="og:image:secure_url"]');
      const twImg = document.querySelector('meta[name="twitter:image"]');
      const linkImg = document.querySelector('link[rel="image_src"]');

      if (ogImg) ogImg.setAttribute('content', absoluteThumbUrl);
      if (ogImgSec) ogImgSec.setAttribute('content', absoluteThumbUrl);
      if (twImg) twImg.setAttribute('content', absoluteThumbUrl);
      if (linkImg) linkImg.setAttribute('href', absoluteThumbUrl);
    } catch (e) {
      console.warn('Could not set absolute OG image URL:', e);
    }
  }

  // Dynamic WhatsApp share link for all instances
  const shareBtns = document.querySelectorAll('.btn-share-wa, a[href*="api.whatsapp.com"]');
  if (shareBtns.length > 0) {
    const isOnline = window.location.protocol.startsWith('http');
    const targetUrl = isOnline ? window.location.origin + window.location.pathname : 'https://afmgloballogistik.com';
    const shareText = `PT ADVANCED FREIGHT MANAGEMENT GLOBAL LOGISTIC (AFM GL)\n“Connecting Logistics, Delivering Excellence”\n\nJPT Resmi KBLI 52311 & Freight Forwarding Makassar.\nLayanan Kargo Darat (Armada Truck), Laut & Udara Nusantara.\n\n🌐 Kunjungi Website Resmi:\n${targetUrl}\n\n📄 Unduh Company Profile PDF:\nhttps://drive.google.com/file/d/1Na15-ZoQRCUnlcwrqCh6Lh_Qk3gvEpNt/view?usp=drive_link`;
    const shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

    shareBtns.forEach(btn => {
      btn.href = shareUrl;
      btn.setAttribute('rel', 'noopener noreferrer');
    });
  }
}

// ============================================================
// 8. SCROLL TO TOP BUTTON (MOBILE & DESKTOP)
// ============================================================
function initScrollToTop() {
  const scrollBtn = document.getElementById('scrollToTopBtn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      scrollBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      scrollBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
      scrollBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      scrollBtn.classList.remove('opacity-100', 'translate-y-0');
    }
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
