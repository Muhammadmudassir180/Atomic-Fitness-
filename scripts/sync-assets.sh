#!/bin/sh
# Refreshes public/ from the app (run by hand with `npm run sync` when the app's media changes; the copies are committed).
set -e
cd "$(dirname "$0")/.."
A=../app/assets
S="../Store listing"
M=public/media
mkdir -p $M/clips/man $M/clips/woman $M/food $M/photos $M/shots $M/brand public/fonts
# Keep in step with CLIPS and FOODS in src/site.ts.
for c in back-squat pull-up bench-press barbell-rdl kettlebell-swing barbell-hip-thrust; do
  cp -u $A/coach_clips/man/$c.mp4 $M/clips/man/
  cp -u $A/coach_clips/woman/$c.mp4 $M/clips/woman/
done
for f in chicken-biryani chicken-karahi daal-tarka poke-bowl-salmon chicken-caesar-salad oatmeal-cooked \
  pancakes-syrup burger chapli-kebab pepperoni-pizza feta-olive-salad papaya-salad avocado banana \
  egg-fried falafel hummus ramen-pork salmon-cooked sushi-roll-crab-avocado mango paratha; do
  cp -u $A/food_photos/$f.webp $M/food/
done
cp -u $A/photos/*.webp $M/photos/
cp -u $A/images/*.webp $M/brand/
cp -u $A/fonts/*.ttf $A/fonts/OFL-*.txt public/fonts/
# Store screenshots (dark theme, to match the site), shrunk to 720 px wide.
for s in home2 rec prog1 food1 ex; do
  [ -f $M/shots/d_$s.webp ] || ffmpeg -v error -y -i "$S/dark_version/source/img/d_$s.png" -vf scale=720:-1 -quality 82 $M/shots/d_$s.webp
done
cp -ru ../app/hosting/privacy ../app/hosting/delete-account public/
