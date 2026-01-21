// Маска для телефона
const phoneInputs = document.querySelectorAll('input[type="tel"]');

phoneInputs.forEach((input) => {
  IMask(input, {
    mask: '+{7} (000) 000-00-00',
  });
});

// Бургер
const burgerButton = document.querySelector('.header-burger');
const headerOverlay = document.querySelector('.header-overlay');
const overlay = document.querySelector('.overlay');
const html = document.documentElement;

const openBurgerMenu = () => {
  burgerButton.classList.toggle('is-active');
  headerOverlay.classList.toggle('is-open');
  html.classList.toggle('is-lock');
  overlay.classList.toggle('is-visible');
};

burgerButton?.addEventListener('click', openBurgerMenu);

document.addEventListener('click', (event) => {
  if (
    headerOverlay.classList.contains('is-open') &&
    !headerOverlay.contains(event.target) &&
    !burgerButton.contains(event.target)
  ) {
    openBurgerMenu();
  }
});

// Bootstrap валидация форм
const initFormValidation = () => {
  const successModalElement = document.getElementById('modalSuccess');
  const successModal = successModalElement
    ? new bootstrap.Modal(successModalElement)
    : null;

  const openSuccessModal = () => {
    if (successModal) {
      successModal.show();
    }
  };

  const closedropdownItemModal = (formElement) => {
    const dropdownItemModal = formElement.closest('.modal');
    if (!dropdownItemModal) return;

    const modalInstance = bootstrap.Modal.getInstance(dropdownItemModal);
    if (modalInstance) {
      modalInstance.hide();
    }
  };

  const handleSubmit = (formElement) => (event) => {
    event.preventDefault();
    event.stopPropagation();

    const isValid = formElement.checkValidity();

    if (!isValid) {
      formElement.classList.add('was-validated');
      return;
    }

    formElement.reset();
    formElement.classList.remove('was-validated');

    closedropdownItemModal(formElement);
    openSuccessModal();
  };

  const forms = document.querySelectorAll('.js-form');

  forms.forEach((form) => {
    form.addEventListener('submit', handleSubmit(form));
  });
};

document.addEventListener('DOMContentLoaded', initFormValidation);

// Слайдер товара
const productSlider = new Swiper('.product-slider', {
  slidesPerView: 1,
  spaceBetween: 16,
  speed: 600,
  loop: true,
  navigation: {
    nextEl: '.slider-button-next',
    prevEl: '.slider-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    type: 'fraction',
  },
});

// Слайдер услуг
const servicesSlider = new Swiper('.services-slider', {
  slidesPerView: 1,
  spaceBetween: 16,
  speed: 600,
  loop: true,
  navigation: {
    nextEl: '.services-slider-nav .slider-button-next',
    prevEl: '.services-slider-nav .slider-button-prev',
  },
  pagination: {
    el: '.services-slider-nav .swiper-pagination',
    type: 'fraction',
  },
});
