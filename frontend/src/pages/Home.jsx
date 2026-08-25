import { Link } from 'react-router-dom';

import { useApi } from '../hooks/useApi.js';
import { api } from '../api/client.js';
import '../styles/home.css';

const STORY = [
  {
    title: 'Ingredients',
    body: 'We are ruthless about goodness. No qualms about tearing up a day old lettuce leaf or steaming a baby carrot. Cut. Cut. Chop. Chop. Steam. Steam. Stir. Stir. While they are still young and fresh, that is our motto. It makes the kitchen a better place.',
  },
  {
    title: 'Our Chefs',
    body: 'They make sauces sing and salads dance. They create magic with skill, knowledge, passion and stirring spoons, among other things. They make goodness so good, it does not know what to do with itself. We do. We send it to you.',
  },
  {
    title: '45 min delivery',
    body: 'Every pizza leaves the oven the moment the rider arrives, never before. If the box takes longer than 45 minutes to reach your door, the next one is on the house. No forms, no arguing about it.',
  },
];

export function Home() {
  const { data: ingredients } = useApi((signal) => api.getIngredients(signal), []);
  const collage = (ingredients || []).slice(0, 6);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Fresh from the stone oven</span>
            <h1>Pizza worth putting the phone down for.</h1>
            <p>
              Ten pizzas on the menu, fifteen toppings on the bench and a base you get to design
              yourself. Order in a few taps and we will have it at your door in 45 minutes.
            </p>
            <div className="hero-actions">
              <Link to="/order" className="btn btn-primary btn-lg">
                Order Pizza
              </Link>
              <Link to="/build-pizza" className="btn btn-ghost btn-lg">
                Build Ur Pizza
              </Link>
            </div>
          </div>

          <div className="hero-art">
            <img src="/art/scenes/hero.svg" alt="A freshly baked pizza with one slice lifted away" />
          </div>
        </div>
      </section>

      <section className="section container story" aria-labelledby="story-heading">
        <h2 id="story-heading" className="story-title">
          Our story
        </h2>
        <div className="story-copy">
          <p>
            We believe in good. We launched the Fresh Pan Pizza Best Excuse Awards on our fan page.
            Fans were given situations where they had to come up with wacky and fun excuses. The
            person with the best excuse won the Best Excuse Badge and a stack of Pizzeria vouchers.
            Their enthusiastic response proved that Pizzeria&apos;s Fresh Pan Pizza is the tastiest
            pan pizza. Ever.
          </p>
          <p>
            Ever since we launched it, people have not been able to resist the softest, cheesiest,
            crunchiest, butteriest Fresh Pan Pizza. They have been leaving the stage in the middle
            of a performance and even finding excuses to be disqualified in a football match, all
            for one more slice.
          </p>
          <p>
            One oven, one recipe and a stubborn belief that a pizza should taste the same on a
            Tuesday night as it does on a Saturday. Everything below is still made the way it was on
            day one.
          </p>
        </div>
      </section>

      {STORY.map((entry, index) => (
        <section
          key={entry.title}
          className={`section story-split${index % 2 === 1 ? ' is-reversed' : ''}`}
        >
          <div className="container story-split-inner">
            <div className="story-collage">
              {index === 0 && collage.length > 0 ? (
                collage.map((ingredient) => (
                  <img key={ingredient.slug} src={ingredient.image} alt={ingredient.name} loading="lazy" />
                ))
              ) : (
                <img
                  className="story-collage-single"
                  src={index === 1 ? '/art/scenes/chefs.svg' : '/art/scenes/delivery.svg'}
                  alt=""
                  loading="lazy"
                />
              )}
            </div>

            <div className="story-split-copy">
              <h2>{entry.title}</h2>
              <p>{entry.body}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="section section-alt">
        <div className="container home-cta">
          <h2>Hungry yet?</h2>
          <p>Ten pizzas ready to go, or build one from scratch.</p>
          <div className="hero-actions">
            <Link to="/order" className="btn btn-primary btn-lg">
              Order Pizza
            </Link>
            <Link to="/build-pizza" className="btn btn-dark btn-lg">
              Build Ur Pizza
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
