import { t } from '../language.js';
import { validatePatientForm } from '../validation.js';
import { createToast } from '../utils.js';
import { storage } from '../storage.js';
import { loadDiseases } from '../api.js';

export async function renderAddPatientPage(container) {
  container.innerHTML = `<div class="card stat-card"><div class="skeleton" style="height:420px"></div></div>`;

  try {
    const diseases = await loadDiseases();
    container.innerHTML = `
      <div class="page-shell">
        <div class="card panel-card">
          <h1 style="margin-top:0">${t('patients.addNew')}</h1>
          <p class="muted">${t('patients.subtitle')}</p>
          <form id="patient-form" novalidate>
            <div class="form-grid">
              <div>
                <label class="label" for="fullName">${t('forms.fullName')}</label>
                <input class="input" id="fullName" name="fullName" required />
              </div>
              <div>
                <label class="label" for="age">${t('forms.age')}</label>
                <input class="input" id="age" name="age" type="number" min="1" required />
              </div>
              <div>
                <label class="label" for="gender">${t('forms.gender')}</label>
                <select class="select" id="gender" name="gender">
                  <option value="">${t('forms.select')}</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label class="label" for="height">${t('forms.height')}</label>
                <input class="input" id="height" name="height" type="number" />
              </div>
              <div>
                <label class="label" for="weight">${t('forms.weight')}</label>
                <input class="input" id="weight" name="weight" type="number" />
              </div>
              <div>
                <label class="label">${t('forms.pregnant')}</label>
                <label class="checkbox-item"><input type="checkbox" id="pregnant" name="pregnant" /> <span>${t('forms.pregnant')}</span></label>
              </div>
              <div>
                <label class="label">${t('forms.breastfeeding')}</label>
                <label class="checkbox-item"><input type="checkbox" id="breastfeeding" name="breastfeeding" /> <span>${t('forms.breastfeeding')}</span></label>
              </div>
            </div>
            <div class="form-grid" style="margin-top:18px;">
              <div>
                <label class="label">${t('forms.conditions')}</label>
                <div class="checkbox-group" id="conditions-group"></div>
              </div>
              <div>
                <label class="label">${t('forms.allergies')}</label>
                <input class="input" id="allergies" name="allergies" placeholder="Penicillin, Sulfa" />
              </div>
              <div>
                <label class="label">${t('forms.medications')}</label>
                <input class="input" id="medications" name="medications" placeholder="Metformin, Aspirin" />
              </div>
              <div>
                <label class="label" for="notes">${t('forms.notes')}</label>
                <textarea class="textarea" id="notes" name="notes" rows="4"></textarea>
              </div>
            </div>
            <div class="topbar-actions" style="margin-top:20px;">
              <button class="btn" type="submit">${t('forms.submit')}</button>
              <a class="btn secondary" href="./patients.html">${t('forms.cancel')}</a>
            </div>
          </form>
        </div>
      </div>
    `;

    const conditionsGroup = container.querySelector('#conditions-group');
    conditionsGroup.innerHTML = diseases.map((disease) => `
      <label class="checkbox-item"><input type="checkbox" name="conditions" value="${disease}" /> <span>${disease}</span></label>
    `).join('');

    container.querySelector('#patient-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(event.target);
      const payload = Object.fromEntries(formData.entries());
      payload.conditions = Array.from(event.target.querySelectorAll('input[name="conditions"]:checked')).map((input) => input.value);
      payload.allergies = payload.allergies?.split(',').map((item) => item.trim()).filter(Boolean) || [];
      payload.medications = payload.medications?.split(',').map((item) => item.trim()).filter(Boolean) || [];
      payload.pregnant = Boolean(event.target.querySelector('#pregnant').checked);
      payload.breastfeeding = Boolean(event.target.querySelector('#breastfeeding').checked);

      const errors = validatePatientForm(payload);
      if (errors.length) {
        createToast(errors[0]);
        return;
      }

      const patients = storage.get('patients') || [];
      patients.push({ id: Date.now(), ...payload });
      storage.set('patients', patients);
      createToast(t('common.success'));
      window.location.href = './patients.html';
    });
  } catch (error) {
    container.innerHTML = `<div class="card stat-card">${t('common.error')}</div>`;
    createToast(t('common.error'));
  }
}
