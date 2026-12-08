const carousel = new bootstrap.Carousel(
document.querySelector('#carouselPrincipal'),
{
interval: 2000,
ride: 'carousel'
}
);

const tooltipTriggerList =
document.querySelectorAll('[data-bs-toggle="tooltip"]');

tooltipTriggerList.forEach(
tooltipTriggerEl =>
new bootstrap.Tooltip(tooltipTriggerEl)
);