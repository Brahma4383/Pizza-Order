Put your own photos in here.

  images/pizzas/        one photo per pizza     (square, 400x400 or bigger)
  images/ingredients/   one photo per topping   (square, 200x200 or bigger)
  images/scenes/        hero / home page photos (wide, 1200x750 or bigger)

Name each file after its slug, then run "npm run images" from the frontend
folder. That points the menu at your photo automatically - you do not have to
edit any JSON by hand.

  public/images/pizzas/paneer-tikka-twist.jpg   ->  the Paneer Tikka pizza
  public/images/ingredients/mushroom.png        ->  the Mushroom topping

jpg, jpeg, png, webp, avif, gif and svg all work. Delete a photo and run the
command again and that item goes back to the drawn artwork.

Photos in images/scenes/ are not automatic - see the README in the project
root for the two lines to change.

Do NOT put photos in public/art/ - "npm run art" overwrites that folder.
