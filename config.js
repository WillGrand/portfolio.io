/**
 * ГЛАВНЫЕ НАСТРОЙКИ ПОРТФОЛИО
 * Поменяйте значения ниже на свои — они автоматически обновятся на главной странице и во всех демо.
 */
window.PORTFOLIO_CONFIG = {
  // Ваше имя или псевдоним
  name: "Willy Grand",
  // Короткий логотип в шапке
  brandMark: "WEB • BOTS",
  // Подпись специализации
  role: "Сайты • Telegram-боты • Автоматизация",
  // Ваш username в Telegram БЕЗ знака @ (например: "ivan_web")
  telegramUsername: "DevidGrand23",
  // Номер для WhatsApp — только цифры (например: "79401234567")
  whatsappPhone: "79409633033",
  // География работы
  location: "Удалённо • РФ и Абхазия",
  // Статус в шапке
  availability: "Свободен для новых заказов"
};

window.applyPortfolioConfig = function () {
  const cfg = window.PORTFOLIO_CONFIG || {};
  const tgClean = String(cfg.telegramUsername || "your_telegram").replace(/^@/, "").trim();
  const waClean = String(cfg.whatsappPhone || "79000000000").replace(/\D/g, "");

  document.querySelectorAll("[data-cfg='name']").forEach((el) => {
    el.textContent = cfg.name || "Разработчик";
  });
  document.querySelectorAll("[data-cfg='brandMark']").forEach((el) => {
    el.textContent = cfg.brandMark || "WEB • BOTS";
  });
  document.querySelectorAll("[data-cfg='role']").forEach((el) => {
    el.textContent = cfg.role || "";
  });
  document.querySelectorAll("[data-cfg='location']").forEach((el) => {
    el.textContent = cfg.location || "";
  });
  document.querySelectorAll("[data-cfg='availability']").forEach((el) => {
    el.textContent = cfg.availability || "";
  });
  document.querySelectorAll("[data-cfg='tgHandle']").forEach((el) => {
    el.textContent = "@" + tgClean;
  });

  document.querySelectorAll("[data-cfg-tg]").forEach((el) => {
    const prefill = el.getAttribute("data-cfg-tg-text");
    const baseUrl = "https://t.me/" + encodeURIComponent(tgClean);
    el.setAttribute(
      "href",
      prefill ? baseUrl + "?text=" + encodeURIComponent(prefill) : baseUrl
    );
  });

  document.querySelectorAll("[data-cfg-wa]").forEach((el) => {
    const prefill = el.getAttribute("data-cfg-wa-text") || "Здравствуйте! Хочу обсудить задачу.";
    el.setAttribute(
      "href",
      "https://wa.me/" + waClean + "?text=" + encodeURIComponent(prefill)
    );
  });
};

document.addEventListener("DOMContentLoaded", window.applyPortfolioConfig);
