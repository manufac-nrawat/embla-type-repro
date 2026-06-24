import { Carousel } from "@mantine/carousel";
import AutoScroll from "embla-carousel-auto-scroll";

const autoScrollPlugin = AutoScroll({
  speed: 4,
  stopOnInteraction: false,
});

export function Example() {
  return (
    <Carousel
      plugins={[autoScrollPlugin]}
      emblaOptions={{ loop: true }}
    >
      <Carousel.Slide>Slide 1</Carousel.Slide>
    </Carousel>
  );
}