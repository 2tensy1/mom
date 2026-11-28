document.addEventListener("DOMContentLoaded", () => {

    const заставка = document.getElementById("заставка");
    const конверт = document.getElementById("конверт");
    const кнопкаОткрытия = document.getElementById("открытьПисьмо");
    const основноеСодержимое = document.getElementById("основноеСодержимое");

    const кнопкаОбъятия = document.getElementById("кнопкаОбъятия");
    const счётчик = document.getElementById("счётчик");
    const уведомление = document.getElementById("уведомление");

    const полосаПрокрутки = document.getElementById("полосаПрокрутки");
    const лепестки = document.getElementById("лепестки");
    const свечениеКурсора = document.getElementById("свечениеКурсора");

    let количествоОбъятий = 0;
    let письмоОткрыто = false;

    // Открытие письма

    function открытьПисьмо() {
        if (письмоОткрыто) return;

        письмоОткрыто = true;
        конверт.classList.add("открыт");

        setTimeout(() => {
            заставка.classList.add("скрыта");
            основноеСодержимое.classList.add("показано");

            setTimeout(() => {
                заставка.style.display = "none";
                показатьЭлементы();
            }, 1000);

        }, 1200);
    }

    кнопкаОткрытия.addEventListener("click", открытьПисьмо);
    конверт.addEventListener("click", открытьПисьмо);

    // Появление элементов при прокрутке

    function показатьЭлементы() {
        const элементы = document.querySelectorAll(".появление");

        const наблюдатель = new IntersectionObserver((записи) => {
            записи.forEach((запись) => {
                if (запись.isIntersecting) {
                    запись.target.classList.add("видно");
                    наблюдатель.unobserve(запись.target);
                }
            });
        }, {
            threshold: 0.15
        });

        элементы.forEach((элемент) => {
            наблюдатель.observe(элемент);
        });
    }

    // Полоса прокрутки

    function обновитьПолосу() {
        const высотаСтраницы =
            document.documentElement.scrollHeight - window.innerHeight;

        const прокручено = window.scrollY;

        const процент = высотаСтраницы > 0
            ? (прокручено / высотаСтраницы) * 100
            : 0;

        полосаПрокрутки.style.width = процент + "%";
    }

    window.addEventListener("scroll", обновитьПолосу);

    // Свечение за курсором

    document.addEventListener("mousemove", (событие) => {
        свечениеКурсора.style.left = событие.clientX + "px";
        свечениеКурсора.style.top = событие.clientY + "px";
    });

    // Лепестки

    function создатьЛепесток() {
        if (!лепестки) return;

        const лепесток = document.createElement("div");

        лепесток.classList.add("лепесток");
        лепесток.textContent = Math.random() > 0.5 ? "❀" : "✿";

        лепесток.style.left = Math.random() * 100 + "vw";
        лепесток.style.fontSize = (12 + Math.random() * 15) + "px";
        лепесток.style.animationDuration = (7 + Math.random() * 8) + "s";

        лепестки.appendChild(лепесток);

        setTimeout(() => {
            лепесток.remove();
        }, 16000);
    }

    setInterval(() => {
        if (письмоОткрыто) {
            создатьЛепесток();
        }
    }, 900);

    // Кнопка объятий

    let таймерУведомления;

    кнопкаОбъятия.addEventListener("click", () => {
        количествоОбъятий++;

        счётчик.textContent = количествоОбъятий;

        уведомление.classList.add("показать");

        clearTimeout(таймерУведомления);

        таймерУведомления = setTimeout(() => {
            уведомление.classList.remove("показать");
        }, 2500);

        // Создаём маленькие сердечки

        for (let i = 0; i < 7; i++) {
            создатьСердечко();
        }
    });

    function создатьСердечко() {
        const сердечко = document.createElement("div");

        сердечко.textContent = "♡";

        сердечко.style.position = "fixed";
        сердечко.style.left = (40 + Math.random() * 20) + "%";
        сердечко.style.bottom = "15%";
        сердечко.style.color = "#c78f8b";
        сердечко.style.fontSize = (20 + Math.random() * 25) + "px";
        сердечко.style.pointerEvents = "none";
        сердечко.style.zIndex = "300";
        сердечко.style.transition = "all 2s ease";

        document.body.appendChild(сердечко);

        requestAnimationFrame(() => {
            сердечко.style.transform =
                `translate(${Math.random() * 200 - 100}px, -220px) rotate(${Math.random() * 90 - 45}deg)`;
            сердечко.style.opacity = "0";
        });

        setTimeout(() => {
            сердечко.remove();
        }, 2100);
    }

    // Плавная прокрутка по ссылкам

    document.querySelectorAll('a[href^="#"]').forEach((ссылка) => {
        ссылка.addEventListener("click", (событие) => {
            const адрес = ссылка.getAttribute("href");
            const раздел = document.querySelector(адрес);

            if (раздел) {
                событие.preventDefault();

                раздел.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});