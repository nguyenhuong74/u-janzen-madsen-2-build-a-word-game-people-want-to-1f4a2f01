// words.js — the embedded dictionary: checking words, seeding fair letter
// pools from real words, and finding a hint the current pool can spell.

const WORD_LIST = `
cat dog sun sea sky sand wave tide boat fish bird tree leaf rain snow wind star moon
lake river ocean beach shell pearl coral storm cloud light night dream happy smile
water earth fire stone wood gold silver happy brave quick quiet bright gentle merry
apple banana orange lemon grape melon peach pear plum berry mango kiwi fruit bread
cake cheese milk honey sugar coffee tea juice pizza pasta salad soup rice corn bean
house home door room wall roof floor stair chair table lamp clock phone book page
story song music dance game play ball kite toy train plane ship road bridge town
city farm garden flower grass rose tulip daisy tree leaf root seed grow bloom spring
summer autumn winter morning evening today tomorrow friend family mother father sister
brother baby child people woman man girl boy king queen prince hero angel magic dragon
castle tower knight sword shield crown jewel treasure island mountain valley forest
desert jungle cave cliff shore harbor anchor sailor captain pirate whale shark turtle
dolphin octopus crab shrimp snail frog duck goose swan eagle owl fox wolf bear lion
tiger zebra horse cow pig sheep goat deer rabbit mouse monkey panda koala penguin
snake lizard spider butterfly bee ant ladybug firefly rainbow thunder lightning
breeze frost ice glacier volcano meadow prairie canyon waterfall stream pond marsh
run jump swim fly climb dance sing laugh smile dream sleep wake eat drink read write
draw paint build catch throw kick hit chase hide seek find keep give take make break
open close push pull carry lift drop shake wave point shout whisper listen watch look
think learn teach help share care love hope wish wonder travel visit stay leave arrive
return start finish begin end win lose play work rest grow change move turn roll slide
bounce spin swing float sink rise fall shine glow sparkle twinkle drift sail row dive
splash drip pour freeze melt burn glow warm cool soft hard rough smooth sharp bright
dark light heavy light strong weak fast slow high low big small long short wide narrow
deep shallow thick thin round square happy sad angry calm proud shy brave kind funny
silly smart sweet sour salty bitter fresh clean dirty wet dry hot cold warm cool new
old young early late ready busy easy hard simple pretty lovely lonely hungry thirsty
tired awake alive free true real sure safe lucky sunny rainy windy snowy cloudy foggy
stormy misty golden silver crystal velvet marble wooden plastic paper glass metal
letter word spell read write story poem rhyme verse chapter author reader library
school teacher student lesson question answer puzzle riddle secret mystery adventure
journey voyage quest map compass treasure key lock door gate path trail road street
market shop store bakery kitchen bedroom bathroom window mirror candle lantern basket
bucket bottle cup plate spoon fork knife towel soap brush comb hat coat dress shirt
shoes socks gloves scarf pocket button ribbon feather button thread needle hammer
nail screw wheel engine rocket planet comet meteor galaxy universe telescope astronaut
robot machine computer camera radio television guitar piano violin trumpet drum flute
violin melody rhythm harmony chorus singer dancer artist painter actor writer poet
farmer baker doctor nurse teacher driver sailor hunter fisher gardener builder captain
morning sunrise sunset twilight midnight daylight moonlight starlight rainbow sunshine
raindrop snowflake icicle puddle stream riverbank seashore lighthouse sailboat rowboat
seashell starfish jellyfish seahorse mermaid pirate treasure island volcano waterfall
pineapple strawberry blueberry raspberry blackberry watermelon coconut papaya apricot
cucumber tomato potato carrot onion pepper garlic ginger cinnamon vanilla chocolate
caramel popcorn pancake waffle muffin cookie brownie pudding custard yogurt butter
cream cheese bacon sausage chicken turkey salmon tuna shrimp lobster oyster mussel
garden meadow forest jungle desert tundra savanna wetland prairie orchard vineyard
harvest autumn springtime summertime wintertime birthday holiday festival carnival parade
circus theater museum library gallery concert ballet opera cinema picnic camping hiking
fishing swimming surfing sailing diving skating skiing sledding climbing running jumping
dancing singing painting drawing reading writing cooking baking gardening building crafting
happy joyful cheerful merry jolly sunny bright golden lovely pretty gentle tender sweet
brave bold fearless heroic mighty strong sturdy solid steady calm peaceful quiet serene
clever witty curious playful silly funny goofy zany quirky lively energetic spirited
sparkle glitter shimmer glisten twinkle dazzle glow shine beam radiant luminous brilliant
whisper murmur giggle chuckle laugh smile grin beam cheer shout sing hum whistle
wander roam explore discover adventure journey travel voyage sail drift float glide soar
bounce hop skip leap dash race chase zoom hurry rush scramble climb crawl creep sneak
wave tide current ripple splash spray foam bubble droplet mist fog dew frost snow ice
ember flame spark blaze inferno smoke ash cinder charcoal lantern candle torch beacon
crystal diamond ruby emerald sapphire topaz opal pearl amber coral ivory jade quartz
velvet silk satin cotton linen wool leather feather fur scale shell horn claw paw hoof
antler wing beak tail fin mane whisker feather petal leaf branch trunk root vine moss
fern mushroom acorn pinecone chestnut walnut almond hazelnut peanut cashew pistachio
`.trim().split(/\s+/);

export const DICTIONARY = new Set(WORD_LIST);
export const SEED_WORDS = WORD_LIST.filter((w) => w.length >= 5 && w.length <= 8);

export function isRealWord(word) {
  return DICTIONARY.has(word.toLowerCase());
}

/** Can `word` be spelled from the pool letters (each tile used once)? */
export function spellableFrom(word, poolLetters) {
  const bag = [...poolLetters];
  for (const ch of word) {
    const i = bag.indexOf(ch);
    if (i < 0) return false;
    bag.splice(i, 1);
  }
  return true;
}

/** Longest dictionary word the pool can spell, or null. Used for hints. */
export function bestHint(poolLetters, alreadyUsed) {
  let best = null;
  for (const word of DICTIONARY) {
    if (word.length < 3 || alreadyUsed.has(word)) continue;
    if (best && word.length <= best.length) continue;
    if (spellableFrom(word, poolLetters)) best = word;
  }
  return best;
}
