const burgers = document.querySelector('#burgers');
const bikeToggle = document.querySelector('#bike-toggle');
const cadence = document.querySelector('#cadence');
const heatOutput = document.querySelector('#heat');
const bikeOutput = document.querySelector('#bike');
const coverage = document.querySelector('#coverage');
const coverageLabel = document.querySelector('#coverage-label');
const gridStatus = document.querySelector('#grid-status');
const heatPerBurger = 0.018;
const thermalDemand = 2.25;
const bikeWatts = 120;
const heatFormat = new Intl.NumberFormat('en-US', {maximumFractionDigits: 2});

function renderSimulation() {
  const burgerCount = Number(burgers.value);
  const heat = burgerCount * heatPerBurger;
  const coveragePercent = Math.min(100, Math.round(heat / thermalDemand * 100));
  const bikeActive = bikeToggle.getAttribute('aria-pressed') === 'true';

  cadence.value = burgerCount + ' burgers/h';
  heatOutput.firstChild.textContent = heatFormat.format(heat) + ' ';
  bikeOutput.firstChild.textContent = (bikeActive ? bikeWatts : 0) + ' ';
  coverage.value = coveragePercent;
  coverageLabel.value = coveragePercent + '%';

  const gridMessage = heat >= thermalDemand ? 'Kitchen heat demand met.' : 'Recovered heat is below kitchen demand.';
  const message = bikeActive ? gridMessage + ' Stéfan is powering the auxiliary systems.' : gridMessage;
  if (gridStatus.textContent !== message) gridStatus.textContent = message;
}

burgers.addEventListener('input', renderSimulation);
bikeToggle.addEventListener('click', () => {
  const bikeActive = bikeToggle.getAttribute('aria-pressed') === 'true';
  bikeToggle.setAttribute('aria-pressed', String(!bikeActive));
  bikeToggle.lastChild.textContent = bikeActive ? ' Activate Pedal Reserve' : ' Stand Down Pedal Reserve';
  renderSimulation();
});
renderSimulation();
