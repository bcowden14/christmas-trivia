/**
 * 5th Grade Christmas Pop Culture Trivia — 9 Categories & 225 Hand-Crafted Multiple-Choice Questions (25 per category)
 *
 * Includes 8 standard Pop Culture categories (weight: 1) + 1 rare Hard-Mode throwback slice:
 * "The 1900s" (weight: 0.45 — smaller wedge on the wheel!).
 */

export const DEFAULT_CATEGORIES = [
  {
    "id": "christmas",
    "name": "Christmas Pop Culture",
    "shortName": "Christmas",
    "icon": "🎄",
    "color": "#B91C1C",
    "textColor": "#FFFDF7"
  },
  {
    "id": "videogames",
    "name": "Video Games",
    "shortName": "Video Games",
    "icon": "🎮",
    "color": "#166534",
    "textColor": "#FFFDF7"
  },
  {
    "id": "movies",
    "name": "Movies & Animation",
    "shortName": "Movies",
    "icon": "🎬",
    "color": "#B45309",
    "textColor": "#FFFDF7"
  },
  {
    "id": "music",
    "name": "Pop Music & Hits",
    "shortName": "Pop Music",
    "icon": "🎵",
    "color": "#1D4ED8",
    "textColor": "#FFFDF7"
  },
  {
    "id": "tv",
    "name": "TV & Cartoons",
    "shortName": "TV Shows",
    "icon": "📺",
    "color": "#9F1239",
    "textColor": "#FFFDF7"
  },
  {
    "id": "superheroes",
    "name": "Superheroes & Sci-Fi",
    "shortName": "Heroes",
    "icon": "🦸",
    "color": "#0F766E",
    "textColor": "#FFFDF7"
  },
  {
    "id": "books",
    "name": "Books & Comics",
    "shortName": "Books",
    "icon": "📚",
    "color": "#7C2D12",
    "textColor": "#FFFDF7"
  },
  {
    "id": "trends",
    "name": "Sports, YouTube & Trends",
    "shortName": "Trends",
    "icon": "🏆",
    "color": "#15803D",
    "textColor": "#FFFDF7"
  },
  {
    "id": "1900s",
    "name": "The 1900s",
    "shortName": "1900s",
    "icon": "📼",
    "color": "#3F2E21",
    "textColor": "#F5D67B",
    "weight": 0.45
  }
];

