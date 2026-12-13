/* Carrossel simples: setas, bolinhas, autoplay, swipe e teclado.
   Qualquer elemento com o atributo data-carrossel vira um carrossel.
   Use data-intervalo="6000" para mudar o tempo (ms) ou data-intervalo="0" para desligar o autoplay. */
function iniciarCarrosseis() {
    document.querySelectorAll('[data-carrossel]').forEach(function (carrossel) {
        if (carrossel.dataset.carrosselPronto === 'true') return;
        carrossel.dataset.carrosselPronto = 'true';

        var trilho = carrossel.querySelector('.carrossel-trilho');
        var slides = Array.prototype.slice.call(carrossel.querySelectorAll('.carrossel-slide'));
        var pontos = carrossel.querySelector('.carrossel-pontos');
        var btnAnterior = carrossel.querySelector('.carrossel-anterior');
        var btnProxima = carrossel.querySelector('.carrossel-proxima');
        var ehFundo = carrossel.classList.contains('carrossel-fundo');
        var total = slides.length;
        var atual = 0;
        var timer = null;
        var intervalo = parseInt(carrossel.getAttribute('data-intervalo') || '5000', 10);
        var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!trilho || !pontos || total < 2) {
            carrossel.querySelectorAll('.carrossel-seta, .carrossel-pontos').forEach(function (el) {
                el.style.display = 'none';
            });
            return;
        }

        pontos.innerHTML = '';

        slides.forEach(function (_, n) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'carrossel-ponto';
            b.setAttribute('aria-label', 'Ir para a foto ' + (n + 1) + ' de ' + total);
            b.addEventListener('click', function () {
                ir(n);
                iniciar();
            });
            pontos.appendChild(b);
        });

        function carregarImagem(slide) {
            if (!slide) return;
            slide.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
                img.removeAttribute('loading');
            });
        }

        function ir(n) {
            atual = (n + total) % total;

            if (!ehFundo) {
                trilho.style.transform = 'translateX(-' + (atual * 100) + '%)';
            }

            slides.forEach(function (s, k) {
                var ativo = k === atual;
                s.classList.toggle('ativo', ativo);
                s.setAttribute('aria-hidden', ativo ? 'false' : 'true');
            });

            carregarImagem(slides[atual]);
            carregarImagem(slides[(atual + 1) % total]);

            Array.prototype.forEach.call(pontos.children, function (p, k) {
                var ativo = k === atual;
                p.classList.toggle('ativo', ativo);
                if (ativo) {
                    p.setAttribute('aria-current', 'true');
                } else {
                    p.removeAttribute('aria-current');
                }
            });
        }

        function iniciar() {
            parar();
            if (intervalo > 0 && !reduzMovimento && !document.hidden) {
                timer = setInterval(function () {
                    ir(atual + 1);
                }, intervalo);
            }
        }

        function parar() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
        }

        if (btnAnterior) {
            btnAnterior.addEventListener('click', function () {
                ir(atual - 1);
                iniciar();
            });
        }

        if (btnProxima) {
            btnProxima.addEventListener('click', function () {
                ir(atual + 1);
                iniciar();
            });
        }

        carrossel.addEventListener('mouseenter', parar);
        carrossel.addEventListener('mouseleave', iniciar);
        carrossel.addEventListener('focusin', parar);
        carrossel.addEventListener('focusout', function (e) {
            if (!carrossel.contains(e.relatedTarget)) {
                iniciar();
            }
        });

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) {
                parar();
            } else {
                iniciar();
            }
        });

        carrossel.setAttribute('tabindex', '0');
        carrossel.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                ir(atual - 1);
                iniciar();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                ir(atual + 1);
                iniciar();
            }
        });

        var inicioX = null;
        carrossel.addEventListener('touchstart', function (e) {
            if (!e.touches || !e.touches.length) return;
            inicioX = e.touches[0].clientX;
            parar();
        }, { passive: true });

        carrossel.addEventListener('touchend', function (e) {
            if (inicioX === null || !e.changedTouches || !e.changedTouches.length) {
                iniciar();
                return;
            }
            var dx = e.changedTouches[0].clientX - inicioX;
            if (Math.abs(dx) > 40) {
                ir(dx < 0 ? atual + 1 : atual - 1);
            }
            inicioX = null;
            iniciar();
        }, { passive: true });

        ir(0);
        iniciar();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarCarrosseis);
} else {
    iniciarCarrosseis();
}