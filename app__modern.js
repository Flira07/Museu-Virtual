const btnNext = document.getElementById("NextSlide");
const btnPrevious = document.getElementById("PreviousSlide");
const center__MediumSlider = document.querySelector(".center__MediumSlider");
const center__slider = document.querySelector(".center__slider");

const { width:center__MediumSliderWidth } = window.getComputedStyle(center__MediumSlider);
const {width:center__sliderWidth} = window.getComputedStyle(center__slider);

const slideProps = {
    width: parseInt(center__MediumSliderWidth),
    scroll: 0, 
}

function controlSlider({ target: { id } }) {
  switch (id) {
    case "NextSlide":
        if (slideProps.scroll + slideProps.width < parseInt(center__sliderWidth)) {
          slideProps.scroll += slideProps.width;
        }
      return center__MediumSlider.scrollLeft = slideProps.scroll;
    
      case "PreviousSlide":
        slideProps.scroll = slideProps.scroll - slideProps.width < 0 ? 0 : slideProps.scroll - slideProps.width;
        return center__MediumSlider.scrollLeft = slideProps.scroll;
    default:
      break;
  }
}

btnNext.addEventListener("click", controlSlider);
btnPrevious.addEventListener("click", controlSlider);


