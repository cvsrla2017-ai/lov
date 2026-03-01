function openPresent() {
        const gift = document.getElementById("gift");
        const card = document.getElementById("card");
        const hint = document.getElementById("hint");
        const music = document.getElementById("music");

        // Приховуємо коробку
        gift.style.display = "none";
        hint.style.display = "none";

        // Показуємо картку
        card.style.display = "block";

        // Музика
        music.play().catch(() => console.log("Музика потребує кліку"));

        // Ефект конфеті
        spawnConfetti();
      }

      function spawnConfetti() {
        const colors = ["#ffffff", "#ffeb3b", "#4fc3f7", "#ff8a65", "#f06292"];
        for (let i = 0; i < 40; i++) {
          const el = document.createElement("div");
          el.className = "confetti";
          el.style.left = Math.random() * 100 + "vw";
          el.style.top = "-10px";
          el.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
          el.style.borderRadius = "2px";
          el.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
          document.body.appendChild(el);

          setTimeout(() => el.remove(), 4000);
        }
      }