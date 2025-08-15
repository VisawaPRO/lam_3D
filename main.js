const viewer = document.getElementById('car');
const btnAuto = document.getElementById('autoRotate');
const btnReset = document.getElementById('resetCam');


btnAuto.addEventListener('click', () => {
  const on = viewer.hasAttribute('auto-rotate');
  if (on) {
    viewer.removeAttribute('auto-rotate');
    btnAuto.textContent = 'AUTO ROTATE: OFF';
  } else {
    viewer.setAttribute('auto-rotate', '');
    btnAuto.textContent = 'AUTO ROTATE';
  }
});


btnReset.addEventListener('click', () => {
  
  viewer.cameraOrbit = '0deg 70deg 105%';
  viewer.cameraTarget = 'auto auto auto';
  viewer.fieldOfView = '45deg';
});


document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() === 'r') btnReset.click();
  if (e.key.toLowerCase() === 'a') btnAuto.click();
});