export const QUESTION_BANK = {
  "christmas": [
    {
      "q": "In the movie Elf, what are the four main food groups that Buddy says elves stick to?",
      "a": "Candy, candy canes, candy corns, and syrup",
      "choices": [
        "Candy, candy canes, candy corns, and syrup",
        "Cookies, cocoa, marshmallows, and gingerbread",
        "Fudge, peppermint, hot chocolate, and frosting",
        "Glitter glue, gym socks, pencil shavings, and ranch dressing"
      ]
    },
    {
      "q": "In Elf, what is the name of the famous New York City department store where Buddy gets a job and decorates overnight?",
      "a": "Gimbels",
      "choices": [
        "Gimbels",
        "Macy's",
        "Bloomingdale's",
        "Grandpa's Discount Sock Emporium"
      ]
    },
    {
      "q": "In the first Home Alone movie, what city is the McCallister family flying to when they accidentally leave Kevin behind?",
      "a": "Paris",
      "choices": [
        "Paris",
        "London",
        "Miami",
        "A giant floating bounce house in Antarctica"
      ]
    },
    {
      "q": "In Home Alone 2: Lost in New York, what is the name of the toy store that Harry and Marv plan to rob on Christmas Eve?",
      "a": "Duncan's Toy Chest",
      "choices": [
        "Duncan's Toy Chest",
        "FAO Schwarz",
        "Murphy's Magic Toys",
        "Sir Reginald's Slightly Haunted Rubber Duck Shop"
      ]
    },
    {
      "q": "How many sizes does the Grinch's heart grow at the end of How the Grinch Stole Christmas?",
      "a": "Three sizes",
      "choices": [
        "Three sizes",
        "Two sizes",
        "Five sizes",
        "Forty-seven sizes, requiring a forklift"
      ]
    },
    {
      "q": "In How the Grinch Stole Christmas, what is the name of the snowy mountain just north of Whoville where the Grinch lives?",
      "a": "Mount Crumpit",
      "choices": [
        "Mount Crumpit",
        "Mount Whoville",
        "Mount Frostbite",
        "Mount Homework-Is-Due-Tomorrow"
      ]
    },
    {
      "q": "In The Polar Express, what word does the Conductor punch into the Hero Boy's golden ticket at the end of the journey?",
      "a": "BELIEVE",
      "choices": [
        "BELIEVE",
        "MAGIC",
        "LEAD",
        "NAPTIME"
      ]
    },
    {
      "q": "In The Polar Express, what is the \"First Gift of Christmas\" that the Hero Boy asks Santa Claus for?",
      "a": "A silver bell from Santa's sleigh",
      "choices": [
        "A silver bell from Santa's sleigh",
        "A golden train whistle",
        "A wooden toy locomotive",
        "A coupon for unlimited recess and zero math tests"
      ]
    },
    {
      "q": "In the animated movie Klaus, what is Jesper's job when he is sent to the frozen island town of Smeerensburg?",
      "a": "A postman",
      "choices": [
        "A postman",
        "A carpenter",
        "A schoolteacher",
        "A professional penguin tickler"
      ]
    },
    {
      "q": "In The Santa Clause, what is the name of the head elf who gives Scott Calvin a magical snow globe and explains the rules of being Santa?",
      "a": "Bernard",
      "choices": [
        "Bernard",
        "Curtis",
        "Hermey",
        "Kevin the Talking Broccoli"
      ]
    },
    {
      "q": "In The Nightmare Before Christmas, what is the name of Jack Skellington's loyal ghost dog with a glowing pumpkin nose?",
      "a": "Zero",
      "choices": [
        "Zero",
        "Bones",
        "Shadow",
        "Barnaby the Tax-Filing Golden Retriever"
      ]
    },
    {
      "q": "In the classic 1964 Rudolph the Red-Nosed Reindeer TV special, what job does Hermey the elf dream of having instead of making toys?",
      "a": "A dentist",
      "choices": [
        "A dentist",
        "A baker",
        "A sleigh pilot",
        "A squirrel wrangler wearing tiny sunglasses"
      ]
    },
    {
      "q": "In the 1964 Rudolph the Red-Nosed Reindeer special, what is the name of the prospector who searches for silver and gold?",
      "a": "Yukon Cornelius",
      "choices": [
        "Yukon Cornelius",
        "Klondike Pete",
        "Grizzly Gus",
        "Captain Wobble-Knees the Lost Tour Guide"
      ]
    },
    {
      "q": "In the 1969 Frosty the Snowman TV special, who is the bumbling magician who originally owned Frosty's magic silk hat?",
      "a": "Professor Hinkle",
      "choices": [
        "Professor Hinkle",
        "Professor Sprout",
        "The Great Humbug",
        "Your principal doing a backflip on a skateboard"
      ]
    },
    {
      "q": "In A Charlie Brown Christmas, what item does Linus wrap around the base of Charlie Brown's tiny tree to help it stand up?",
      "a": "His blue security blanket",
      "choices": [
        "His blue security blanket",
        "His red winter scarf",
        "Snoopy's dog leash",
        "Three hundred feet of neon green duct tape"
      ]
    },
    {
      "q": "In A Charlie Brown Christmas, what job does Lucy assign to Charlie Brown for the school Christmas play?",
      "a": "Director",
      "choices": [
        "Director",
        "Innkeeper",
        "Piano player",
        "Chief glitter-vacuuming supervisor"
      ]
    },
    {
      "q": "In The Muppet Christmas Carol, which Muppet plays Bob Cratchit, the hardworking clerk for Ebenezer Scrooge?",
      "a": "Kermit the Frog",
      "choices": [
        "Kermit the Frog",
        "Fozzie Bear",
        "Gonzo",
        "A very confused pigeon holding a clipboard"
      ]
    },
    {
      "q": "Which pop superstar wrote and recorded the 1994 holiday mega-hit \"All I Want for Christmas Is You\"?",
      "a": "Mariah Carey",
      "choices": [
        "Mariah Carey",
        "Whitney Houston",
        "Celine Dion",
        "A yodeling hamster in a glittery tracksuit"
      ]
    },
    {
      "q": "In Brenda Lee's classic song \"Rockin' Around the Christmas Tree,\" what holiday dessert do the singers say they will have later?",
      "a": "Pumpkin pie",
      "choices": [
        "Pumpkin pie",
        "Apple crisp",
        "Figgy pudding",
        "Pickled jellyfish on a cracker"
      ]
    },
    {
      "q": "Which 1980s pop duo released the famous holiday hit song \"Last Christmas\"?",
      "a": "Wham!",
      "choices": [
        "Wham!",
        "Hall & Oates",
        "Tears for Fears",
        "Two raccoons banging on trash can lids"
      ]
    },
    {
      "q": "In \"The Chipmunk Song (Christmas Don't Be Late),\" what gift does Alvin specifically ask for?",
      "a": "A hula hoop",
      "choices": [
        "A hula hoop",
        "A red bicycle",
        "A toy train",
        "A rocket-powered pogo stick with dual cup holders"
      ]
    },
    {
      "q": "In the song \"The Twelve Days of Christmas,\" what gift is given on the eighth day?",
      "a": "Eight maids a-milking",
      "choices": [
        "Eight maids a-milking",
        "Eight swans a-swimming",
        "Eight ladies dancing",
        "Eight llamas a-juggling flaming marshmallows"
      ]
    },
    {
      "q": "In A Christmas Story, what specific Christmas gift does Ralphie desperately want despite everyone warning him he will shoot his eye out?",
      "a": "A Red Ryder BB gun",
      "choices": [
        "A Red Ryder BB gun",
        "A Daisy slingshot",
        "A Little Orphan Annie decoder ring",
        "A catapult that launches mashed potatoes across the backyard"
      ]
    },
    {
      "q": "In the animated movie Arthur Christmas, what is the name of the massive, high-tech, mile-wide sleigh used by Santa's family?",
      "a": "The S-1",
      "choices": [
        "The S-1",
        "The North Star Express",
        "The Turbo Sleigh 3000",
        "The Mega-Zoomy Pancake-Powered Minivan"
      ]
    },
    {
      "q": "In the SpongeBob SquarePants holiday special \"Christmas Who?,\" who teaches Bikini Bottom about Christmas for the very first time?",
      "a": "Sandy Cheeks",
      "choices": [
        "Sandy Cheeks",
        "Patrick Star",
        "Mr. Krabs",
        "A giant goldfish wearing earmuffs and roller skates"
      ]
    }
  ],
  "videogames": [
    {
      "q": "In Minecraft, which dark-colored block is required to build the frame of a Nether Portal?",
      "a": "Obsidian",
      "choices": [
        "Obsidian",
        "Bedrock",
        "Deepslate",
        "Stale gingerbread bricks held together with toothpaste"
      ]
    },
    {
      "q": "In Minecraft, which explosive green mob was accidentally created when the developer mixed up the height and length of a pig?",
      "a": "Creeper",
      "choices": [
        "Creeper",
        "Slime",
        "Zombie",
        "An angry cucumber wearing hiking boots"
      ]
    },
    {
      "q": "In Minecraft, what item do you throw into the air to locate a Stronghold and activate the End Portal?",
      "a": "Eye of Ender",
      "choices": [
        "Eye of Ender",
        "Ender Pearl",
        "Nether Star",
        "A lucky eraser you borrowed in third grade"
      ]
    },
    {
      "q": "What is the name of the virtual currency used to buy avatar items and game passes in Roblox?",
      "a": "Robux",
      "choices": [
        "Robux",
        "V-Bucks",
        "Minecoins",
        "Shiny buttons found under the couch cushions"
      ]
    },
    {
      "q": "In Roblox, what does the popular game genre abbreviation \"Obby\" stand for?",
      "a": "Obstacle course",
      "choices": [
        "Obstacle course",
        "Object builder",
        "Open battle",
        "Overly bouncy banana yacht"
      ]
    },
    {
      "q": "In Fortnite Battle Royale, what flying vehicle carries all 100 players over the island at the start of a match?",
      "a": "The Battle Bus",
      "choices": [
        "The Battle Bus",
        "The Storm Chopper",
        "The Victory Jet",
        "A flying school desk pulled by six geese"
      ]
    },
    {
      "q": "In Fortnite, what colorful pinata creature can players find around the map to open for extra loot and materials?",
      "a": "Supply Llama",
      "choices": [
        "Supply Llama",
        "Loot Alpaca",
        "Treasure Donkey",
        "A disco-dancing hippo stuffed with pretzels"
      ]
    },
    {
      "q": "In the Super Mario series, what is the name of the green dinosaur who can swallow enemies with his long tongue and turn them into eggs?",
      "a": "Yoshi",
      "choices": [
        "Yoshi",
        "Bowser Jr.",
        "Koopa Troopa",
        "Mr. Snuggles the Homework-Eating Iguana"
      ]
    },
    {
      "q": "What power-up transforms Mario into Fire Mario so he can throw bouncing fireballs at enemies?",
      "a": "Fire Flower",
      "choices": [
        "Fire Flower",
        "Super Star",
        "Super Leaf",
        "A jalapeno pepper dipped in hot sauce"
      ]
    },
    {
      "q": "In Mario Kart, which dreaded item flies straight to the racer in first place and explodes on impact?",
      "a": "Spiny Shell (Blue Shell)",
      "choices": [
        "Spiny Shell (Blue Shell)",
        "Red Shell",
        "Bullet Bill",
        "A giant rolling meatball chasing your kart"
      ]
    },
    {
      "q": "Which notoriously tricky, guardrail-free Mario Kart track is usually the final course of the Special Cup?",
      "a": "Rainbow Road",
      "choices": [
        "Rainbow Road",
        "Bowser's Castle",
        "Moo Moo Meadows",
        "The Great Slippery Banana-Peel Speedway"
      ]
    },
    {
      "q": "In Pokémon, what does Pikachu evolve into when you use a Thunder Stone on it?",
      "a": "Raichu",
      "choices": [
        "Raichu",
        "Pichu",
        "Jolteon",
        "Sparky the Over-Caffeinated Gerbil"
      ]
    },
    {
      "q": "In the original Pokémon Red and Blue games, which three starter Pokémon can you choose from Professor Oak?",
      "a": "Bulbasaur, Charmander, and Squirtle",
      "choices": [
        "Bulbasaur, Charmander, and Squirtle",
        "Chikorita, Cyndaquil, and Totodile",
        "Treecko, Torchic, and Mudkip",
        "A grumpy toaster, a wet sock, and a rubber chicken"
      ]
    },
    {
      "q": "In the Sonic the Hedgehog games, what shiny objects protect Sonic from losing a life when he gets hit by an enemy or spike?",
      "a": "Gold Rings",
      "choices": [
        "Gold Rings",
        "Chaos Emeralds",
        "Power Stars",
        "Crunchy onion rings from the drive-thru"
      ]
    },
    {
      "q": "What is the nickname of Sonic the Hedgehog's yellow two-tailed fox sidekick who can fly like a helicopter?",
      "a": "Tails",
      "choices": [
        "Tails",
        "Knuckles",
        "Shadow",
        "Wiggles the Propeller-Powered Ferret"
      ]
    },
    {
      "q": "What is the signature ability of Nintendo's pink puffball hero, Kirby?",
      "a": "Inhaling enemies and copying their powers",
      "choices": [
        "Inhaling enemies and copying their powers",
        "Bouncing off walls like a pinball",
        "Turning invisible whenever he sneezes",
        "Winning every spelling bee by eating the dictionary"
      ]
    },
    {
      "q": "In Among Us, what secret passageways can Impostors jump into to travel quickly between rooms on the map?",
      "a": "Vents",
      "choices": [
        "Vents",
        "Teleporters",
        "Escape pods",
        "Giant laundry chutes filled with marshmallow fluff"
      ]
    },
    {
      "q": "In The Legend of Zelda series, what is the name of the green-tunic-wearing hero you actually play as?",
      "a": "Link",
      "choices": [
        "Link",
        "Zelda",
        "Ganondorf",
        "Duke Sprout of the Lost Gym Shorts"
      ]
    },
    {
      "q": "In Super Smash Bros., how do you score a KO against an opponent?",
      "a": "Launch them past the blast zone off the edge of the stage",
      "choices": [
        "Launch them past the blast zone off the edge of the stage",
        "Drain their health bar all the way down to zero",
        "Pin them to the floor for a three-second count",
        "Challenge them to a staring contest until they blink"
      ]
    },
    {
      "q": "In Animal Crossing: New Horizons, who is the tanuki entrepreneur who runs Resident Services and charges you Bells for your house loan?",
      "a": "Tom Nook",
      "choices": [
        "Tom Nook",
        "Blathers",
        "K.K. Slider",
        "A grumpy badger demanding fifty shiny pebbles by Friday"
      ]
    },
    {
      "q": "What real-world sport is Rocket League famously combined with using rocket-powered cars?",
      "a": "Soccer",
      "choices": [
        "Soccer",
        "Ice hockey",
        "Tennis",
        "Extreme underwater synchronized thumb wrestling"
      ]
    },
    {
      "q": "In Brawl Stars, what is the name of the classic 3-on-3 game mode where teams race to collect and hold 10 purple gems to win?",
      "a": "Gem Grab",
      "choices": [
        "Gem Grab",
        "Brawl Ball",
        "Showdown",
        "The Great Dodgeball Panic of Fifth Period"
      ]
    },
    {
      "q": "In Geometry Dash, what shape is your default character icon when you start jumping over spikes to the beat of the music?",
      "a": "A square cube",
      "choices": [
        "A square cube",
        "A glowing triangle",
        "A bouncing circle",
        "A confused waffle trying to escape the syrup bottle"
      ]
    },
    {
      "q": "In the classic arcade game Pac-Man, what happens when Pac-Man eats one of the four big flashing Power Pellets?",
      "a": "The ghosts turn blue and Pac-Man can eat them",
      "choices": [
        "The ghosts turn blue and Pac-Man can eat them",
        "Pac-Man doubles in size and smashes through walls",
        "The ghosts freeze in place for ten seconds",
        "The ghosts stop chasing him and open a taco truck"
      ]
    },
    {
      "q": "In the arcade game Pac-Man, what are the famous nicknames of the four colorful ghosts who chase Pac-Man through the maze?",
      "a": "Blinky, Pinky, Inky, and Clyde",
      "choices": [
        "Blinky, Pinky, Inky, and Clyde",
        "Blinky, Winky, Stinky, and Clyde",
        "Zippy, Bouncy, Sneaky, and Grumpy",
        "Squiggles, Pickles, Waffles, and Professor Honk"
      ]
    }
  ],
  "movies": [
    {
      "q": "Which four brand-new emotions arrive at Headquarters in Pixar's \"Inside Out 2\"?",
      "a": "Anxiety, Envy, Ennui, and Embarrassment",
      "choices": [
        "Anxiety, Envy, Ennui, and Embarrassment",
        "Curiosity, Pride, Confusion, and Jealousy",
        "Bravery, Patience, Surprise, and Determination",
        "Hangry, Naptime, Brainfreeze, and Taco Tuesday"
      ]
    },
    {
      "q": "In \"Inside Out,\" what is the name of Riley's cotton-candy imaginary friend who is part cat, part elephant, and part dolphin?",
      "a": "Bing Bong",
      "choices": [
        "Bing Bong",
        "Bongo",
        "Mr. Whiskers",
        "Sir Honks-a-Lot the Disco Walrus"
      ]
    },
    {
      "q": "In \"Toy Story,\" what is the name of the arcade-style pizza restaurant where Buzz and Woody get trapped in a claw machine?",
      "a": "Pizza Planet",
      "choices": [
        "Pizza Planet",
        "Galaxy Slice",
        "Cosmic Crust",
        "Cheesy Crater's All-You-Can-Slurp Noodle Dome"
      ]
    },
    {
      "q": "In \"Finding Nemo,\" what exact address is written on the diver's goggles that Marlin and Dory must remember?",
      "a": "P. Sherman, 42 Wallaby Way, Sydney",
      "choices": [
        "P. Sherman, 42 Wallaby Way, Sydney",
        "Dr. Sherman, 24 Kangaroo Lane, Sydney",
        "P. Sherman, 88 Harbor Road, Sydney",
        "Captain Crabby, 999 Soggy Waffle Street, Atlantis"
      ]
    },
    {
      "q": "In \"The Incredibles,\" what is Edna Mode's strict, famous rule when designing superhero suits?",
      "a": "No capes",
      "choices": [
        "No capes",
        "No shiny metallic boots",
        "No bright yellow masks",
        "No built-in popcorn poppers in the sleeves"
      ]
    },
    {
      "q": "In Pixar's \"Coco,\" what is the name of the loyal dog who becomes a glowing spirit guide and joins Miguel in the Land of the Dead?",
      "a": "Dante",
      "choices": [
        "Dante",
        "Pepita",
        "Mateo",
        "Barktholomew the Undercover Burrito Inspector"
      ]
    },
    {
      "q": "In \"Ratatouille,\" what is the name of the strict food critic whose childhood memories are unlocked by Remy's ratatouille dish?",
      "a": "Anton Ego",
      "choices": [
        "Anton Ego",
        "Auguste Gusteau",
        "Chef Skinner",
        "Lord Pickypants the Professional Soup Sniffer"
      ]
    },
    {
      "q": "In Disney's \"Frozen,\" what is the name of the royal kingdom where Elsa and Anna live?",
      "a": "Arendelle",
      "choices": [
        "Arendelle",
        "Corona",
        "Weselton",
        "Chillsville, Population: Three Penguins in a Trench Coat"
      ]
    },
    {
      "q": "In \"Moana,\" what magical object did the demigod Maui steal from the island goddess Te Fiti?",
      "a": "The Heart of Te Fiti",
      "choices": [
        "The Heart of Te Fiti",
        "The Shell of Motunui",
        "The Star of Lalotai",
        "A Glow-in-the-Dark Rubber Duck Named Kevin"
      ]
    },
    {
      "q": "In Disney's \"Encanto,\" which member of the Madrigal family is the only one who does not receive a magical gift?",
      "a": "Mirabel",
      "choices": [
        "Mirabel",
        "Isabela",
        "Luisa",
        "Cousin Gerald, who is actually two ferrets in a poncho"
      ]
    },
    {
      "q": "In \"Zootopia,\" what species of animal runs the Department of Mammal Vehicles (DMV) at painfully slow speed?",
      "a": "Sloths",
      "choices": [
        "Sloths",
        "Tortoises",
        "Koalas",
        "Sleepy potatoes wearing tiny clip-on ties"
      ]
    },
    {
      "q": "In \"Big Hero 6,\" what was the inflatable robot Baymax originally invented by Tadashi Hamada to be?",
      "a": "A personal healthcare companion",
      "choices": [
        "A personal healthcare companion",
        "A city search-and-rescue firefighter",
        "A competitive underground bot-fighter",
        "A giant marshmallow that grades math homework"
      ]
    },
    {
      "q": "In \"Shrek,\" what food does Shrek compare ogres to when explaining to Donkey that ogres have layers?",
      "a": "Onions",
      "choices": [
        "Onions",
        "Parfaits",
        "Cakes",
        "A seven-layer nacho tower guarded by a grumpy goose"
      ]
    },
    {
      "q": "In \"Kung Fu Panda,\" what legendary martial arts title does Master Oogway unexpectedly choose Po to hold?",
      "a": "The Dragon Warrior",
      "choices": [
        "The Dragon Warrior",
        "The Jade Master",
        "The Golden Lotus",
        "The Supreme Dumpling Flipper of Pancake Peak"
      ]
    },
    {
      "q": "In \"How to Train Your Dragon,\" what rare species of dragon is Toothless?",
      "a": "Night Fury",
      "choices": [
        "Night Fury",
        "Deadly Nadder",
        "Monstrous Nightmare",
        "A Turbo-Charged Pickle Lizard"
      ]
    },
    {
      "q": "In DreamWorks' \"The Bad Guys,\" which member of the crew is Mr. Wolf's best friend and an expert safe-cracker?",
      "a": "Mr. Snake",
      "choices": [
        "Mr. Snake",
        "Mr. Shark",
        "Mr. Piranha",
        "Professor Hamster in a Squeaky Jet Pack"
      ]
    },
    {
      "q": "In DreamWorks' \"The Wild Robot,\" what kind of baby animal does the stranded robot Roz accidentally adopt and raise?",
      "a": "A gosling",
      "choices": [
        "A gosling",
        "A fox kit",
        "A baby opossum",
        "A tiny tyrannosaurus wearing rain boots"
      ]
    },
    {
      "q": "In \"Despicable Me,\" what giant object in space does Gru plan to shrink and steal in his ultimate heist?",
      "a": "The Moon",
      "choices": [
        "The Moon",
        "The International Space Station",
        "The planet Mars",
        "A giant floating wheel of cheddar cheese"
      ]
    },
    {
      "q": "In the \"Despicable Me\" and \"Minions\" movies, what fruit are the Minions most hilariously obsessed with?",
      "a": "Bananas",
      "choices": [
        "Bananas",
        "Pineapples",
        "Apples",
        "Pickled cucumbers stuffed with bubblegum"
      ]
    },
    {
      "q": "In \"The Super Mario Bros. Movie,\" which character is captured by Bowser and locked in a cage over the Dark Lands?",
      "a": "Luigi",
      "choices": [
        "Luigi",
        "Princess Peach",
        "Toad",
        "A dramatic llama in a green plumber hat"
      ]
    },
    {
      "q": "In \"Spider-Man: Into the Spider-Verse,\" which Brooklyn teenager gets bitten by a radioactive spider and becomes a new Spider-Man?",
      "a": "Miles Morales",
      "choices": [
        "Miles Morales",
        "Peter B. Parker",
        "Miguel O'Hara",
        "Greg the Pigeon Who Learned Karate"
      ]
    },
    {
      "q": "In \"Spider-Man: Into the Spider-Verse,\" what is the cartoon pig version of Spider-Man named?",
      "a": "Spider-Ham",
      "choices": [
        "Spider-Ham",
        "Spider-Pig",
        "Porker-Man",
        "Captain Bacon-Bits of the Barnyard Brigade"
      ]
    },
    {
      "q": "In \"The LEGO Movie,\" what is the super-catchy song that plays nonstop in Bricksburg?",
      "a": "\"Everything Is Awesome\"",
      "choices": [
        "\"Everything Is Awesome\"",
        "\"Build It Up Together\"",
        "\"Master Builder Blues\"",
        "\"Help, I Just Stepped on a Barefoot Brick\""
      ]
    },
    {
      "q": "In \"The LEGO Movie,\" what everyday real-world object is the terrifying superweapon Lord Business calls \"The Kragle\"?",
      "a": "A tube of Krazy Glue",
      "choices": [
        "A tube of Krazy Glue",
        "A roll of duct tape",
        "A bottle of nail polish remover",
        "A haunted stapler powered by expired mayonnaise"
      ]
    },
    {
      "q": "In the original \"Toy Story,\" what name is written in black marker on the bottom of Woody's boot?",
      "a": "ANDY",
      "choices": [
        "ANDY",
        "BONNIE",
        "SID",
        "PROPERTY OF A VERY CONFUSED SQUIRREL"
      ]
    }
  ],
  "music": [
    {
      "q": "What is the official nickname for Taylor Swift's devoted fanbase?",
      "a": "Swifties",
      "choices": [
        "Swifties",
        "Taylors",
        "Sparklers",
        "The Secret Society of Glittery Hedgehogs"
      ]
    },
    {
      "q": "What is the name of Taylor Swift's record-breaking concert tour that celebrates all of her different musical albums?",
      "a": "The Eras Tour",
      "choices": [
        "The Eras Tour",
        "The Folklore Tour",
        "The Midnight Sky Tour",
        "The Great Backyard Kazoo Extravaganza"
      ]
    },
    {
      "q": "Which Imagine Dragons hit song opens with the famous line \"First things first, I'ma say all the words inside my head\"?",
      "a": "\"Believer\"",
      "choices": [
        "\"Believer\"",
        "\"Thunder\"",
        "\"Radioactive\"",
        "\"My Homework Was Eaten by a Tap-Dancing Frog\""
      ]
    },
    {
      "q": "Which upbeat 2014 chart-topper did Mark Ronson release featuring Bruno Mars on lead vocals?",
      "a": "\"Uptown Funk\"",
      "choices": [
        "\"Uptown Funk\"",
        "\"24K Magic\"",
        "\"Locked Out of Heaven\"",
        "\"Downtown Polka for Confused Seagulls\""
      ]
    },
    {
      "q": "What was the title of Olivia Rodrigo's breakout #1 hit song about finally being able to drive?",
      "a": "\"drivers license\"",
      "choices": [
        "\"drivers license\"",
        "\"good 4 u\"",
        "\"vampire\"",
        "\"shopping cart permit\""
      ]
    },
    {
      "q": "Which empowering Katy Perry hit song encourages listeners to let their colors burst across the sky?",
      "a": "\"Firework\"",
      "choices": [
        "\"Firework\"",
        "\"Roar\"",
        "\"Dark Horse\"",
        "\"Exploding Macaroni\""
      ]
    },
    {
      "q": "What country is the globally famous seven-member pop group BTS from?",
      "a": "South Korea",
      "choices": [
        "South Korea",
        "Japan",
        "Singapore",
        "The Floating Archipelago of Yodeling Alpacas"
      ]
    },
    {
      "q": "Which mathematical symbol is the title of Ed Sheeran's 2017 album that includes the megahit \"Shape of You\"?",
      "a": "Divide (÷)",
      "choices": [
        "Divide (÷)",
        "Multiply (×)",
        "Plus (+)",
        "Spaghetti Squiggle (~)"
      ]
    },
    {
      "q": "Who is Billie Eilish's older brother who co-writes and produces almost all of her hit songs?",
      "a": "Finneas",
      "choices": [
        "Finneas",
        "Jack Antonoff",
        "Charlie Puth",
        "Sir Bongo the Talking Microwave"
      ]
    },
    {
      "q": "Which cheerful Justin Timberlake song from the movie \"Trolls\" became a massive #1 dance hit?",
      "a": "\"Can't Stop the Feeling!\"",
      "choices": [
        "\"Can't Stop the Feeling!\"",
        "\"Mirrors\"",
        "\"Better Place\"",
        "\"Can't Stop the Sneeze Attack!\""
      ]
    },
    {
      "q": "Which feel-good Pharrell Williams song from \"Despicable Me 2\" tells listeners to \"clap along if you feel like a room without a roof\"?",
      "a": "\"Happy\"",
      "choices": [
        "\"Happy\"",
        "\"Freedom\"",
        "\"Get Lucky\"",
        "\"Mildly Confused About Tuesdays\""
      ]
    },
    {
      "q": "In Disney's \"Zootopia,\" Shakira voices the pop-star gazelle and sings which upbeat anthem?",
      "a": "\"Try Everything\"",
      "choices": [
        "\"Try Everything\"",
        "\"Waka Waka\"",
        "\"Whenever, Wherever\"",
        "\"Nap Whenever Possible\""
      ]
    },
    {
      "q": "Which songwriter wrote \"We Don't Talk About Bruno\" and all the original songs for Disney's \"Encanto\"?",
      "a": "Lin-Manuel Miranda",
      "choices": [
        "Lin-Manuel Miranda",
        "Alan Menken",
        "Randy Newman",
        "A singing toaster with a tiny conductor baton"
      ]
    },
    {
      "q": "Which Broadway star voices Elsa and sings the powerhouse hit \"Let It Go\" in Disney's \"Frozen\"?",
      "a": "Idina Menzel",
      "choices": [
        "Idina Menzel",
        "Kristen Bell",
        "Auli'i Cravalho",
        "A beatboxing polar bear on roller skates"
      ]
    },
    {
      "q": "Which actor and musician plays Bowser and performs the viral piano ballad \"Peaches\" in \"The Super Mario Bros. Movie\"?",
      "a": "Jack Black",
      "choices": [
        "Jack Black",
        "Chris Pratt",
        "Seth Rogen",
        "An operatic snapping turtle wearing a powdered wig"
      ]
    },
    {
      "q": "What famous golden award is given each year for outstanding achievements in the music industry?",
      "a": "A Grammy Award",
      "choices": [
        "A Grammy Award",
        "An Oscar",
        "A Tony Award",
        "The Golden Tambourine of Eternal Volume"
      ]
    },
    {
      "q": "How many strings does a standard acoustic or electric guitar have?",
      "a": "6",
      "choices": [
        "6",
        "4",
        "8",
        "47, plus one emergency rubber band"
      ]
    },
    {
      "q": "How many total keys (black and white combined) are on a full-size standard piano?",
      "a": "88",
      "choices": [
        "88",
        "64",
        "100",
        "12, if a raccoon chewed off the rest"
      ]
    },
    {
      "q": "In music, what does the Italian word \"tempo\" measure?",
      "a": "The speed of a song",
      "choices": [
        "The speed of a song",
        "The loudness of a song",
        "The number of instruments in a band",
        "How many snacks the drummer eats backstage"
      ]
    },
    {
      "q": "What is it called when a group of singers performs music using only their voices and no instruments?",
      "a": "A cappella",
      "choices": [
        "A cappella",
        "Crescendo",
        "Staccato",
        "Buncha-Mouth-Noises Symphony"
      ]
    },
    {
      "q": "What is the official name of BTS's global fanbase?",
      "a": "ARMY",
      "choices": [
        "ARMY",
        "BLINK",
        "Beliebers",
        "The Polka-Dot Jellybean Patrol"
      ]
    },
    {
      "q": "Which instrument family does the saxophone belong to, even though its body is made of brass?",
      "a": "Woodwinds",
      "choices": [
        "Woodwinds",
        "Brass",
        "Percussion",
        "Honking Kitchen Appliances"
      ]
    },
    {
      "q": "What famous music chart ranks the top 100 most popular songs in the United States every week?",
      "a": "The Billboard Hot 100",
      "choices": [
        "The Billboard Hot 100",
        "The Grammy Top 50",
        "The American Melody Index",
        "The Official Recess Humming Leaderboard"
      ]
    },
    {
      "q": "In a pop song, what is the catchy, repeated main section that everyone sings along to called?",
      "a": "The chorus",
      "choices": [
        "The chorus",
        "The verse",
        "The bridge",
        "The Emergency Dance-Break Siren"
      ]
    },
    {
      "q": "Which Pixar movie features the Oscar-winning song \"Remember Me\"?",
      "a": "\"Coco\"",
      "choices": [
        "\"Coco\"",
        "\"Soul\"",
        "\"Luca\"",
        "\"Finding My Missing Left Sock\""
      ]
    }
  ],
  "tv": [
    {
      "q": "In \"SpongeBob SquarePants,\" what is the name of Plankton's rival restaurant across the street from the Krusty Krab?",
      "a": "The Chum Bucket",
      "choices": [
        "The Chum Bucket",
        "The Salty Spitoon",
        "Weenie Hut Jr's",
        "A haunted waffle truck run by three raccoons"
      ]
    },
    {
      "q": "What musical instrument does Squidward Tentacles love to play in \"SpongeBob SquarePants\"?",
      "a": "The clarinet",
      "choices": [
        "The clarinet",
        "The oboe",
        "The saxophone",
        "A giant kazoo powered by leaf blowers"
      ]
    },
    {
      "q": "In the animated show \"Bluey,\" what breed of dog is Bluey and her family?",
      "a": "Blue Heeler",
      "choices": [
        "Blue Heeler",
        "Border Collie",
        "Australian Shepherd",
        "A marshmallow wearing rain boots"
      ]
    },
    {
      "q": "What is the name of Bluey's younger sister in \"Bluey\"?",
      "a": "Bingo",
      "choices": [
        "Bingo",
        "Muffin",
        "Socks",
        "Captain Noodle the Disco Penguin"
      ]
    },
    {
      "q": "In \"Phineas and Ferb,\" what is Perry the Platypus's secret agent codename?",
      "a": "Agent P",
      "choices": [
        "Agent P",
        "Agent O",
        "Agent D",
        "Commander Burrito Supreme"
      ]
    },
    {
      "q": "What is the name of Dr. Doofenshmirtz's evil company in \"Phineas and Ferb\"?",
      "a": "Doofenshmirtz Evil Incorporated",
      "choices": [
        "Doofenshmirtz Evil Incorporated",
        "Doofenshmirtz Gadget Industries",
        "Tri-State Villain Enterprises",
        "Grumpy Pickle's Discount Roller Skates"
      ]
    },
    {
      "q": "In \"Gravity Falls,\" what is the name of the quirky tourist trap run by Grunkle Stan?",
      "a": "The Mystery Shack",
      "choices": [
        "The Mystery Shack",
        "The Oddity Cabin",
        "The Gravity Lodge",
        "A bouncy castle full of confused llamas"
      ]
    },
    {
      "q": "What does the main villain Bill Cipher look like in \"Gravity Falls\"?",
      "a": "A yellow triangle with one eye",
      "choices": [
        "A yellow triangle with one eye",
        "A floating purple cube with three eyes",
        "A glowing green diamond with horns",
        "A grumpy toaster riding a skateboard"
      ]
    },
    {
      "q": "In \"Avatar: The Last Airbender,\" what is the name of Aang's giant flying bison?",
      "a": "Appa",
      "choices": [
        "Appa",
        "Momo",
        "Naga",
        "Sir Fluffernutter the Space Hamster"
      ]
    },
    {
      "q": "Which of the four elements was Aang born able to bend first in \"Avatar: The Last Airbender\"?",
      "a": "Air",
      "choices": [
        "Air",
        "Water",
        "Earth",
        "Melted nacho cheese"
      ]
    },
    {
      "q": "In the \"Pokémon\" animated series, what is the name of the town where Ash Ketchum begins his journey?",
      "a": "Pallet Town",
      "choices": [
        "Pallet Town",
        "Viridian City",
        "Cerulean City",
        "Spaghetti Junction on Mars"
      ]
    },
    {
      "q": "Which Pokémon is the talking member of Team Rocket who travels with Jessie and James?",
      "a": "Meowth",
      "choices": [
        "Meowth",
        "Wobbuffet",
        "Eevee",
        "A sleepy sloth on a unicycle"
      ]
    },
    {
      "q": "In \"Teen Titans Go!,\" which member of the team can transform into any animal?",
      "a": "Beast Boy",
      "choices": [
        "Beast Boy",
        "Cyborg",
        "Raven",
        "A squirrel with a PhD in karate"
      ]
    },
    {
      "q": "What shape is the Teen Titans' headquarters tower in \"Teen Titans Go!\"?",
      "a": "A giant letter T",
      "choices": [
        "A giant letter T",
        "A towering silver star",
        "A massive crescent moon",
        "A gigantic rubber chicken wearing sunglasses"
      ]
    },
    {
      "q": "In \"Adventure Time,\" what kind of magical creature is Finn's best friend Jake?",
      "a": "A stretchy yellow dog",
      "choices": [
        "A stretchy yellow dog",
        "A talking rainbow unicorn",
        "A flying green dragon",
        "An invisible banana wearing sneakers"
      ]
    },
    {
      "q": "In \"Miraculous: Tales of Ladybug & Cat Noir,\" what European city do the two heroes protect?",
      "a": "Paris",
      "choices": [
        "Paris",
        "London",
        "Rome",
        "A floating treehouse made of pancakes"
      ]
    },
    {
      "q": "What is the name of Marinette's tiny red ladybug kwami in \"Miraculous Ladybug\"?",
      "a": "Tikki",
      "choices": [
        "Tikki",
        "Plagg",
        "Trixx",
        "A caffeinated jellybean with a cape"
      ]
    },
    {
      "q": "What is the name of the colorful van the gang drives in \"Scooby-Doo\"?",
      "a": "The Mystery Machine",
      "choices": [
        "The Mystery Machine",
        "The Ghost Buster",
        "The Clue Cruiser",
        "A monster truck shaped like a giant pickle"
      ]
    },
    {
      "q": "In \"Tom & Jerry,\" what is the name of the tough gray bulldog who often protects Jerry from Tom?",
      "a": "Spike",
      "choices": [
        "Spike",
        "Butch",
        "Brutus",
        "Professor Snuggles the Laser Pigeon"
      ]
    },
    {
      "q": "In \"Looney Tunes,\" what famous catchphrase does Bugs Bunny say while chewing on a carrot?",
      "a": "\"Eh... what's up, Doc?\"",
      "choices": [
        "\"Eh... what's up, Doc?\"",
        "\"That's all, folks!\"",
        "\"Sufferin' succotash!\"",
        "\"Who put broccoli in my rocket ship?\""
      ]
    },
    {
      "q": "What is Garfield the cat's absolute favorite food?",
      "a": "Lasagna",
      "choices": [
        "Lasagna",
        "Pepperoni pizza",
        "Spaghetti and meatballs",
        "Deep-fried shoelaces with glitter sauce"
      ]
    },
    {
      "q": "What is the name of Snoopy's tiny yellow bird best friend in \"Peanuts\"?",
      "a": "Woodstock",
      "choices": [
        "Woodstock",
        "Linus",
        "Schroeder",
        "A bowling ball named Kevin"
      ]
    },
    {
      "q": "In \"The Amazing World of Gumball,\" what kind of animal is Gumball's adoptive brother and best friend Darwin?",
      "a": "A goldfish with legs",
      "choices": [
        "A goldfish with legs",
        "A blue rabbit",
        "An orange tabby cat",
        "A tap-dancing cactus in a cowboy hat"
      ]
    },
    {
      "q": "In \"The Loud House,\" how many sisters does Lincoln Loud have?",
      "a": "10",
      "choices": [
        "10",
        "8",
        "12",
        "47, plus a pet T-Rex in the garage"
      ]
    },
    {
      "q": "What is the name of Mickey Mouse's loyal yellow-orange pet dog?",
      "a": "Pluto",
      "choices": [
        "Pluto",
        "Goofy",
        "Max",
        "A disco-dancing octopus named Gerald"
      ]
    }
  ],
  "superheroes": [
    {
      "q": "What is the name of the New York newspaper where Peter Parker works as a photographer in \"Spider-Man\"?",
      "a": "The Daily Bugle",
      "choices": [
        "The Daily Bugle",
        "The Daily Planet",
        "The Gotham Gazette",
        "The Weekly Hamster Gazette"
      ]
    },
    {
      "q": "What is the name of Tony Stark's AI computer assistant who helps run his Iron Man suit in the early Marvel movies?",
      "a": "J.A.R.V.I.S.",
      "choices": [
        "J.A.R.V.I.S.",
        "U.L.T.R.O.N.",
        "S.H.I.E.L.D.",
        "A grumpy smart fridge that only orders pickles"
      ]
    },
    {
      "q": "What rare, super-strong fictional metal is Captain America's famous round shield made of?",
      "a": "Vibranium",
      "choices": [
        "Vibranium",
        "Adamantium",
        "Kryptonite",
        "Recycled aluminum foil from leftover burritos"
      ]
    },
    {
      "q": "What is the name of Thor's enchanted hammer that only the worthy can lift?",
      "a": "Mjolnir",
      "choices": [
        "Mjolnir",
        "Stormbreaker",
        "Bifrost",
        "The Mega-Bonk Squeaky Mallet 3000"
      ]
    },
    {
      "q": "What kind of radiation accidentally turned scientist Bruce Banner into the Incredible Hulk?",
      "a": "Gamma radiation",
      "choices": [
        "Gamma radiation",
        "Cosmic radiation",
        "Solar radiation",
        "Too many glow-in-the-dark gummy worms"
      ]
    },
    {
      "q": "What is the name of the hidden, technologically advanced African nation ruled by Black Panther?",
      "a": "Wakanda",
      "choices": [
        "Wakanda",
        "Sokovia",
        "Asgard",
        "Noodle-topia, Land of Endless Mac and Cheese"
      ]
    },
    {
      "q": "In \"Guardians of the Galaxy,\" what are the only three words Groot normally says?",
      "a": "\"I am Groot\"",
      "choices": [
        "\"I am Groot\"",
        "\"We are Guardians\"",
        "\"I am Rocket\"",
        "\"Pass the mashed potatoes\""
      ]
    },
    {
      "q": "What magical glowing relic does Doctor Strange wear around his neck to control time?",
      "a": "The Eye of Agamotto",
      "choices": [
        "The Eye of Agamotto",
        "The Cloak of Levitation",
        "The Tesseract",
        "A lucky rubber ducky on a shoelace"
      ]
    },
    {
      "q": "What special subatomic particles allow Ant-Man's suit to shrink him down to the size of an insect or grow giant?",
      "a": "Pym Particles",
      "choices": [
        "Pym Particles",
        "Stark Particles",
        "Quantum Dust",
        "Extra-sour lemonade sprinkles"
      ]
    },
    {
      "q": "What is the name of Batman's loyal butler who takes care of Wayne Manor and the Batcave?",
      "a": "Alfred Pennyworth",
      "choices": [
        "Alfred Pennyworth",
        "Commissioner Gordon",
        "Lucius Fox",
        "A tuxedo-wearing goose with a monocle"
      ]
    },
    {
      "q": "What fictional city does Batman protect from villains like the Joker and the Riddler?",
      "a": "Gotham City",
      "choices": [
        "Gotham City",
        "Metropolis",
        "Central City",
        "Cheeseburger Island"
      ]
    },
    {
      "q": "What glowing green mineral from Superman's home planet weakens him and takes away his powers?",
      "a": "Kryptonite",
      "choices": [
        "Kryptonite",
        "Vibranium",
        "Uru metal",
        "Cold broccoli from last Tuesday"
      ]
    },
    {
      "q": "What is the name of Wonder Woman's glowing golden weapon that forces anyone tied up in it to tell the truth?",
      "a": "The Lasso of Truth",
      "choices": [
        "The Lasso of Truth",
        "The Sword of Justice",
        "The Shield of Athena",
        "A glittery jump rope from gym class"
      ]
    },
    {
      "q": "In DC Comics and movies, what is the secret identity of the famous Flash who works as a forensic scientist?",
      "a": "Barry Allen",
      "choices": [
        "Barry Allen",
        "Clark Kent",
        "Hal Jordan",
        "Turbo Timmy the Rollerblading Ferret"
      ]
    },
    {
      "q": "What legendary underwater kingdom is Aquaman the king of?",
      "a": "Atlantis",
      "choices": [
        "Atlantis",
        "Themyscira",
        "Asgard",
        "The Deep-End Pool Party of Doom"
      ]
    },
    {
      "q": "On what desert planet with two suns did Luke Skywalker grow up in \"Star Wars\"?",
      "a": "Tatooine",
      "choices": [
        "Tatooine",
        "Jakku",
        "Hoth",
        "Giant Sandbox #4"
      ]
    },
    {
      "q": "Before turning to the dark side and becoming Darth Vader, what was his Jedi name?",
      "a": "Anakin Skywalker",
      "choices": [
        "Anakin Skywalker",
        "Obi-Wan Kenobi",
        "Mace Windu",
        "Darth Cupcake the Mildly Annoyed"
      ]
    },
    {
      "q": "In \"The Mandalorian,\" what is the real name of the cute little green Force-sensitive child fans nicknamed \"Baby Yoda\"?",
      "a": "Grogu",
      "choices": [
        "Grogu",
        "Yaddle",
        "Boba",
        "Lil' Broccoli Sprout"
      ]
    },
    {
      "q": "On what swampy planet does Jedi Master Yoda live in exile when Luke Skywalker comes to train with him?",
      "a": "Dagobah",
      "choices": [
        "Dagobah",
        "Endor",
        "Naboo",
        "Mosquito Soup Vacation Resort"
      ]
    },
    {
      "q": "In \"Star Wars,\" what is the name of R2-D2's tall, golden, worrywart protocol droid best friend?",
      "a": "C-3PO",
      "choices": [
        "C-3PO",
        "BB-8",
        "K-2SO",
        "A talking toaster that screams when bread pops up"
      ]
    },
    {
      "q": "What kind of tall, furry alien is Chewbacca in \"Star Wars\"?",
      "a": "A Wookiee",
      "choices": [
        "A Wookiee",
        "An Ewok",
        "A Jawa",
        "A walking shag carpet with sunglasses"
      ]
    },
    {
      "q": "What special crystal powers a Jedi's lightsaber and gives its blade its color?",
      "a": "A kyber crystal",
      "choices": [
        "A kyber crystal",
        "An infinity stone",
        "A plasma gem",
        "A AA battery stolen from a TV remote"
      ]
    },
    {
      "q": "In \"Transformers,\" what is the name of the heroic leader of the Autobots who transforms into a red and blue semi-truck?",
      "a": "Optimus Prime",
      "choices": [
        "Optimus Prime",
        "Bumblebee",
        "Megatron",
        "Sir Honks-a-Lot the Dancing School Bus"
      ]
    },
    {
      "q": "What is the name of the evil robot faction led by Megatron in \"Transformers\"?",
      "a": "The Decepticons",
      "choices": [
        "The Decepticons",
        "The Autobots",
        "The Cybertrons",
        "The Grumpy Lawn Mowers"
      ]
    },
    {
      "q": "In \"Guardians of the Galaxy,\" what Earth animal does the genius pilot and weapons expert Rocket look like?",
      "a": "A raccoon",
      "choices": [
        "A raccoon",
        "A badger",
        "A red panda",
        "A fluffy bowling pin with jet boots"
      ]
    }
  ],
  "books": [
    {
      "q": "In \"Diary of a Wimpy Kid,\" what is the name of Greg Heffley's best friend who is famous for saying \"Zoo-Wee Mama!\"?",
      "a": "Rowley Jefferson",
      "choices": [
        "Rowley Jefferson",
        "Fregley",
        "Chirag Gupta",
        "A squirrel running a lemonade stand"
      ]
    },
    {
      "q": "In \"Diary of a Wimpy Kid,\" what is the name of Greg's older brother Rodrick's rock band?",
      "a": "Löded Diper",
      "choices": [
        "Löded Diper",
        "The Cheese Touch",
        "Twisted Wizard",
        "The Sizzling Pancakes of Doom"
      ]
    },
    {
      "q": "In Dav Pilkey's \"Dog Man\" graphic novels, what is the name of the orange cat who starts out as a supervillain and later becomes a loving dad to Li'l Petey?",
      "a": "Petey",
      "choices": [
        "Petey",
        "Flippy",
        "Piggy",
        "Sir Bananas the Tax Accountant"
      ]
    },
    {
      "q": "Who are the two fictional fourth-grade friends who supposedly create the \"Dog Man\" comic books?",
      "a": "George Beard and Harold Hutchins",
      "choices": [
        "George Beard and Harold Hutchins",
        "Greg Heffley and Rowley Jefferson",
        "Jack and Annie",
        "Two raccoons stacked inside a trench coat"
      ]
    },
    {
      "q": "In \"Captain Underpants,\" what sound makes Principal Krupp instantly transform into Captain Underpants?",
      "a": "Snapping fingers",
      "choices": [
        "Snapping fingers",
        "Ringing the school bell",
        "Whistling a superhero tune",
        "A tuba playing the birthday song underwater"
      ]
    },
    {
      "q": "What is the name of the three-headed dog that guards the trapdoor on the third floor in \"Harry Potter and the Sorcerer's Stone\"?",
      "a": "Fluffy",
      "choices": [
        "Fluffy",
        "Fang",
        "Norbert",
        "A Chihuahua with a tiny megaphone"
      ]
    },
    {
      "q": "What magical sport do Hogwarts students play on flying broomsticks in the \"Harry Potter\" series?",
      "a": "Quidditch",
      "choices": [
        "Quidditch",
        "Gobstones",
        "Wizard's Chess",
        "Extreme Trampoline Dodgeball with Marshmallows"
      ]
    },
    {
      "q": "Which Hogwarts house has a badger as its animal mascot?",
      "a": "Hufflepuff",
      "choices": [
        "Hufflepuff",
        "Ravenclaw",
        "Slytherin",
        "Toasterpuff"
      ]
    },
    {
      "q": "In \"Percy Jackson & the Olympians,\" which Greek god is Percy's father?",
      "a": "Poseidon",
      "choices": [
        "Poseidon",
        "Zeus",
        "Hades",
        "The mythical god of lost TV remotes"
      ]
    },
    {
      "q": "What everyday object does Percy Jackson's celestial bronze sword, Riptide, disguise itself as when it is in his pocket?",
      "a": "A ballpoint pen",
      "choices": [
        "A ballpoint pen",
        "A silver wristwatch",
        "A bronze pocketknife",
        "A slightly squished granola bar"
      ]
    },
    {
      "q": "In the first \"Wings of Fire\" book, \"The Dragonet Prophecy,\" what tribe of dragons does Clay belong to?",
      "a": "MudWings",
      "choices": [
        "MudWings",
        "SandWings",
        "SeaWings",
        "Buffalo-SauceWings"
      ]
    },
    {
      "q": "Who is the author of the bestselling \"Wings of Fire\" fantasy book series?",
      "a": "Tui T. Sutherland",
      "choices": [
        "Tui T. Sutherland",
        "Erin Hunter",
        "Rick Riordan",
        "A dragon typing very carefully with giant claws"
      ]
    },
    {
      "q": "In Aaron Blabey's \"The Bad Guys\" book series, which animal is the leader of the reformed villain crew?",
      "a": "Mr. Wolf",
      "choices": [
        "Mr. Wolf",
        "Mr. Shark",
        "Mr. Snake",
        "Mr. Hamster Who Owes Everyone Five Dollars"
      ]
    },
    {
      "q": "In the \"Magic Tree House\" series, what are the names of the brother and sister who travel through time in their tree house?",
      "a": "Jack and Annie",
      "choices": [
        "Jack and Annie",
        "Dipper and Mabel",
        "Peter and Lucy",
        "Biscuit and Gravy"
      ]
    },
    {
      "q": "In Roald Dahl's \"Matilda,\" what special mental ability does Matilda discover she has?",
      "a": "Moving objects with her mind",
      "choices": [
        "Moving objects with her mind",
        "Turning invisible whenever she whispers",
        "Talking to animals in the schoolyard",
        "Making broccoli taste like cotton candy"
      ]
    },
    {
      "q": "In \"Charlie and the Chocolate Factory,\" which greedy kid falls into the chocolate river?",
      "a": "Augustus Gloop",
      "choices": [
        "Augustus Gloop",
        "Mike Teavee",
        "Veruca Salt",
        "A seagull trying to steal a giant pretzel"
      ]
    },
    {
      "q": "In Roald Dahl's \"The BFG,\" what do the letters \"BFG\" stand for?",
      "a": "Big Friendly Giant",
      "choices": [
        "Big Friendly Giant",
        "Brave Forest Guardian",
        "Best Flying Goblin",
        "Burping Flamingo General"
      ]
    },
    {
      "q": "In Kazu Kibuishi's \"Amulet\" graphic novel series, what is the name of the girl who finds the magical glowing stonekeeper necklace?",
      "a": "Emily Hayes",
      "choices": [
        "Emily Hayes",
        "Raina Telgemeier",
        "Sophie Foster",
        "A goldfish with a black belt in karate"
      ]
    },
    {
      "q": "In \"Charlotte's Web,\" what are the very first two words Charlotte spins into her web to save Wilbur?",
      "a": "Some Pig",
      "choices": [
        "Some Pig",
        "Terrific",
        "Humble",
        "Free Wi-Fi"
      ]
    },
    {
      "q": "In Louis Sachar's novel \"Holes,\" what is unusual about the main character's name, Stanley Yelnats?",
      "a": "It is a palindrome spelled the same backward and forward",
      "choices": [
        "It is a palindrome spelled the same backward and forward",
        "It is an anagram of the camp warden's name",
        "It uses every single vowel in the alphabet",
        "It is the secret cheat code for unlimited cafeteria pizza"
      ]
    },
    {
      "q": "In R. J. Palacio's \"Wonder,\" what is the name of the fifth-grade boy starting at Beecher Prep who loved wearing an astronaut helmet as a little kid?",
      "a": "Auggie Pullman",
      "choices": [
        "Auggie Pullman",
        "Jack Will",
        "Julian Albans",
        "Captain Pickles from Planet Noodle"
      ]
    },
    {
      "q": "In Peter Brown's novel \"The Wild Robot,\" what is the name of the young gosling that Roz the robot adopts and raises?",
      "a": "Brightbill",
      "choices": [
        "Brightbill",
        "Fink",
        "Chitchat",
        "Sir Honks-a-Lot the Skateboarding Duck"
      ]
    },
    {
      "q": "Who is the author of the spooky \"Goosebumps\" book series, including \"Night of the Living Dummy\"?",
      "a": "R. L. Stine",
      "choices": [
        "R. L. Stine",
        "Roald Dahl",
        "Jeff Kinney",
        "A skeleton who only writes with glow-in-the-dark crayons"
      ]
    },
    {
      "q": "What is the name of the creepy ventriloquist dummy who appears in multiple \"Goosebumps\" books?",
      "a": "Slappy",
      "choices": [
        "Slappy",
        "Chucky",
        "Wally",
        "Mr. Wobbles the Haunted Stapler"
      ]
    },
    {
      "q": "In Dr. Seuss's \"The Lorax,\" what are the colorful tufted trees that the Once-ler chops down to make Thneeds?",
      "a": "Truffula Trees",
      "choices": [
        "Truffula Trees",
        "Bar-ba-loot Trees",
        "Sneetch Trees",
        "Spaghetti-and-Meatball Bushes"
      ]
    }
  ],
  "trends": [
    {
      "q": "What kind of mascot costume do the guys from Dude Perfect famously wear in their trick-shot and battle videos?",
      "a": "A giant panda",
      "choices": [
        "A giant panda",
        "A golden eagle",
        "A grizzly bear",
        "A giant slice of pepperoni pizza on roller skates"
      ]
    },
    {
      "q": "What is the name of YouTuber MrBeast's popular chocolate and snack brand?",
      "a": "Feastables",
      "choices": [
        "Feastables",
        "Beast Bites",
        "Prime Crunch",
        "Mega-Chomp Sardine Bars"
      ]
    },
    {
      "q": "Which NFL team does star quarterback Patrick Mahomes play for?",
      "a": "Kansas City Chiefs",
      "choices": [
        "Kansas City Chiefs",
        "Buffalo Bills",
        "San Francisco 49ers",
        "The Backyard Lawn-Chair Lions"
      ]
    },
    {
      "q": "In 2023, LeBron James passed Kareem Abdul-Jabbar to become the NBA's all-time leader in what statistic?",
      "a": "Career points scored",
      "choices": [
        "Career points scored",
        "Career three-pointers made",
        "Career blocked shots",
        "Most high-fives given during a single halftime show"
      ]
    },
    {
      "q": "NBA star Stephen Curry, famous for shooting deep three-pointers, has spent his entire career with which team?",
      "a": "Golden State Warriors",
      "choices": [
        "Golden State Warriors",
        "Los Angeles Lakers",
        "Boston Celtics",
        "The Moon-Bounce All-Stars"
      ]
    },
    {
      "q": "Which country did soccer superstar Lionel Messi lead to a dramatic World Cup championship in 2022?",
      "a": "Argentina",
      "choices": [
        "Argentina",
        "Brazil",
        "Spain",
        "The Republic of Giant Inflatable Giraffes"
      ]
    },
    {
      "q": "Basketball star Caitlin Clark broke the NCAA Division I all-time scoring record while playing college basketball for which university?",
      "a": "University of Iowa",
      "choices": [
        "University of Iowa",
        "University of Connecticut",
        "Louisiana State University",
        "The School of Competitive Pillow-Fort Building"
      ]
    },
    {
      "q": "Baseball superstar Shohei Ohtani is famous for being a rare \"two-way player,\" meaning he excels at both hitting and what other role?",
      "a": "Pitching",
      "choices": [
        "Pitching",
        "Catching",
        "Playing shortstop",
        "Juggling three hot dogs while running the bases"
      ]
    },
    {
      "q": "In which Olympic sport has Simone Biles won more World Championship and Olympic medals than any other athlete in history?",
      "a": "Artistic gymnastics",
      "choices": [
        "Artistic gymnastics",
        "Figure skating",
        "Platform diving",
        "Synchronized shopping-cart racing"
      ]
    },
    {
      "q": "What position does Kansas City Chiefs star Travis Kelce play in football?",
      "a": "Tight end",
      "choices": [
        "Tight end",
        "Wide receiver",
        "Linebacker",
        "Chief Nacho-Cheese Inspector"
      ]
    },
    {
      "q": "In which European country were LEGO bricks invented in 1932?",
      "a": "Denmark",
      "choices": [
        "Denmark",
        "Sweden",
        "Germany",
        "The Secret Underground Kingdom of Barefoot Pain"
      ]
    },
    {
      "q": "The name \"LEGO\" comes from two Danish words (\"leg godt\") that mean what in English?",
      "a": "Play well",
      "choices": [
        "Play well",
        "Build tall",
        "Snap tight",
        "Never vacuum under the couch"
      ]
    },
    {
      "q": "In the Pokémon Trading Card Game, what type of cards must you attach to a Pokémon so it can use its attacks?",
      "a": "Energy cards",
      "choices": [
        "Energy cards",
        "Trainer cards",
        "Stadium cards",
        "Expired Chuck E. Cheese coupons"
      ]
    },
    {
      "q": "Which fire-breathing Pokémon from the original 1999 Base Set is famous for being one of the rarest and most valuable holographic trading cards ever?",
      "a": "Charizard",
      "choices": [
        "Charizard",
        "Blastoise",
        "Venusaur",
        "A sleepy walrus wearing sunglasses"
      ]
    },
    {
      "q": "How many colored squares are on one side of a standard 3x3 Rubik's Cube?",
      "a": "9",
      "choices": [
        "9",
        "6",
        "12",
        "4,000 if you peel the stickers off and panic"
      ]
    },
    {
      "q": "Which country was Ernő Rubik from when he invented the Rubik's Cube in 1974?",
      "a": "Hungary",
      "choices": [
        "Hungary",
        "Poland",
        "Switzerland",
        "Puzzlelandia on the planet Cube"
      ]
    },
    {
      "q": "What is printed inside the paper hangtag of every Squishmallows plush toy?",
      "a": "The character's name and short bio",
      "choices": [
        "The character's name and short bio",
        "A secret cheat code for Roblox",
        "A recipe for marshmallow frosting",
        "A warning not to feed it jellyfish after midnight"
      ]
    },
    {
      "q": "Before Stanley's viral Quencher tumbler became a huge trend for water, what was the Stanley brand originally famous for making since 1913?",
      "a": "All-steel insulated vacuum thermoses",
      "choices": [
        "All-steel insulated vacuum thermoses",
        "Plastic lunchboxes for elementary schools",
        "Glass soda bottles for baseball stadiums",
        "Indestructible soup bowls for hungry pirates"
      ]
    },
    {
      "q": "What iconic bright color is classic Hot Wheels racing track famous for?",
      "a": "Orange",
      "choices": [
        "Orange",
        "Neon green",
        "Electric blue",
        "Invisible glitter polka-dot"
      ]
    },
    {
      "q": "In a standard game of UNO, how many cards does the next player have to draw when someone plays a Wild Draw Four card?",
      "a": "4",
      "choices": [
        "4",
        "2",
        "6",
        "The entire deck plus a stack of sticky notes"
      ]
    },
    {
      "q": "In UNO, what does playing a Reverse card do during a game with three or more players?",
      "a": "Changes the direction of play",
      "choices": [
        "Changes the direction of play",
        "Forces everyone to swap hands",
        "Skips the next two players",
        "Makes everyone walk backward to the kitchen"
      ]
    },
    {
      "q": "In the classic board game Monopoly, how much money do you collect every time you pass \"GO\"?",
      "a": "$200",
      "choices": [
        "$200",
        "$100",
        "$500",
        "Three shiny buttons and a slightly chewed pencil"
      ]
    },
    {
      "q": "What is the most expensive property you can buy on a standard U.S. Monopoly board?",
      "a": "Boardwalk",
      "choices": [
        "Boardwalk",
        "Park Place",
        "Pennsylvania Avenue",
        "A soggy cardboard fort in a puddle"
      ]
    },
    {
      "q": "How many interlocking colored rings appear on the official Olympic flag?",
      "a": "5",
      "choices": [
        "5",
        "4",
        "6",
        "17 onion rings stacked on a trophy"
      ]
    },
    {
      "q": "How often are the Summer Olympic Games normally held?",
      "a": "Every 4 years",
      "choices": [
        "Every 4 years",
        "Every 2 years",
        "Every 5 years",
        "Whenever a groundhog wins a footrace"
      ]
    }
  ],
  "1900s": [
    {
      "q": "Before streaming and DVDs, what chunky rectangular plastic tape did families slide into a VCR and have to rewind after watching a movie?",
      "a": "A VHS tape",
      "choices": [
        "A VHS tape",
        "A floppy disk",
        "A vinyl record",
        "A toaster waffle wrapped in tin foil"
      ]
    },
    {
      "q": "Released in 1995, which Pixar hit made history as the very first completely computer-animated feature film?",
      "a": "Toy Story",
      "choices": [
        "Toy Story",
        "A Bug’s Life",
        "Monsters, Inc",
        "The Secret Diary of a Talking Stapler"
      ]
    },
    {
      "q": "In 1969, which American astronaut became the first human being to walk on the Moon?",
      "a": "Neil Armstrong",
      "choices": [
        "Neil Armstrong",
        "Buzz Aldrin",
        "John Glenn",
        "A golden retriever in a shiny bike helmet"
      ]
    },
    {
      "q": "In 1989, Nintendo released a famous chunky gray handheld video game system that ran on 4 AA batteries. What was it called?",
      "a": "The Game Boy",
      "choices": [
        "The Game Boy",
        "The Nintendo DS",
        "The GameCube",
        "The Pocket Potato 3000"
      ]
    },
    {
      "q": "Which legendary Chicago Bulls basketball star wore jersey number 23 and won six NBA championships in the 1990s?",
      "a": "Michael Jordan",
      "choices": [
        "Michael Jordan",
        "Magic Johnson",
        "Larry Bird",
        "A giraffe wearing high-top sneakers"
      ]
    },
    {
      "q": "In the 1985 movie \"Back to the Future,\" what kind of sports car did Doc Brown turn into a time machine?",
      "a": "A DeLorean",
      "choices": [
        "A DeLorean",
        "A Corvette",
        "A Mustang",
        "A motorized shopping cart with racing stripes"
      ]
    },
    {
      "q": "What famous British rock band of four musicians — John, Paul, George, and Ringo — took over the world in the 1960s?",
      "a": "The Beatles",
      "choices": [
        "The Beatles",
        "The Rolling Stones",
        "Queen",
        "Four Singing Squirrels in Matching Bowties"
      ]
    },
    {
      "q": "In the 1939 classic \"The Wizard of Oz,\" what magical footwear does Dorothy click together three times to return to Kansas?",
      "a": "Ruby slippers",
      "choices": [
        "Ruby slippers",
        "Glass slippers",
        "Golden boots",
        "Light-up Crocs set to sport mode"
      ]
    },
    {
      "q": "Which pop superstar from the 1980s was known as the \"King of Pop\" and made the Moonwalk dance move world-famous?",
      "a": "Michael Jackson",
      "choices": [
        "Michael Jackson",
        "Elvis Presley",
        "Prince",
        "A tap-dancing flamingo in a sequined glove"
      ]
    },
    {
      "q": "In 1993, which blockbuster movie brought cloned dinosaurs like a T-Rex and Velociraptors back to life at an island theme park?",
      "a": "Jurassic Park",
      "choices": [
        "Jurassic Park",
        "King Kong",
        "Godzilla",
        "Grandpa’s Backyard Lizard Club"
      ]
    },
    {
      "q": "What tiny egg-shaped keychain digital pet from 1996 forced kids to feed it and clean up after it so it would stay happy?",
      "a": "A Tamagotchi",
      "choices": [
        "A Tamagotchi",
        "A Furby",
        "A Beanie Baby",
        "A pocket-sized grumpy potato"
      ]
    },
    {
      "q": "In 1937, which fairy tale became Walt Disney’s very first full-length animated movie?",
      "a": "Snow White and the Seven Dwarfs",
      "choices": [
        "Snow White and the Seven Dwarfs",
        "Cinderella",
        "Pinocchio",
        "Sleeping Hamster and the Three Cheese Puffs"
      ]
    },
    {
      "q": "In 1903, which two brothers built and flew the world’s first successful powered airplane at Kitty Hawk, North Carolina?",
      "a": "The Wright brothers",
      "choices": [
        "The Wright brothers",
        "The Warner brothers",
        "The Ringling brothers",
        "Two ambitious pigeons with paper wings"
      ]
    },
    {
      "q": "In the 1982 sci-fi classic \"E.T. the Extra-Terrestrial,\" what famous two-word phrase does the friendly alien say while pointing at the sky?",
      "a": "Phone home",
      "choices": [
        "Phone home",
        "Beam up",
        "Go north",
        "Order tacos"
      ]
    },
    {
      "q": "What iconic 1984 Russian puzzle video game challenges players to rotate and stack falling four-block shapes called Tetrominoes?",
      "a": "Tetris",
      "choices": [
        "Tetris",
        "Pac-Man",
        "Space Invaders",
        "Extreme Laundry Folding Simulator"
      ]
    },
    {
      "q": "In 1979, Sony invented a portable cassette-tape music player with foam headphones that let people listen to music while walking. What was it called?",
      "a": "The Walkman",
      "choices": [
        "The Walkman",
        "The iPod",
        "The Boombox",
        "The Pocket Concert Llama"
      ]
    },
    {
      "q": "In the 1994 Disney classic \"The Lion King,\" what is the Swahili phrase Timon and Pumbaa sing that means \"no worries\"?",
      "a": "Hakuna Matata",
      "choices": [
        "Hakuna Matata",
        "Simba Safari",
        "Jambo Bwana",
        "Banana Pajama"
      ]
    },
    {
      "q": "What famous 1977 sci-fi movie first introduced audiences to Luke Skywalker, Princess Leia, Han Solo, and Darth Vader?",
      "a": "Star Wars",
      "choices": [
        "Star Wars",
        "Star Trek",
        "Close Encounters",
        "Space Penguins vs Giant Meatballs"
      ]
    },
    {
      "q": "Which 1950s singer from Memphis, Tennessee earned the famous nickname \"The King of Rock and Roll\"?",
      "a": "Elvis Presley",
      "choices": [
        "Elvis Presley",
        "Chuck Berry",
        "Frank Sinatra",
        "A rock-and-roll walrus in blue suede shoes"
      ]
    },
    {
      "q": "In 1984, which supernatural comedy movie featured four scientists catching ghosts in New York City with proton packs?",
      "a": "Ghostbusters",
      "choices": [
        "Ghostbusters",
        "Beetlejuice",
        "Gremlins",
        "The Midnight Vacuum Cleaner Squad"
      ]
    },
    {
      "q": "What famous fashion doll was invented by Ruth Handler in 1959 and named after her own daughter Barbara?",
      "a": "Barbie",
      "choices": [
        "Barbie",
        "American Girl",
        "Cabbage Patch Kid",
        "Captain Sparkle-Socks"
      ]
    },
    {
      "q": "In 1974, Hungarian professor Ernő Rubik invented what colorful six-sided twisting puzzle cube?",
      "a": "The Rubik’s Cube",
      "choices": [
        "The Rubik’s Cube",
        "The Magic 8-Ball",
        "Bop It",
        "The Unsolvable Sandwich Box"
      ]
    },
    {
      "q": "In 1997, which massive historical romance movie told the story of a famous ocean liner that struck an iceberg in 1912?",
      "a": "Titanic",
      "choices": [
        "Titanic",
        "Poseidon",
        "Jaws",
        "The Great Rubber Ducky Bathtub Voyage"
      ]
    },
    {
      "q": "Before smartphones existed, what glowing little belt-clip gadget from the 1990s beeped to display a phone number so you could find a payphone?",
      "a": "A pager (beeper)",
      "choices": [
        "A pager (beeper)",
        "A walkie-talkie",
        "A compass",
        "A miniature doorbell for your jeans"
      ]
    },
    {
      "q": "Which 1980 arcade game star chomps dots through a maze while dodging four colorful ghosts named Blinky, Pinky, Inky, and Clyde?",
      "a": "Pac-Man",
      "choices": [
        "Pac-Man",
        "Donkey Kong",
        "Galaga",
        "Sir Chomp-a-Lot the Hungry Pancake"
      ]
    }
  ]
};
