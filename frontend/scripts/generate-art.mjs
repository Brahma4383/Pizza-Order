import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { buildIngredientSvg, buildPizzaSvg } from './art/pizza.mjs';
import {
  chefSceneSvg,
  deliverySceneSvg,
  emptyCartSvg,
  faviconSvg,
  heroSvg,
  ingredientsSceneSvg,
  logoSvg,
  successSvg,
} from './art/scenes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = join(here, '..', 'public');
const artDir = join(publicDir, 'art');

// read the menu straight from the backend so the art can't go out of sync
const dataDir = join(here, '..', '..', 'backend', 'src', 'data');

async function readJson(file) {
  const { default: value } = await import(`file://${join(dataDir, file)}`, {
    with: { type: 'json' },
  });
  return value;
}

function slugify(value) {
  return value.toLowerCase().replace(/\s+/g, '-');
}

async function write(relativePath, contents) {
  const target = join(artDir, relativePath);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents, 'utf8');
  return relativePath;
}

async function main() {
  const [pizzas, ingredients] = await Promise.all([
    readJson('pizzas.json'),
    readJson('ingredients.json'),
  ]);

  const knownIngredients = new Set(ingredients.map((item) => item.slug));
  const written = [];

  for (const pizza of pizzas) {
    const toppings = pizza.toppings.map(slugify);
    const unknown = toppings.filter((slug) => !knownIngredients.has(slug));
    if (unknown.length > 0) {
      throw new Error(`${pizza.name} lists toppings with no artwork: ${unknown.join(', ')}`);
    }
    written.push(
      await write(
        `pizzas/${pizza.slug}.svg`,
        buildPizzaSvg({ seed: pizza.slug, toppings, title: pizza.name })
      )
    );
  }

  written.push(
    await write(
      'pizzas/custom-pizza.svg',
      buildPizzaSvg({
        seed: 'custom-pizza',
        toppings: ['capsicum', 'tomato', 'sweet-corn', 'black-olive'],
        title: 'Your custom pizza',
      })
    )
  );

  for (const ingredient of ingredients) {
    written.push(
      await write(
        `ingredients/${ingredient.slug}.svg`,
        buildIngredientSvg({ slug: ingredient.slug, name: ingredient.name })
      )
    );
  }

  const scenes = {
    'scenes/hero.svg': heroSvg(),
    'scenes/ingredients.svg': ingredientsSceneSvg(),
    'scenes/chefs.svg': chefSceneSvg(),
    'scenes/delivery.svg': deliverySceneSvg(),
    'scenes/empty-cart.svg': emptyCartSvg(),
    'scenes/success.svg': successSvg(),
    'brand/logo.svg': logoSvg(),
  };

  for (const [path, contents] of Object.entries(scenes)) {
    written.push(await write(path, contents));
  }

  await writeFile(join(publicDir, 'favicon.svg'), faviconSvg(), 'utf8');

  console.log(`[art] Generated ${written.length + 1} SVG files into public/art and public/favicon.svg.`);
}

main().catch((error) => {
  console.error('[art] Failed:', error.message);
  process.exit(1);
});
