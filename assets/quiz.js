/* Autoevaluación reutilizable — recuperación activa con feedback inmediato.
   Marcado esperado:
   <div class="q" data-correcta="1">
     <p>Pregunta…</p>
     <button class="opt">Opción 0</button>
     <button class="opt">Opción 1</button>   <-- la correcta (índice 0-based)
     <div class="fb ok"  data-for="ok">¡Bien! …</div>
     <div class="fb mal" data-for="mal">No. …</div>
   </div>
   Los .fb arrancan ocultos; el script los muestra según la respuesta.
*/
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.quiz .q').forEach(function (q) {
    var correcta = parseInt(q.getAttribute('data-correcta'), 10);
    var opts = Array.prototype.slice.call(q.querySelectorAll('.opt'));
    var fbOk  = q.querySelector('.fb[data-for="ok"]');
    var fbMal = q.querySelector('.fb[data-for="mal"]');
    // ocultar feedback al inicio (por si el navegador cachea estado)
    [fbOk, fbMal].forEach(function (f) { if (f) f.classList.remove('ok', 'mal', 'reveal'); });
    var respondida = false;
    opts.forEach(function (opt, i) {
      opt.addEventListener('click', function () {
        if (respondida) return;
        respondida = true;
        if (i === correcta) {
          opt.classList.add('correcta');
          if (fbOk) fbOk.classList.add('ok');
        } else {
          opt.classList.add('incorrecta');
          if (opts[correcta]) opts[correcta].classList.add('correcta');
          if (fbMal) fbMal.classList.add('mal');
        }
        opts.forEach(function (o) { o.style.cursor = 'default'; });
      });
    });
  });
});
