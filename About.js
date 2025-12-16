let wrapper = document.getElementById("cardWrapper");
let index = 0;
let cardWidth = 340; // card width + gap

setInterval(() => {
    index++;
    if (index * cardWidth >= wrapper.scrollWidth - wrapper.clientWidth) {
        index = 0;
    }
    wrapper.style.transform = `translateX(-${index * cardWidth}px)`;
}, 3000); // every 3 seconds