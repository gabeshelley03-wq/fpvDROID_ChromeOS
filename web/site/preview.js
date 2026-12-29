// Look around the interface without an adapter. Sample data only: nothing here touches the radio.
const $ = (id) => document.getElementById(id);

const button = document.createElement('button');
button.textContent = 'Preview without adapter';
button.className = 'primary';
$('connect').parentElement.append(button);

button.onclick = () => {
  $('stage').classList.add('watching');
  $('card').hidden = true;
  $('gear').hidden = false;
  $('osd').hidden = false;
  $('osd-ch').textContent = 'R1';
  $('osd-mhz').textContent = '5658 MHz';
  $('osd-snr').textContent = '30';
  $('osd-lat').textContent = 'PREVIEW';
  $('scan').disabled = true;
  $('pilots-note').textContent = 'Preview with sample channels. Reload the page to leave.';
  $('pilots').innerHTML = [['R1', 5658, 30, 'Watching'], ['F4', 5800, 22, '']]
    .map(([name, mhz, snr, tag]) => `<div class="row${tag ? ' on' : ''}"><b>${name}</b><span>${mhz} MHz</span>` +
      `<span><span class="dim">SNR</span> ${snr} dB</span><span class="tag">${tag}</span></div>`)
    .join('');
  $('osd-hide').addEventListener('click', () => ($('osd-show').hidden = false));
};
