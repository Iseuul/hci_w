// Navegación entre los 3 segmentos
document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    document.querySelectorAll('.nav-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    document.querySelectorAll('.segment-view').forEach((view) => {
      const match = view.id === targetId;
      view.hidden = !match;
      view.classList.toggle('active', match);
    });
  });
});

// Notificación Toast
let toastTimer;
function mostrarToast(mensaje) {
  const toast = document.getElementById('toast');
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// ==========================================
// PANTALLA 1: ESTUDIANTES Y RECIÉN EGRESADOS
// ==========================================
document.querySelectorAll('.pill-btn').forEach((pill) => {
  pill.addEventListener('click', () => {
    const filter = pill.getAttribute('data-filter');
    document.querySelectorAll('.pill-btn').forEach((p) => {
      p.classList.remove('active');
      p.setAttribute('aria-pressed', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-pressed', 'true');

    document.querySelectorAll('.job-card').forEach((card) => {
      const tags = card.getAttribute('data-tags');
      card.style.display = tags.includes(filter) ? 'block' : 'none';
    });
  });
});

document.querySelectorAll('#view-seg1 .action-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const action = btn.getAttribute('data-action');
    if (action === 'postular-ux') {
      btn.textContent = '✓ Postulación Enviada';
      btn.disabled = true;
      mostrarToast('✅ Postulaste en 1 clic a Practicante UX / Soporte Digital.');
    } else if (action === 'recordar-ux') {
      btn.textContent = '🔔 Recordatorio Activo';
      btn.disabled = true;
      mostrarToast('⏰ Recordatorio programado antes del cierre en 2 días.');
    }
  });
});

// Copiloto IA de Ruta
const routeChecks = document.querySelectorAll('.route-check');
const routeCounter = document.getElementById('route-counter');
const sqlJobBtn = document.getElementById('btn-sql-job');

routeChecks.forEach((chk) => {
  chk.addEventListener('change', () => {
    const total = routeChecks.length;
    const checked = document.querySelectorAll('.route-check:checked').length;
    const pct = Math.round((checked / total) * 100);
    routeCounter.textContent = `${checked} de ${total} módulos completados (${pct}%)`;

    const sqlDone = document.querySelector('.route-check[data-skill="sql"]').checked;
    if (sqlDone) {
      sqlJobBtn.disabled = false;
      sqlJobBtn.removeAttribute('aria-disabled');
      sqlJobBtn.className = 'btn-accent';
      sqlJobBtn.textContent = 'Postular en 1 clic (SQL Completado)';
    } else {
      sqlJobBtn.disabled = true;
      sqlJobBtn.setAttribute('aria-disabled', 'true');
      sqlJobBtn.className = 'btn-locked';
      sqlJobBtn.textContent = '🔒 Completar SQL antes de postular';
    }
  });
});

sqlJobBtn.addEventListener('click', () => {
  if (!sqlJobBtn.disabled) {
    sqlJobBtn.textContent = '✓ Postulación Enviada';
    sqlJobBtn.disabled = true;
    mostrarToast('✅ Postulación enviada a Asistente de Datos Junior.');
  }
});

// ==========================================
// PANTALLA 2: PROFESIONALES CON EXPERIENCIA
// ==========================================
document.getElementById('privacy-select').addEventListener('change', (e) => {
  const labels = {
    postule: 'Solo empresas donde postulé',
    verificadas: 'Empresas verificadas',
    privado: 'Modo privado'
  };
  mostrarToast(`🔒 Privacidad actualizada: ${labels[e.target.value]}.`);
});

const sliderSalary = document.getElementById('slider-salary');
const sliderRemote = document.getElementById('slider-remote');
const valSalary = document.getElementById('val-salary');
const valRemote = document.getElementById('val-remote');
const affinityA = document.getElementById('affinity-a');
const affinityB = document.getElementById('affinity-b');
const explanationBox = document.getElementById('ai-explanation-box');

function recalcularAfinidad() {
  const sal = Number(sliderSalary.value);
  const rem = Number(sliderRemote.value);
  valSalary.textContent = `${sal}%`;
  valRemote.textContent = `${rem}%`;

  const scoreA = Math.min(99, Math.max(55, Math.round(62 + sal * 0.28 + rem * 0.05)));
  const scoreB = Math.min(99, Math.max(55, Math.round(60 + sal * 0.08 + rem * 0.34)));

  affinityA.textContent = `${scoreA}%`;
  affinityB.textContent = `${scoreB}%`;

  if (scoreA >= scoreB) {
    explanationBox.innerHTML = `
      <strong>¿Por qué recomendamos Oferta A (${scoreA}%)?</strong>
      <p>Tu peso en salario (${sal}%) impulsa la oferta de Banca (S/ 9,500) por encima del beneficio remoto (${rem}%) de Retail.</p>
    `;
  } else {
    explanationBox.innerHTML = `
      <strong>¿Por qué recomendamos Oferta B (${scoreB}%)?</strong>
      <p>Al priorizar trabajo remoto (${rem}%), Retail 100% remoto supera la propuesta híbrida de Banca (${scoreA}%).</p>
    `;
  }
}

sliderSalary.addEventListener('input', recalcularAfinidad);
sliderRemote.addEventListener('input', recalcularAfinidad);

const btnApplyOffer = document.getElementById('btn-apply-offer');
btnApplyOffer.addEventListener('click', () => {
  const selected = document.querySelector('input[name="selected-offer"]:checked').value;
  btnApplyOffer.textContent = '✓ Candidatura Enviada';
  btnApplyOffer.disabled = true;
  mostrarToast(`🚀 Postulación enviada a ${selected}.`);
  setTimeout(() => {
    btnApplyOffer.textContent = 'Postular a seleccionada';
    btnApplyOffer.disabled = false;
  }, 2500);
});

// ==========================================
// PANTALLA 3: RECONVERSIÓN E INCLUSIÓN
// ==========================================
const btnText = document.getElementById('btn-toggle-text');
const btnContrast = document.getElementById('btn-toggle-contrast');

btnText.addEventListener('click', () => {
  const active = document.body.classList.toggle('large-text');
  btnText.setAttribute('aria-pressed', String(active));
  mostrarToast(active ? '🔎 Texto aumentado activado.' : '🔎 Tamaño de texto normal.');
});

btnContrast.addEventListener('click', () => {
  const active = document.body.classList.toggle('high-contrast');
  btnContrast.setAttribute('aria-pressed', String(active));
  mostrarToast(active ? '◑ Modo alto contraste activado.' : '◑ Contraste estándar activado.');
});

const skillsContainer = document.getElementById('skills-chips');

function enlazarBotonesChip() {
  skillsContainer.querySelectorAll('.remove-chip').forEach((btn) => {
    btn.onclick = () => {
      const chip = btn.parentElement;
      const nombre = chip.textContent.replace('×', '').trim();
      chip.remove();
      mostrarToast(`🗑️ Se quitó la habilidad: ${nombre}.`);
    };
  });
}
enlazarBotonesChip();

const btnDetectSkills = document.getElementById('btn-detect-skills');
btnDetectSkills.addEventListener('click', () => {
  const texto = document.getElementById('exp-input').value.trim();
  if (!texto) {
    mostrarToast('✍️ Escribe primero un poco sobre tu experiencia previa.');
    return;
  }
  btnDetectSkills.disabled = true;
  btnDetectSkills.textContent = 'Analizando experiencia...';

  setTimeout(() => {
    const nuevaHabilidad = 'Comunicación empática';
    const existe = Array.from(skillsContainer.querySelectorAll('.chip')).some((c) =>
      c.textContent.includes(nuevaHabilidad)
    );
    if (!existe) {
      const span = document.createElement('span');
      span.className = 'chip';
      span.innerHTML = `${nuevaHabilidad} <button type="button" aria-label="Eliminar ${nuevaHabilidad}" class="remove-chip">×</button>`;
      skillsContainer.appendChild(span);
      enlazarBotonesChip();
    }
    btnDetectSkills.disabled = false;
    btnDetectSkills.textContent = 'Identificar Habilidades';
    mostrarToast('✨ Habilidades identificadas y agregadas a tu perfil.');
  }, 500);
});

const btnApplyInclusive = document.getElementById('btn-apply-inclusive');
btnApplyInclusive.addEventListener('click', () => {
  btnApplyInclusive.textContent = '✓ Postulación Autocompletada Enviada';
  btnApplyInclusive.disabled = true;
  mostrarToast('🎉 ¡Listo! Postulaste con tu perfil autocompletado.');
});