const dialog = document.querySelector("#details");
const menuTitle = document.querySelector("#dialog-title");
const menuTrigger = document.querySelector('[data-open="menu"]');
const service = document.querySelector("#service");
const description = document.querySelector("#service-description");
const brief = document.querySelector("#brief");
const copyButton = document.querySelector("#copy-brief");
const copyStatus = document.querySelector("#copy-status");
const drafts = new Map();
let menuReturnFocus = menuTrigger;
let copyResult = "";
let copyAttempt = 0;

const scope = {
  landing: {
    note: "Для оценки уточним структуру страницы, форму заявки и готовность материалов.",
    question: "Какие блоки и какая форма понадобятся?",
  },
  corporate: {
    note: "Для оценки уточним состав страниц, работу с содержимым и интеграции.",
    question: "Какие страницы, языки и интеграции понадобятся?",
  },
  shop: {
    note: "Для оценки уточним ассортимент, способы оплаты, доставку и учёт.",
    question: "Сколько товаров? Какие оплата, доставка и учёт понадобятся?",
  },
  shopify: {
    note: "Для оценки уточним, нужен ли новый магазин на Shopify или доработка действующего.",
    question: "Что нужно настроить или изменить в магазине на Shopify?",
  },
  unknown: {
    note: "Опишите, что продаёте и какое действие посетитель должен совершить.",
    question: "Какие функции сайта уже известны?",
  },
};

const copyMessages = {
  empty: "Добавьте текст в черновик брифа.",
  copied: "Бриф скопирован.",
  manual: "Текст выделен. Скопируйте его через меню или сочетанием клавиш.",
};

function translate(key, fallback, params) {
  return window.fideI18n?.t(key, params) ?? fallback;
}

function updateCopyStatus(result, reveal = false) {
  copyResult = result;
  copyStatus.textContent = result
    ? translate(`brief.status.${result}`, copyMessages[result])
    : "";
  if (reveal) {
    copyStatus.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
}

function showBrief() {
  const type = service.value;
  const serviceName = service.selectedOptions[0].text;
  const { note, question } = scope[type];
  description.textContent = translate(`brief.scope.${type}.note`, note);
  const text = drafts.get(type) ?? [
    translate("brief.prompt.type", `Тип проекта: ${serviceName}`, { type: serviceName }),
    translate("brief.prompt.what", "Что продаём и кому?"),
    translate("brief.prompt.goal", "Что должен сделать посетитель?"),
    translate(`brief.scope.${type}.question`, question),
    translate("brief.prompt.materials", "Какие тексты, фото и другие материалы уже есть?"),
    translate("brief.prompt.timeline", "Когда планируется запуск?"),
  ].join("\n");
  if (brief.value === text) return false;

  brief.value = text;
  brief.scrollTop = 0;
  return true;
}

function refreshBrief() {
  copyAttempt += 1;
  showBrief();
  updateCopyStatus("");
}

menuTrigger.addEventListener("click", () => {
  menuReturnFocus = menuTrigger;
  dialog.showModal();
  menuTrigger.setAttribute("aria-expanded", "true");
  dialog.scrollTop = 0;
  menuTitle.focus({ preventScroll: true });
});

dialog.addEventListener("close", () => {
  if (dialog.open) return;
  menuTrigger.setAttribute("aria-expanded", "false");
  menuReturnFocus.focus({ preventScroll: true });
});

function followsAnchor(event) {
  return !event.defaultPrevented && event.button === 0 &&
    !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

for (const link of dialog.querySelectorAll('.dialog-menu a[href^="#"]')) {
  link.addEventListener("click", (event) => {
    if (!followsAnchor(event)) return;

    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;

    menuReturnFocus = target.querySelector("h2") ?? target;
    menuReturnFocus.setAttribute("tabindex", "-1");
    dialog.close();
  });
}

for (const link of document.querySelectorAll('a[href="#start"][data-service]')) {
  link.addEventListener("click", (event) => {
    const chosenService = link.dataset.service;
    if (followsAnchor(event) && Object.hasOwn(scope, chosenService) && chosenService !== service.value) {
      service.value = chosenService;
      refreshBrief();
    }
  });
}

let pressOnBackdrop = false;

function outsideDialog(event) {
  const bounds = dialog.getBoundingClientRect();
  return event.target === dialog && (
    event.clientX < bounds.left || event.clientX > bounds.right ||
    event.clientY < bounds.top || event.clientY > bounds.bottom
  );
}

dialog.addEventListener("pointerdown", (event) => {
  pressOnBackdrop = outsideDialog(event);
});

dialog.addEventListener("click", (event) => {
  if (pressOnBackdrop && outsideDialog(event)) {
    dialog.close();
  }
  pressOnBackdrop = false;
});

service.addEventListener("change", refreshBrief);
brief.form.addEventListener("submit", (event) => event.preventDefault());
brief.addEventListener("input", () => {
  copyAttempt += 1;
  drafts.set(service.value, brief.value);
  updateCopyStatus("");
});

copyButton.addEventListener("click", async () => {
  const attempt = ++copyAttempt;
  if (!brief.value.trim()) {
    brief.focus();
    updateCopyStatus("empty", true);
    return;
  }

  try {
    await navigator.clipboard.writeText(brief.value);
    if (attempt === copyAttempt) {
      updateCopyStatus("copied", true);
    }
    return;
  } catch {
    if (attempt !== copyAttempt) return;
  }

  brief.focus();
  brief.select();

  try {
    if (document.execCommand("copy")) {
      copyButton.focus();
      updateCopyStatus("copied", true);
      return;
    }
  } catch {
    // The selected text is still available for manual copying.
  }

  updateCopyStatus("manual", true);
});

document.addEventListener("fide:languagechange", () => {
  const textChanged = showBrief();
  if (textChanged) copyAttempt += 1;
  updateCopyStatus(textChanged ? "" : copyResult);
});

const viewButtons = document.querySelectorAll("[data-view-button]");
const productViews = document.querySelectorAll("[data-product-view]");

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    const view = button.dataset.viewButton;
    for (const item of viewButtons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    for (const figure of productViews) {
      const selected = figure.dataset.productView === view;
      if (selected) {
        figure.querySelector("img").loading = "eager";
      }
      figure.hidden = !selected;
    }
  });
}

showBrief();
